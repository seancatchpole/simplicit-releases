struct Node {
  low: vec3f,
  escape: u32,
  high: vec3f,
  first: u32,
  count: u32,
}
struct Grid {
  origin: vec3f,
  step: f32,
  width: u32,
  height: u32,
  first: u32,
  count: u32,
  cutoff: f32,
}
@group(0) @binding(0) var<storage, read> nodes: array<Node>;
@group(0) @binding(1) var<storage, read> vertices: array<vec4f>;
@group(0) @binding(2) var<uniform> grid: Grid;
@group(0) @binding(3) var<storage, read_write> output: array<f32>;

fn squared(v: vec3f) -> f32 {
  return dot(v, v);
}

fn segmentDistance(relative: vec3f, edge: vec3f) -> f32 {
  let lengthSquared = squared(edge);
  if (lengthSquared == 0.0) { return squared(relative); }
  return squared(relative - edge * clamp(dot(relative, edge) / lengthSquared, 0.0, 1.0));
}

fn triangleDistance(p: vec3f, a: vec3f, b: vec3f, c: vec3f) -> f32 {
  let ab = b - a;
  let bc = c - b;
  let ca = a - c;
  let ap = p - a;
  let bp = p - b;
  let cp = p - c;
  let normal = cross(ab, c - a);
  let normalSquared = squared(normal);
  if (normalSquared > 0.0 && dot(cross(ab, ap), normal) >= 0.0
    && dot(cross(bc, bp), normal) >= 0.0 && dot(cross(ca, cp), normal) >= 0.0) {
    let height = dot(ap, normal);
    return (height * height) / normalSquared;
  }
  return min(segmentDistance(ap, ab), min(segmentDistance(bp, bc), segmentDistance(cp, ca)));
}

@compute @workgroup_size(128)
fn sample(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= grid.count) { return; }
  let index = grid.first + id.x;
  let row = index / grid.width;
  let pixel = vec3u(index % grid.width, row % grid.height, row / grid.height);
  let point = grid.origin + vec3f(pixel) * grid.step;
  var best = grid.cutoff * grid.cutoff;
  var indexNode = 0u;
  while (indexNode < arrayLength(&nodes)) {
    let node = nodes[indexNode];
    if (squared(point - clamp(point, node.low, node.high)) >= best) {
      indexNode = node.escape;
      continue;
    }
    for (var i = node.first; i < node.first + node.count; i++) {
      best = min(best, triangleDistance(point, vertices[3u*i].xyz, vertices[3u*i+1u].xyz, vertices[3u*i+2u].xyz));
    }
    indexNode++;
  }
  output[id.x] = sqrt(best);
}

struct ToleranceQuery {
  count: u32,
  firstTriangle: u32,
  tolerance: f32,
  margin: f32,
  retry: u32,
}
struct ToleranceResult {
  lower: atomic<u32>,
  upper: atomic<u32>,
  flags: atomic<u32>,
  outsideTriangle: atomic<u32>,
  unresolved: atomic<u32>,
  unresolvedCount: atomic<u32>,
  coverageCount: atomic<u32>,
}
@group(0) @binding(4) var<storage, read> probePositions: array<f32>;
@group(0) @binding(5) var<storage, read> probeIndices: array<u32>;
@group(0) @binding(6) var<storage, read> targetPositions: array<f32>;
@group(0) @binding(7) var<storage, read> targetIndices: array<u32>;
@group(0) @binding(8) var<storage, read_write> result: ToleranceResult;
@group(0) @binding(9) var<uniform> query: ToleranceQuery;

fn probeVertex(index: u32) -> vec3f {
  let i = probeIndices[index] * 3u;
  return vec3f(probePositions[i], probePositions[i + 1u], probePositions[i + 2u]);
}

fn targetVertex(index: u32) -> vec3f {
  let i = targetIndices[index] * 3u;
  return vec3f(targetPositions[i], targetPositions[i + 1u], targetPositions[i + 2u]);
}

struct Nearest {
  triangle: u32,
  squaredDistance: f32,
}

