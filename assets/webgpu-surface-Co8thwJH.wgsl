struct Grid {
  origin: vec3f,
  step: f32,
  dims: vec3u,
  points: u32,
  cells: u32,
  vertices: u32,
  triangles: u32,
  dispatchWidth: u32,
  firstZ: u32,
  directionMask: u32,
}
struct Counts { vertices: atomic<u32>, triangles: atomic<u32> }
@group(0) @binding(0) var<uniform> grid: Grid;
@group(0) @binding(1) var<storage, read> field: array<f32>;
@group(0) @binding(2) var<storage, read> cases: array<u32>;
@group(0) @binding(3) var<storage, read_write> edgeMap: array<u32>;
@group(0) @binding(4) var<storage, read_write> positions: array<f32>;
@group(0) @binding(5) var<storage, read_write> indices: array<u32>;
@group(0) @binding(6) var<storage, read_write> counts: Counts;

var<workgroup> localCount: atomic<u32>;
var<workgroup> groupStart: u32;
const CORNER = array<u32, 8>(0, 1, 3, 2, 4, 5, 7, 6);

fn offset(bits: u32) -> vec3u {
  return vec3u(bits & 1u, (bits >> 1u) & 1u, (bits >> 2u) & 1u);
}

fn grid3(index: u32, dims: vec2u) -> vec3u {
  let row = index / dims.x;
  return vec3u(index % dims.x, row % dims.y, row / dims.y);
}

fn grid1(p: vec3u) -> u32 {
  return p.x + grid.dims.x * (p.y + grid.dims.y * p.z);
}

fn dispatchIndex(id: vec3u) -> u32 {
  return id.x + id.y * grid.dispatchWidth * 128u;
}

fn cellMask(p: vec3u) -> u32 {
  var mask = 0u;
  for (var corner = 0u; corner < 8u; corner++) {
    mask |= select(0u, 1u << corner, field[grid1(p + offset(CORNER[corner]))] < 0.0);
  }
  return mask;
}

@compute @workgroup_size(128)
fn countTriangles(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchIndex(id);
  if (lane == 0u) { atomicStore(&localCount, 0u); }
  workgroupBarrier();
  if (index < grid.cells) {
    let p = grid3(index, grid.dims.xy - vec2u(1));
    let length = cases[cellMask(p) * 13u];
    if (length != 0u) { atomicAdd(&localCount, length); }
  }
  workgroupBarrier();
  if (lane == 0u) { atomicAdd(&counts.triangles, atomicLoad(&localCount)); }
}

@compute @workgroup_size(128)
fn makeVertices(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchIndex(id);
  let p = grid3(index, grid.dims.xy);
  var flags = 0u;
  if (index < grid.points) {
    let inside = field[index] < 0.0;
    for (var direction = 1u; direction <= 7u; direction++) {
      let flag = 1u << (direction - 1u);
      if ((grid.directionMask & flag) == 0u) { continue; }
      let neighbor = p + offset(direction);
      if (all(neighbor < grid.dims) && (field[grid1(neighbor)] < 0.0) != inside) {
        flags |= flag;
      }
    }
  }
  if (lane == 0u) { atomicStore(&localCount, 0u); }
  workgroupBarrier();
  var localBase = 0u;
  if (flags != 0u) { localBase = atomicAdd(&localCount, countOneBits(flags)); }
  workgroupBarrier();
  if (lane == 0u) { groupStart = atomicAdd(&counts.vertices, atomicLoad(&localCount)); }
  workgroupBarrier();
  if (grid.vertices == 0u || index >= grid.points || flags == 0u) { return; }

  let base = groupStart + localBase;
  // The low seven bits identify crossing edges in positive grid directions.
  edgeMap[index] = (base << 7u) | flags;
  let a = field[index];
  var vertex = base;
  for (var direction = 1u; direction <= 7u; direction++) {
    if ((flags & (1u << (direction - 1u))) == 0u) { continue; }
    let delta = offset(direction);
    let b = field[grid1(p + delta)];
    let worldGridPoint = p + vec3u(0u, 0u, grid.firstZ);
    let point = grid.origin + (vec3f(worldGridPoint) + vec3f(delta) * (a / (a - b))) * grid.step;
    if (vertex < grid.vertices) {
      positions[3u * vertex] = point.x;
      positions[3u * vertex + 1u] = point.y;
      positions[3u * vertex + 2u] = point.z;
    }
    vertex++;
  }
}

fn getVertex(p: vec3u, code: u32) -> u32 {
  let a = CORNER[code & 7u];
  let b = CORNER[(code >> 3u) & 7u];
  let record = edgeMap[grid1(p + offset(min(a, b)))];
  let flag = 1u << ((a ^ b) - 1u);
  if ((record & flag) == 0u) { return grid.vertices; }
  return (record >> 7u) + countOneBits(record & (flag - 1u));
}

fn point(vertex: u32) -> vec3f {
  return vec3f(positions[vertex * 3u], positions[vertex * 3u + 1u], positions[vertex * 3u + 2u]);
}

@compute @workgroup_size(128)
fn makeTriangles(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchIndex(id);
  let p = grid3(index, grid.dims.xy - vec2u(1));
  var numTriangles = 0u;
  var faceVertices: array<vec3u, 12>;
  if (index < grid.cells) {
    let start = cellMask(p) * 13u;
    for (var face = 0u; face < cases[start]; face++) {
      let code = cases[start + 1u + face];
      let a = getVertex(p, code);
      let b = getVertex(p, code >> 6u);
      let c = getVertex(p, code >> 12u);
      if (max(a, max(b, c)) >= grid.vertices) { continue; }
      let normal = cross(point(b) - point(a), point(c) - point(a));
      if (length(normal) < grid.step * grid.step * 1e-12) { continue; }
      let direction = vec3f(offset(CORNER[(code >> 21u) & 7u])) - vec3f(offset(CORNER[(code >> 18u) & 7u]));
      faceVertices[numTriangles] = select(vec3u(a, b, c), vec3u(a, c, b), dot(normal, direction) < 0.0);
      numTriangles++;
    }
  }
  if (lane == 0u) { atomicStore(&localCount, 0u); }
  workgroupBarrier();
  var localBase = 0u;
  if (numTriangles != 0u) { localBase = atomicAdd(&localCount, numTriangles); }
  workgroupBarrier();
  if (lane == 0u) { groupStart = atomicAdd(&counts.triangles, atomicLoad(&localCount)); }
  workgroupBarrier();
  for (var face = 0u; face < numTriangles; face++) {
    let triangle = groupStart + localBase + face;
    if (triangle >= grid.triangles) { return; }
    indices[triangle * 3u] = faceVertices[face].x;
    indices[triangle * 3u + 1u] = faceVertices[face].y;
    indices[triangle * 3u + 2u] = faceVertices[face].z;
  }
}
