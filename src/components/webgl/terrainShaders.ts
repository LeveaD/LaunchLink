// Shared 2D Simplex Noise + Architectural Plateau / Cursor Inspection Elevation GLSL
export const TERRAIN_ELEVATION_GLSL = /* glsl */ `
uniform float uTime;
uniform float uRelief;
uniform float uTerrace;
uniform vec2 uCursorXZ;
uniform float uCursorActive;
uniform float uCursorRadius;

vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute_3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

float snoise2D(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

  i = mod289_2(i);
  vec3 p = permute_3(permute_3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float evalTerrainElevation(vec2 p) {
  float n1 = snoise2D(p * 0.075 + vec2(uTime * 0.012, -uTime * 0.01));
  float n2 = snoise2D(p * 0.17 - vec2(uTime * 0.016, uTime * 0.014)) * 0.42;
  float n3 = snoise2D(p * 0.34 + vec2(4.2, -7.1)) * 0.16;

  // Machined plateau envelope (higher relief right/midground, lower calm corridor front-left behind display type)
  float heroMask = smoothstep(-24.0, 12.0, p.x * 0.65 - p.y * 0.35);
  float rawH = (n1 + n2 + n3) * (1.55 + 0.75 * heroMask);

  // Smooth architectural terracing
  float stepH = 0.62;
  float idx = floor(rawH / stepH);
  float f = fract(rawH / stepH);
  float smoothF = smoothstep(0.2, 0.8, f);
  float stepped = (idx + smoothF) * stepH;

  // Orthogonal architectural shelf undulation
  float shelf = cos(p.x * 0.25) * cos(p.y * 0.25) * 0.14 * uTerrace;
  float h = mix(rawH, stepped, uTerrace) + shelf;

  // Local cursor optical calibration lens: flattens & stabilizes relief cleanly under inspection radius
  float cDist = length(p - uCursorXZ);
  float cMask = smoothstep(uCursorRadius, 0.0, cDist) * uCursorActive;
  h = mix(h, stepped * 0.48, cMask * 0.78);

  return h * uRelief;
}
`;

export const TERRAIN_VERT = /* glsl */ `
${TERRAIN_ELEVATION_GLSL}

out vec2 vWorldXZ;
out float vElevation;
out float vCamDist;

void main() {
  // PlaneGeometry is pre-rotated onto XZ ground plane; modelMatrix maps local position directly to world
  vec4 worldBase = modelMatrix * vec4(position, 1.0);
  float elev = evalTerrainElevation(worldBase.xz);
  worldBase.y += elev;

  vWorldXZ = worldBase.xz;
  vElevation = elev;

  vec4 mvPos = viewMatrix * worldBase;
  vCamDist = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

export const TERRAIN_FRAG = /* glsl */ `
uniform vec2 uCursorXZ;
uniform float uCursorActive;
uniform float uCursorRadius;
uniform float uContourDensity;
uniform float uContourStrength;
uniform float uScanZ;
uniform float uScanWeight;
uniform float uGridBoost;
uniform float uReveal;

in vec2 vWorldXZ;
in float vElevation;
in float vCamDist;

out vec4 fragColor;

float analyticGrid(vec2 coord, float lineWidthPx) {
  vec2 deriv = max(fwidth(coord), vec2(1e-4));
  vec2 grid = abs(fract(coord - 0.5) - 0.5) / deriv;
  float line = min(grid.x, grid.y);
  return 1.0 - clamp(line / lineWidthPx, 0.0, 1.0);
}