fn nearestTarget(p: vec3f, cutoffSquared: f32) -> Nearest {
  var hit = Nearest(0xffffffffu, cutoffSquared);
  var nodeIndex = 0u;
  while (nodeIndex < arrayLength(&nodes)) {
    let node = nodes[nodeIndex];
    if (squared(p - clamp(p, node.low, node.high)) >= hit.squaredDistance) {
      nodeIndex = node.escape;
      continue;
    }
    for (var i = node.first; i < node.first + node.count; i++) {
      let v = 3u * i;
      let distance = triangleDistance(p, targetVertex(v), targetVertex(v + 1u), targetVertex(v + 2u));
      if (distance < hit.squaredDistance) { hit = Nearest(v, distance); }
    }
    nodeIndex++;
  }
  return hit;
}

struct Patch {
  a: vec3f,
  b: vec3f,
  c: vec3f,
}

fn childPatch(region: Patch, child: u32) -> Patch {
  let ab = mix(region.a, region.b, 0.5);
  let bc = mix(region.b, region.c, 0.5);
  let ca = mix(region.c, region.a, 0.5);
  switch child {
    case 0u: { return Patch(region.a, ab, ca); }
    case 1u: { return Patch(ab, region.b, bc); }
    case 2u: { return Patch(ca, bc, region.c); }
    default: { return Patch(ab, bc, ca); }
  }
}

fn patchCenter(region: Patch) -> vec3f {
  return (region.a + region.b + region.c) / 3.0;
}

fn patchRadius(region: Patch, center: vec3f) -> f32 {
  return sqrt(max(squared(region.a - center), max(squared(region.b - center), squared(region.c - center))));
}

fn storeToleranceResult(id: u32, lower: f32, upper: f32, flags: u32) {
  atomicMax(&result.lower, bitcast<u32>(lower));
  atomicMax(&result.upper, bitcast<u32>(upper));
  if (flags != 0u) { atomicOr(&result.flags, flags); }
  if (flags == 1u) { atomicMax(&result.outsideTriangle, id + 1u); }
  if (flags == 2u) {
    atomicMax(&result.unresolved, id + 1u);
  }
}

@compute @workgroup_size(128)
fn verifyTolerance(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= query.count) { return; }
  let index = 3u * id.x;
  let triangle = Patch(probeVertex(index), probeVertex(index + 1u), probeVertex(index + 2u));
  var path = 0u;
  var depth = 0u;
  var lower = 0.0;
  var upper = 0.0;
  var flags = 0u;
  var complete = false;
  for (var visit = 0u; visit < 2048u; visit++) {
    var region = triangle;
    for (var level = depth; level > 0u; level--) {
      region = childPatch(region, (path >> (2u * (level - 1u))) & 3u);
    }
    let center = patchCenter(region);
    let searchRadius = query.tolerance + 2.0 * query.margin;
    var nearest = nearestTarget(center, searchRadius * searchRadius);
    // The tolerance limits most searches. For misses, measure the actual deviation.
    if (nearest.triangle == 0xffffffffu) { nearest = nearestTarget(center, 3.0e38); }
    if (nearest.triangle == 0xffffffffu) { flags = 2u; break; }
    let distance = sqrt(nearest.squaredDistance);
    lower = max(lower, distance - query.margin);
    if (lower > query.tolerance) { flags = 1u; break; }
    let a = targetVertex(nearest.triangle);
    let b = targetVertex(nearest.triangle + 1u);
    let c = targetVertex(nearest.triangle + 2u);
    // Distance to a surface is 1-Lipschitz. Distance to a single target
    // triangle is convex, so its maximum over the region is at a corner.
    let radius = patchRadius(region, center);
    let cornerMaximum = sqrt(max(triangleDistance(region.a, a, b, c),
      max(triangleDistance(region.b, a, b, c), triangleDistance(region.c, a, b, c))));
    let bound = min(distance + radius, cornerMaximum) + query.margin;
    if (bound > query.tolerance && depth < 8u) {
      path <<= 2u;
      depth++;
      continue;
    }
    upper = max(upper, bound);
    while (depth > 0u && (path & 3u) == 3u) {
      path >>= 2u;
      depth--;
    }
    if (depth == 0u) { complete = true; break; }
    path++;
  }
  if (!complete && flags == 0u) { flags = 2u; }
  storeToleranceResult(query.firstTriangle + id.x, lower, upper, flags);
}

