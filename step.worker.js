/* OpenCascade stays in a dedicated worker so large CAD imports can be cancelled. */
importScripts('./vendor/occt-import-js.js');
let importer;
// The message is the file's bytes, or { buffer, linearDeflection } for a chosen accuracy in mm
// (0.05 mm by default: the triangles stay within that distance of the CAD surfaces). format: 'step',
// 'iges' or 'brep'. The answer's faces carry their colour, and bodies their name, colour, the
// assemblies they sit in and how many faces they have.
const readers = { step: 'ReadStepFile', iges: 'ReadIgesFile', brep: 'ReadBrepFile' };
// The importer's colours are linear light; CAD files and screens use sRGB.
const srgb = color => color?.map(v => Math.round(1e4 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)) / 1e4);
function pathsOf(root) {
  const paths = [];
  const visit = (node, above) => {
    const path = node.name ? [...above, node.name] : above;
    for (const mesh of node.meshes ?? []) paths[mesh] = path;
    for (const child of node.children ?? []) visit(child, path);
  };
  if (root) visit(root, []);
  return paths;
}
self.onmessage = async ({ data }) => {
  try {
    importer ||= occtimportjs({ locateFile: name => new URL(`./vendor/${name}`, self.location).href });
    const occt = await importer;
    // Checked by shape, not instanceof, so bytes from another realm (tests, transfers) still work.
    const options = data && typeof data === 'object' && 'linearDeflection' in data;
    const bytes = options ? data.buffer : data;
    const linearDeflection = options ? data.linearDeflection : 0.05;
    if (![0.05, 0.02, 0.01].includes(linearDeflection)) throw new Error('Choose a STEP accuracy of 0.05, 0.02 or 0.01 mm.');
    const format = options && data.format || 'step', reader = readers[format];
    if (!reader) throw new Error('Choose a STEP, IGES or BREP file.');
    const result = occt[reader](new Uint8Array(bytes), { linearUnit: 'millimeter', linearDeflectionType: 'absolute_value', linearDeflection, angularDeflection: 0.3 });
    if (!result.success || !result.meshes?.length) throw new Error(`${format.toUpperCase()} import failed. Export the part as a solid STEP or a watertight STL.`);
    const length = result.meshes.reduce((n, m) => n + m.index.array.length * 3, 0);
    const positions = new Float32Array(length);
    let cursor = 0;
    const faces = [], paths = pathsOf(result.root), bodies = [];
    for (const [body, mesh] of result.meshes.entries()) {
      const firstTriangle = cursor / 9, color = srgb(mesh.color), path = paths[body] ?? [];
      bodies.push({ name: mesh.name || path.at(-1) || '', path, ...(color ? { color } : {}), faces: mesh.brep_faces?.length ?? 0 });
      for (const [face, range] of (mesh.brep_faces ?? []).entries()) {
        if (range.first <= range.last) faces.push({ body, face, first: firstTriangle + range.first, last: firstTriangle + range.last,
          ...(range.color || color ? { color: srgb(range.color) ?? color } : {}), ...(range.cad ? { cad: range.cad } : {}) });
      }
      for (const index of mesh.index.array) {
        for (let j = 0; j < 3; j++) positions[cursor++] = mesh.attributes.position.array[index * 3 + j];
      }
    }
    self.postMessage({ positions, faces, bodies }, [positions.buffer]);
  } catch (error) { self.postMessage({ error: error.message || String(error) }); }
};