void main() {
  // Deep Carbon Obsidian (#0A0A09) backdrop & fog
  vec3 obsidian = vec3(0.0392, 0.0392, 0.0353);
  vec3 slateGrid = vec3(0.225, 0.222, 0.208);
  vec3 ashMajor = vec3(0.36, 0.355, 0.332);
  vec3 warmBone = vec3(0.949, 0.941, 0.918);
  vec3 cobalt = vec3(0.231, 0.357, 1.0);

  // Fade subpixel grid cleanly into horizon before Nyquist moire limit
  float distFade = exp(-vCamDist * 0.022);

  // 1. Analytic minor (1.0u) & major (4.0u) blueprint grid
  float minorLine = analyticGrid(vWorldXZ, 1.05) * distFade;
  float majorLine = analyticGrid(vWorldXZ / 4.0, 1.28) * distFade;

  // 2. Analytic topographic elevation contour rings
  float contourCoord = vElevation * uContourDensity;
  float contourDeriv = max(fwidth(contourCoord), 1e-4);
  float contourDist = abs(fract(contourCoord - 0.5) - 0.5) / contourDeriv;
  float contourLine = (1.0 - clamp(contourDist / 1.18, 0.0, 1.0)) * uContourStrength * distFade;

  // 3. Precision '+' crosshairs centered on major 4.0x4.0 grid junctions
  vec2 cellPos = (fract(vWorldXZ / 4.0 + 0.5) - 0.5) * 4.0;
  vec2 worldDeriv = max(fwidth(vWorldXZ), vec2(1e-4));
  float armLen = 0.26;
  float xArm = (1.0 - clamp(abs(cellPos.y) / (worldDeriv.y * 1.25), 0.0, 1.0)) * step(abs(cellPos.x), armLen);
  float zArm = (1.0 - clamp(abs(cellPos.x) / (worldDeriv.x * 1.25), 0.0, 1.0)) * step(abs(cellPos.y), armLen);
  float crosshairTick = max(xArm, zArm) * distFade;

  // 4. Cursor optical inspection field on 3D floor
  vec2 cDelta = vWorldXZ - uCursorXZ;
  float cDist = length(cDelta);
  float cDistDeriv = max(fwidth(cDist), 1e-4);
  float inspectMask = smoothstep(uCursorRadius, 0.15, cDist) * uCursorActive;

  float outerRing = (1.0 - clamp(abs(cDist - 2.6) / (cDistDeriv * 1.45), 0.0, 1.0)) * uCursorActive;
  float innerRing = (1.0 - clamp(abs(cDist - 0.55) / (cDistDeriv * 1.25), 0.0, 1.0)) * uCursorActive;

  float axisMask = step(cDist, 3.6) * step(0.65, cDist);
  float xCursorAxis = (1.0 - clamp(abs(cDelta.y) / (worldDeriv.y * 1.45), 0.0, 1.0)) * axisMask;
  float zCursorAxis = (1.0 - clamp(abs(cDelta.x) / (worldDeriv.x * 1.45), 0.0, 1.0)) * axisMask;
  float cursorAxes = max(xCursorAxis, zCursorAxis) * uCursorActive;

  // 5. Stage 01 sweeping diagnostic scan band
  float scanDelta = abs(vWorldXZ.y - uScanZ);
  float scanWave = exp(-scanDelta * scanDelta * 0.48) * uScanWeight * distFade;
  float scanCoreLine = (1.0 - clamp(scanDelta / max(worldDeriv.y * 1.6, 0.02), 0.0, 1.0)) * uScanWeight * distFade;

  // Subtle base shading lift on elevated plateaus
  float elevTint = clamp(vElevation * 0.22 + 0.14, 0.0, 0.5);
  vec3 col = obsidian + vec3(0.014, 0.014, 0.013) * elevTint;

  // Layer minor & major grids
  col = mix(col, slateGrid, minorLine * 0.36 * uGridBoost);
  col = mix(col, ashMajor, majorLine * 0.62 * uGridBoost);

  // Layer topographic contours (warm bone highlight with lift inside inspection / scan)
  float contourHighlight = clamp(0.36 + inspectMask * 0.48 + scanWave * 0.45, 0.0, 0.9);
  col = mix(col, warmBone, contourLine * contourHighlight);

  // Layer major intersection '+' ticks
  float tickHighlight = clamp(0.4 + inspectMask * 0.52 + scanWave * 0.42, 0.0, 0.92);
  col = mix(col, warmBone, crosshairTick * tickHighlight);

  // Layer optical inspection field illumination & surgical cobalt reticles (< 5% area)
  col += warmBone * (majorLine * inspectMask * 0.28 + minorLine * inspectMask * 0.14);
  col = mix(col, warmBone, outerRing * 0.68);
  col = mix(col, cobalt, clamp(innerRing * 0.92 + cursorAxes * 0.82, 0.0, 0.95));

  // Diagnostic scan highlight
  col = mix(col, cobalt, clamp(scanWave * majorLine * 0.6 + scanCoreLine * 0.55, 0.0, 0.72));

  // Keep left display headline zone comfortably quiet so white Caustics headline reads cleanly
  float headlineQuiet = smoothstep(-22.0, 6.0, vWorldXZ.x) * 0.48 + 0.52;
  col = mix(obsidian, col, headlineQuiet);

  // Seamless exponential horizon & near-camera dissolve into #0A0A09
  float fog = 1.0 - exp(-pow(max(vCamDist - 4.0, 0.0) * 0.021, 2.0));
  float nearFade = smoothstep(2.2, 5.2, vCamDist);
  float alpha = clamp((1.0 - fog) * nearFade * uReveal, 0.0, 1.0);

  vec3 finalCol = mix(obsidian, col, alpha);
  fragColor = vec4(finalCol, alpha);
}
`;

export const PACKET_VERT = /* glsl */ `
${TERRAIN_ELEVATION_GLSL}