struct AnalyticField {
  low: vec3f, cell: f32,
  high: vec3f, halfWall: f32,
  anchor: vec3f, offset: f32,
  tileDims: vec3u, pattern: u32,
  phase: vec3f, tileStep: f32,
  lipschitz: f32, margin: f32, meshClip: u32, hessianRate: f32,
  cellDimensions: vec3f, gradientFloor: f32,
  rotation: vec2f, shell: f32,
}
@group(0) @binding(10) var<uniform> analyticField: AnalyticField;
@group(0) @binding(11) var<storage, read> clipNodes: array<Node>;
@group(0) @binding(12) var<storage, read> clipVertices: array<vec4f>;
@group(0) @binding(13) var<storage, read_write> pendingItems: array<u32>;
@group(0) @binding(14) var<storage, read_write> coverageRegions: array<vec4f>;

fn workItem(id: u32) -> u32 {
  let index = query.firstTriangle + id;
  if (query.retry != 0u) { return pendingItems[index]; }
  return index;
}

fn storeImplicitResult(item: u32, lower: f32, upper: f32, flags: u32) {
  storeToleranceResult(item, lower, upper, flags);
  if (flags != 2u) { return; }
  let slot = atomicAdd(&result.unresolvedCount, 1u);
  if (query.retry == 0u && slot < arrayLength(&pendingItems)) {
    pendingItems[slot] = item;
  }
}

struct ClipHit {
  distance: f32,
  // The nearest triangle within the cutoff, or 0xffffffff for none.
  triangle: u32,
}

fn clipNearest(p: vec3f, cutoff: f32) -> ClipHit {
  var best = cutoff * cutoff;
  var nearest = 0xffffffffu;
  var cursor = 0u;
  while (cursor < arrayLength(&clipNodes)) {
    let node = clipNodes[cursor];
    if (squared(p - clamp(p, node.low, node.high)) >= best) {
      cursor = node.escape;
      continue;
    }
    for (var i = node.first; i < node.first + node.count; i++) {
      let v = 3u * i;
      let distance = triangleDistance(p, clipVertices[v].xyz, clipVertices[v + 1u].xyz, clipVertices[v + 2u].xyz);
      if (distance < best) { best = distance; nearest = i; }
    }
    cursor++;
  }
  return ClipHit(sqrt(best), nearest);
}

fn clipDistance(p: vec3f, cutoff: f32) -> f32 {
  return clipNearest(p, cutoff).distance;
}

// The side of the imported surface a point is on, from its nearest triangle: +1 outside, -1
// inside, 0 when this cannot tell. When the nearest point of the surface lies inside one triangle
// (not on its edges or corners), the point sits on that triangle's normal line, and the segment
// back to the surface lies in the empty ball around the point, so the side is the sign of the
// height along the normal. meshClip is 1 for outward normals and 2 for inward ones.
fn faceSide(p: vec3f, hit: ClipHit) -> f32 {
  if (hit.triangle == 0xffffffffu || hit.distance <= 4.0 * query.margin) { return 0.0; }
  let v = 3u * hit.triangle;
  let a = clipVertices[v].xyz;
  let b = clipVertices[v + 1u].xyz;
  let c = clipVertices[v + 2u].xyz;
  let normal = cross(b - a, c - a);
  let area = dot(normal, normal);
  if (!(area > 0.0)) { return 0.0; }
  let height = dot(p - a, normal) / sqrt(area);
  let foot = p - normal * (dot(p - a, normal) / area);
  let wa = dot(cross(c - b, foot - b), normal) / area;
  let wb = dot(cross(a - c, foot - c), normal) / area;
  let wc = 1.0 - wa - wb;
  // Well inside the triangle, and the height is the distance found (no nearer edge or corner).
  if (min(wa, min(wb, wc)) < 1e-3 || abs(abs(height) - hit.distance) > 4.0 * query.margin) { return 0.0; }
  return sign(height) * select(1.0, -1.0, analyticField.meshClip == 2u);
}

fn rayCoordinates(v: vec3f, axis: u32) -> vec3f {
  switch axis {
    case 0u: { return v; }
    case 1u: { return v.yzx; }
    default: { return v.zxy; }
  }
}

fn edgeDeterminant(a: vec2f, b: vec2f) -> f32 {
  return a.x * b.y - a.y * b.x;
}

// A near-edge or nearly coplanar hit makes this ray inconclusive. A different axis may have a clear crossing.
fn rayParity(p: vec3f, axis: u32, direction: f32) -> u32 {
  let epsilon = query.margin;
  var count = 0u;
  var cursor = 0u;
  while (cursor < arrayLength(&clipNodes)) {
    let node = clipNodes[cursor];
    let low = rayCoordinates(node.low - p, axis);
    let high = rayCoordinates(node.high - p, axis);
    let far = select(high.x, -low.x, direction < 0.0);
    if (far < -epsilon || any(low.yz > vec2f(epsilon)) || any(high.yz < vec2f(-epsilon))) {
      cursor = node.escape;
      continue;
    }
    for (var i = node.first; i < node.first + node.count; i++) {
      let v = 3u * i;
      let a = rayCoordinates(clipVertices[v].xyz - p, axis);
      let b = rayCoordinates(clipVertices[v + 1u].xyz - p, axis);
      let c = rayCoordinates(clipVertices[v + 2u].xyz - p, axis);
      let maxPoint = max(a, max(b, c));
      let minPoint = min(a, min(b, c));
      let triangleFar = select(maxPoint.x, -minPoint.x, direction < 0.0);
      if (triangleFar < -epsilon || any(minPoint.yz > vec2f(epsilon)) || any(maxPoint.yz < vec2f(-epsilon))) { continue; }
      let weights = vec3f(edgeDeterminant(b.yz, c.yz), edgeDeterminant(c.yz, a.yz), edgeDeterminant(a.yz, b.yz));
      let span = max(abs(minPoint), abs(maxPoint));
      let edgeMargin = 4.0 * epsilon * (span.y + span.z + epsilon);
      if (any(weights > vec3f(edgeMargin)) && any(weights < vec3f(-edgeMargin))) { continue; }
      if (any(abs(weights) <= vec3f(edgeMargin))) { return 2u; }
      let height = dot(weights, vec3f(a.x, b.x, c.x));
      let heightMargin = 3.0 * edgeMargin * (span.x + epsilon) + 2.0 * epsilon * dot(abs(weights), vec3f(1.0));
      if (abs(height) <= heightMargin) { return 2u; }
      if ((direction * height > 0.0) == (weights.x > 0.0)) { count ^= 1u; }
    }
    cursor++;
  }
  return count;
}

// Inside/outside answers carried between nested tiles (verifyImplicitToMesh). signHint is a point
// whose side of the imported surface is known, with its signed distance to that surface (or a
// smaller one of the same sign) in w; 0 means none. A point nearer to it than that distance is on
// the same side, since the segment between them cannot cross the surface, so its rays are skipped.
// lastBoundary records the last definite answer boundaryRange gave, in the same form.
var<private> signHint: vec4f = vec4f(0.0);
var<private> lastBoundary: vec4f = vec4f(0.0);
// When positive, how far boundaryRange needs the distance to the imported surface: farther
// distances read as this one, which every caller that sets it treats the same.
var<private> distanceCutoff: f32 = 0.0;

fn boundaryRange(p: vec3f) -> vec2f {
  lastBoundary = vec4f(0.0);
  let box = max(analyticField.low - p, p - analyticField.high);
  let boundary = length(max(box, vec3f(0.0))) + min(max(box.x, max(box.y, box.z)), 0.0);
  if (analyticField.meshClip == 0u) { return vec2f(boundary); }
  // Cap beyond both signed-distance levels used by the outer and inner shell.
  let cutoff = select(analyticField.shell + max(analyticField.tileStep * 2.0, query.tolerance * 4.0),
    distanceCutoff, distanceCutoff > 0.0);
  let hit = clipNearest(p, cutoff);
  let distance = hit.distance;
  if (boundary > query.margin) {
    lastBoundary = vec4f(p, distance);
    return vec2f(distance);
  }
  let toBoxFace = min(p - analyticField.low, analyticField.high - p);
  // If the open ball around the point reaches beyond the bounds before reaching
  // the source surface, the point is connected to the exterior.
  if (min(toBoxFace.x, min(toBoxFace.y, toBoxFace.z)) + 2.0 * query.margin < distance) {
    lastBoundary = vec4f(p, distance);
    return vec2f(distance);
  }
  // On the same side as a nearby point whose side is known (see signHint).
  if (signHint.w != 0.0 && distance > 4.0 * query.margin
    && length(p - signHint.xyz) + 4.0 * query.margin < abs(signHint.w)) {
    let signed = select(distance, -distance, signHint.w < 0.0);
    lastBoundary = vec4f(p, signed);
    return vec2f(signed);
  }
  // The side from the nearest triangle, where that decides it (see faceSide).
  let side = faceSide(p, hit);
  if (side != 0.0) {
    let signed = side * distance;
    lastBoundary = vec4f(p, signed);
    return vec2f(signed);
  }
  let towardNearFace = select(vec3f(-1.0), vec3f(1.0), p - analyticField.low > analyticField.high - p);
  for (var axis = 0u; axis < 3u; axis++) {
    let parity = rayParity(p, axis, towardNearFace[axis]);
    if (parity != 2u) {
      let signed = select(distance, -distance, parity == 1u);
      if (distance > 4.0 * query.margin) { lastBoundary = vec4f(p, signed); }
      return vec2f(signed);
    }
  }
  // An offset smaller than the distance to the boundary stays on the same side.
  let offset = min(0.125 * distance, 0.015625 * analyticField.tileStep);
  if (offset > 4.0 * query.margin) {
    let probe = p + offset * vec3f(0.5, -0.625, 0.75);
    for (var axis = 0u; axis < 3u; axis++) {
      let parity = rayParity(probe, axis, towardNearFace[axis]);
      if (parity != 2u) { return vec2f(select(distance, -distance, parity == 1u)); }
    }
  }
  return vec2f(-distance, distance);
}