uniform float uPacketSpeed;

in vec2 aRouteOrigin;
in vec2 aRouteSpan;
in float aSpeed;
in float aPhase;
in float aLength;

out vec2 vPacketUv;
out float vCamDist;

// Evaluates position + tangent along a closed orthogonal major-grid rectangle at arc length s
void sampleOrthogonalLoop(vec2 origin, vec2 span, float s, out vec2 posXZ, out vec2 dirXZ) {
  float w = max(abs(span.x), 4.0);
  float h = max(abs(span.y), 4.0);
  float sx = span.x >= 0.0 ? 1.0 : -1.0;
  float sz = span.y >= 0.0 ? 1.0 : -1.0;
  float perim = 2.0 * (w + h);
  float d = mod(s, perim);

  if (d < w) {
    posXZ = origin + vec2(sx * d, 0.0);
    dirXZ = vec2(sx, 0.0);
  } else if (d < w + h) {
    float t = d - w;
    posXZ = origin + vec2(sx * w, sz * t);
    dirXZ = vec2(0.0, sz);
  } else if (d < 2.0 * w + h) {
    float t = d - (w + h);
    posXZ = origin + vec2(sx * (w - t), sz * h);
    dirXZ = vec2(-sx, 0.0);
  } else {
    float t = d - (2.0 * w + h);
    posXZ = origin + vec2(0.0, sz * (h - t));
    dirXZ = vec2(0.0, -sz);
  }
}

void main() {
  // uv.x in [0, 1] -> 0 = tail, 1 = sharp leading packet head; uv.y in [0, 1] across ribbon width
  vPacketUv = uv;

  float w = max(abs(aRouteSpan.x), 4.0);
  float h = max(abs(aRouteSpan.y), 4.0);
  float perim = 2.0 * (w + h);

  float headDist = mod(uTime * aSpeed * uPacketSpeed + aPhase * perim, perim);
  float sampleDist = headDist - (1.0 - uv.x) * aLength;

  vec2 xz;
  vec2 tangent;
  sampleOrthogonalLoop(aRouteOrigin, aRouteSpan, sampleDist, xz, tangent);

  vec2 perp = vec2(-tangent.y, tangent.x);
  float width = mix(0.045, 0.085, smoothstep(0.45, 1.0, uv.x));
  vec2 offsetXZ = xz + perp * ((uv.y - 0.5) * width);

  float y = evalTerrainElevation(offsetXZ) + 0.045;
  vec4 mvPos = viewMatrix * vec4(offsetXZ.x, y, offsetXZ.y, 1.0);
  vCamDist = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

export const PACKET_FRAG = /* glsl */ `
uniform float uPacketIntensity;
uniform float uReveal;

in vec2 vPacketUv;
in float vCamDist;

out vec4 fragColor;

void main() {
  float across = 1.0 - smoothstep(0.0, 0.5, abs(vPacketUv.y - 0.5));
  float head = smoothstep(0.76, 0.99, vPacketUv.x);
  float tail = smoothstep(0.0, 0.96, vPacketUv.x);
  float tailCurve = pow(tail, 2.2);

  vec3 warmBone = vec3(0.949, 0.941, 0.918);
  vec3 cobalt = vec3(0.231, 0.357, 1.0);

  vec3 col = mix(cobalt, warmBone, head);
  float fog = 1.0 - exp(-pow(max(vCamDist - 4.0, 0.0) * 0.021, 2.0));
  float nearFade = smoothstep(2.2, 5.2, vCamDist);

  float alpha = across * tailCurve * (1.0 - fog) * nearFade * uPacketIntensity * uReveal;
  if (alpha < 0.004) discard;

  fragColor = vec4(col, alpha * 0.92);
}
`;