fn latticeValueAndGradient(p: vec3f) -> vec2f {
  let delta = p - analyticField.anchor;
  let cosine = analyticField.rotation.x;
  let sine = analyticField.rotation.y;
  let local = vec3f(cosine * delta.x + sine * delta.y, -sine * delta.x + cosine * delta.y, delta.z);
  let q = local / analyticField.cellDimensions + analyticField.phase;
  if (analyticField.pattern == 1u) {
    let d = (q - round(q)) * analyticField.cellDimensions;
    let distance = sqrt(min(squared(vec3f(d.xy, 0.0)), min(squared(vec3f(d.yz, 0.0)), squared(vec3f(d.zx, 0.0)))));
    return vec2f(distance - analyticField.halfWall, 1.0);
  }
  let s = sin(6.283185307179586 * q);
  let c = cos(6.283185307179586 * q);
  var f = dot(s, c.yzx);
  var g = c * c.yzx - s.zxy * s;
  if (analyticField.pattern == 3u) {
    f = s.x * s.y * s.z + dot(s, c.yzx * c.zxy);
    g = c * (s.yzx * s.zxy + c.yzx * c.zxy) - s * (s.yzx * c.zxy + c.yzx * s.zxy);
  } else if (analyticField.pattern == 4u) {
    f = c.x + c.y + c.z;
    g = -s;
  }
  // Scale the world gradient by the shortest repeat length so the formula
  // preserves the sign of the sampled sheet and has a finite derivative bound.
  let gradient = length(g * (analyticField.cell / analyticField.cellDimensions));
  let value = (analyticField.cell / 6.283185307179586) * abs(f - analyticField.offset)
    - analyticField.halfWall * max(gradient, analyticField.gradientFloor);
  return vec2f(value, gradient);
}

fn latticeValue(p: vec3f) -> f32 {
  return latticeValueAndGradient(p).x;
}

fn composeLatticeRange(lattice: vec2f, boundary: vec2f) -> vec2f {
  if (analyticField.shell == 0.0) { return max(boundary, lattice); }
  let shell = -boundary.yx - vec2f(analyticField.shell);
  return max(boundary, min(lattice, shell));
}

fn implicitRange(p: vec3f, boundary: vec2f) -> vec2f {
  if (analyticField.pattern == 0u) { return boundary; }
  return composeLatticeRange(vec2f(latticeValue(p)), boundary);
}

fn zeroDistance(range: vec2f) -> f32 {
  return max(range.x, -range.y);
}

fn mayContainZero(p: vec3f, radius: f32) -> bool {
  let boundaryBand = radius + 2.0 * query.margin;
  if (analyticField.meshClip != 0u && analyticField.pattern == 0u) {
    return clipDistance(p, boundaryBand + 2.0 * query.margin) <= boundaryBand;
  }
  var sheet = -1e30;
  var band = 0.0;
  if (analyticField.pattern != 0u) {
    let lattice = latticeValueAndGradient(p);
    sheet = lattice.x;
    // Center gradient and Hessian bound the sheet variation over this tile.
    let localRate = lattice.y + analyticField.hessianRate * (0.5 * radius + analyticField.halfWall);
    band = min(analyticField.lipschitz, localRate) * radius + analyticField.margin;
    if (analyticField.shell == 0.0 && sheet > band) { return false; }
  }
  // Without a shell only nearness within the band matters here, so the distance search can stop
  // well short of its usual reach.
  if (analyticField.shell == 0.0) { distanceCutoff = 2.0 * boundaryBand + 4.0 * query.margin; }
  let boundary = boundaryRange(p);
  distanceCutoff = 0.0;
  if (boundary.x > boundaryBand) { return false; }
  if (analyticField.shell > 0.0) {
    let limits = composeLatticeRange(vec2f(sheet - band, sheet + band),
      boundary + vec2f(-boundaryBand, boundaryBand));
    return limits.x <= 0.0 && limits.y >= 0.0;
  }
  // An ambiguous ray leaves two possible signed distances. Neither is near zero
  // when the unsigned distance is large, so refined interior tiles still terminate.
  return sheet >= -band || abs(boundary.y) <= boundaryBand;
}

fn rangeSign(range: vec2f) -> u32 {
  return select(select(0u, 1u, range.x > analyticField.margin), 2u, range.y < -analyticField.margin);
}

fn fieldSign(p: vec3f, clipInterior: bool) -> u32 {
  if (analyticField.pattern != 0u) {
    let lattice = latticeValue(p);
    // A ball beyond the shell can use lattice signs without more clip queries.
    if (clipInterior || (analyticField.shell == 0.0 && lattice > analyticField.margin)) { return rangeSign(vec2f(lattice)); }
    // Without a shell only the boundary's side and whether it is beyond the margin matter here, so
    // the distance search can stop at the target instead of its usual reach of several cells.
    if (analyticField.shell == 0.0) { distanceCutoff = max(query.tolerance, 16.0 * query.margin); }
    let boundary = boundaryRange(p);
    distanceCutoff = 0.0;
    return rangeSign(composeLatticeRange(vec2f(lattice), boundary));
  }
  return rangeSign(boundaryRange(p));
}

fn refineSigns(center: vec3f, reach: f32, clipInterior: bool, initialSigns: u32) -> u32 {
  var signs = initialSigns;
  var distance = reach;
  // Diagonals span narrow corners. Shorter steps also reach small clipped islands.
  for (var step = 0u; step < 14u && signs != 3u && distance > query.margin; step++) {
    for (var i = 0u; i < 27u && signs != 3u; i++) {
      let axis = vec3f(f32(i % 3u), f32((i / 3u) % 3u), f32(i / 9u)) - vec3f(1.0);
      let count = dot(abs(axis), vec3f(1.0));
      if (count == 0.0 || (count == 1.0 && step < 6u)) { continue; }
      signs |= fieldSign(center + distance * normalize(axis), clipInterior);
    }
    distance *= 0.5;
  }
  return signs;
}

fn closestSegmentPoint(p: vec3f, a: vec3f, b: vec3f) -> vec3f {
  let edge = b - a;
  let fraction = clamp(dot(p - a, edge) / max(squared(edge), 1e-30), 0.0, 1.0);
  return a + fraction * edge;
}

fn closestTrianglePoint(p: vec3f, a: vec3f, b: vec3f, c: vec3f) -> vec3f {
  let normal = cross(b - a, c - a);
  let magnitude = squared(normal);
  if (magnitude > 0.0 && dot(cross(b - a, p - a), normal) >= 0.0
    && dot(cross(c - b, p - b), normal) >= 0.0 && dot(cross(a - c, p - c), normal) >= 0.0) {
    return p - normal * (dot(p - a, normal) / magnitude);
  }
  let ab = closestSegmentPoint(p, a, b);
  let bc = closestSegmentPoint(p, b, c);
  let ca = closestSegmentPoint(p, c, a);
  let first = select(bc, ab, squared(ab - p) <= squared(bc - p));
  return select(ca, first, squared(first - p) <= squared(ca - p));
}

fn hasClipWitness(center: vec3f, reach: f32) -> bool {
  if (analyticField.meshClip == 0u || reach <= 2.0 * query.margin) { return false; }
  let range = (reach - 2.0 * query.margin) * (reach - 2.0 * query.margin);
  var cursor = 0u;
  while (cursor < arrayLength(&clipNodes)) {
    let node = clipNodes[cursor];
    if (squared(center - clamp(center, node.low, node.high)) >= range) {
      cursor = node.escape;
      continue;
    }
    for (var i = node.first; i < node.first + node.count; i++) {
      let slot = 3u * i;
      let point = closestTrianglePoint(center, clipVertices[slot].xyz, clipVertices[slot + 1u].xyz, clipVertices[slot + 2u].xyz);
      if (squared(point - center) < range && (analyticField.pattern == 0u || analyticField.shell > 0.0
        || latticeValue(point) < -analyticField.margin)) {
        return true;
      }
    }
    cursor++;
  }
  return false;
}

@compute @workgroup_size(128)
fn verifyMeshToImplicit(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= query.count) { return; }
  let item = workItem(id.x);
  let index = id.x * 3u;
  let face = Patch(probeVertex(index), probeVertex(index + 1u), probeVertex(index + 2u));
  let normal = normalize(cross(face.b - face.a, face.c - face.a));
  let directions = array<vec3f, 4>(normal, vec3f(1, 0, 0), vec3f(0, 1, 0), vec3f(0, 0, 1));
  var depth = 0u;
  var path = 0u;
  var lower = 0.0;
  let retry = query.retry != 0u;
  let maxDepth = select(8u, 10u, retry);
  let maxVisits = select(2048u, 8192u, retry);
  for (var visit = 0u; visit < maxVisits; visit++) {
    var region = face;
    for (var level = depth; level > 0u; level--) { region = childPatch(region, (path >> (2u * (level - 1u))) & 3u); }
    let center = patchCenter(region);
    signHint = vec4f(0.0);
    let boundary = boundaryRange(center);
    // The probes around this centre reuse its inside/outside answer where they cannot have
    // crossed the surface (see signHint).
    signHint = lastBoundary;
    let range = implicitRange(center, boundary);
    lower = max(lower, (zeroDistance(range) - analyticField.margin) / analyticField.lipschitz - query.margin);
    if (lower > query.tolerance) { storeImplicitResult(item, lower, 0.0, 1u); return; }
    let reach = query.tolerance - patchRadius(region, center) - 2.0 * query.margin;
    var signs = rangeSign(range);
    var clipWitness = false;
    if (reach > 0.0) {
      let clipInterior = boundary.y + reach + analyticField.shell < -2.0 * query.margin;
      var offset = reach;
      // A long probe can step across both sides of a thin wall.
      for (var level = 0u; level < 6u && signs != 3u; level++) {
        for (var i = 0u; i < 4u && signs != 3u; i++) {
          signs |= fieldSign(center + offset * directions[i], clipInterior) | fieldSign(center - offset * directions[i], clipInterior);
        }
        offset *= 0.5;
      }
      if (retry && signs != 3u) {
        if (!clipInterior) { clipWitness = hasClipWitness(center, reach); }
        if (!clipWitness) { signs = refineSigns(center, reach, clipInterior, signs); }
      }
    }
    // The segment between opposite signs is inside the ball, so a zero covers the entire region.
    if (reach <= 0.0 || (signs != 3u && !clipWitness)) {
      if (depth == maxDepth) { break; }
      depth++;
      path <<= 2u;
      continue;
    }
    while (depth > 0u && (path & 3u) == 3u) { depth--; path >>= 2u; }
    if (depth == 0u) { storeImplicitResult(item, lower, query.tolerance, 0u); return; }
    path++;
  }
  storeImplicitResult(item, lower, 0.0, 2u);
}

fn octant(bits: u32) -> vec3f {
  return vec3f(f32(bits & 1u), f32((bits >> 1u) & 1u), f32((bits >> 2u) & 1u));
}

fn recordCoverageRegion(center: vec3f, side: f32) {
  let slot = atomicAdd(&result.coverageCount, 1u);
  if (slot < arrayLength(&coverageRegions)) { coverageRegions[slot] = vec4f(center, side); }
}

@compute @workgroup_size(128)
fn verifyImplicitToMesh(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= query.count) { return; }
  let index = workItem(id.x);
  let dims = analyticField.tileDims;
  let tile = vec3f(f32(index % dims.x), f32((index / dims.x) % dims.y), f32(index / (dims.x * dims.y)));
  let tileLow = analyticField.low + (tile - vec3f(0.5)) * analyticField.tileStep;
  var depth = 0u;
  var path = 0u;
  var lower = 0.0;
  var upper = 0.0;
  var unresolved = false;
  var lastRegion = vec4f(0.0);
  let retry = query.retry != 0u;
  let maxDepth = select(7u, 10u, retry);
  let maxVisits = select(4096u, 16384u, retry);
  // hints[d]: the inside/outside answer a tile at depth d may reuse (see signHint), set by the
  // tile it was split from.
  var hints: array<vec4f, 12>;
  for (var visit = 0u; visit < maxVisits; visit++) {
    signHint = hints[depth];
    var low = tileLow;
    var side = analyticField.tileStep;
    for (var level = depth; level > 0u; level--) {
      side *= 0.5;
      low += octant((path >> (3u * (level - 1u))) & 7u) * side;
    }
    // The clipped zero set is contained in the source bounds. Intersect each tile
    // with those bounds before forming its enclosing sphere or corner bounds.
    // Imported vertices and their bounds share the same float32 coordinates.
    let boundsMargin = select(2.0 * query.margin, 0.0, analyticField.meshClip != 0u);
    let clippedLow = max(low, analyticField.low - vec3f(boundsMargin));
    let clippedHigh = min(low + vec3f(side), analyticField.high + vec3f(boundsMargin));
    let center = 0.5 * (clippedLow + clippedHigh);
    let radius = 0.5 * length(clippedHigh - clippedLow) + query.margin;
    // The field interval excludes zero or the whole box must be checked.
    lastBoundary = vec4f(0.0);
    let mayCross = all(clippedLow <= clippedHigh) && mayContainZero(center, radius);
    // The tiles split from this one reuse its answer if it found one, else this one's hint.
    hints[min(depth + 1u, 11u)] = select(signHint, lastBoundary, lastBoundary.w != 0.0 && all(lastBoundary.xyz == center));
    if (mayCross) {
      let cutoff = query.tolerance + radius + 2.0 * query.margin;
      let hit = nearestTarget(center, cutoff * cutoff);
      let distance = sqrt(hit.squaredDistance);
      var bound = distance + radius + query.margin;
      if (retry && hit.triangle != 0xffffffffu && bound > query.tolerance) {
        let a = targetVertex(hit.triangle);
        let b = targetVertex(hit.triangle + 1u);
        let c = targetVertex(hit.triangle + 2u);
        var farthest = 0.0;
        for (var i = 0u; i < 8u; i++) {
          farthest = max(farthest, triangleDistance(mix(clippedLow, clippedHigh, octant(i)), a, b, c));
        }
        // Distance to the selected triangle is convex, so its maximum over the tile is at a corner.
        bound = min(bound, sqrt(farthest) + 2.0 * query.margin);
      }
      if (hit.triangle != 0xffffffffu && bound <= query.tolerance) {
        upper = max(upper, bound);
      } else {
        let minimum = distance - radius - query.margin;
        if (minimum > query.tolerance) {
          var signs = fieldSign(center, false);
          for (var i = 0u; i < 8u && signs != 3u; i++) { signs |= fieldSign(mix(clippedLow, clippedHigh, octant(i)), false); }
          if (signs == 3u) {
            recordCoverageRegion(center, side);
            storeImplicitResult(index, minimum, 0.0, 1u);
            return;
          }
        }
        if (lastRegion.w == 0.0 || side < lastRegion.w) { lastRegion = vec4f(center, side); }
        if (depth == maxDepth) {
          unresolved = true;
        } else {
          depth++;
          path <<= 3u;
          continue;
        }
      }
    }
    while (depth > 0u && (path & 7u) == 7u) { depth--; path >>= 3u; }
    if (depth == 0u) {
      if (retry && unresolved) { recordCoverageRegion(lastRegion.xyz, -lastRegion.w); }
      storeImplicitResult(index, lower, upper, select(0u, 2u, unresolved));
      return;
    }
    path++;
  }
  if (retry && lastRegion.w > 0.0) { recordCoverageRegion(lastRegion.xyz, -lastRegion.w); }
  storeImplicitResult(index, lower, 0.0, 2u);
}
