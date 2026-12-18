uniform float uTime;
uniform float uProgress;
uniform float uDance;
uniform float uSpin;
uniform float uSize;
uniform float uPixelRatio;
uniform vec2 uMouse;

attribute vec3 aGrid;
attribute float aRandom;

varying float vMix;
varying float vAlpha;

void main() {
  // 1) Küre: hafifçe nefes alır, dansta titrer.
  float breathe = sin(uTime * 0.8 + aRandom * 6.2831) * 0.04;
  float dance = uDance * 0.35 * sin(uTime * 9.0 + aRandom * 30.0);
  vec3 sphere = position * (1.0 + breathe + dance);
  float c = cos(uSpin);
  float s = sin(uSpin);
  sphere.xz = mat2(c, -s, s, c) * sphere.xz;

  // 2) Devre kartı ızgarası: dalgalanan düzlem.
  vec3 grid = aGrid;
  grid.z += sin(grid.x * 1.4 + uTime) * cos(grid.y * 1.2 + uTime * 0.7) * 0.18;

  // Her parçacık biraz farklı zamanda geçiş yapar.
  float t = clamp(uProgress * 1.5 - aRandom * 0.5, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 pos = mix(sphere, grid, t);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // 3) Mouse'tan kaçış (görüş uzayında).
  vec2 away = mv.xy - uMouse;
  float dist = length(away) + 0.0001;
  mv.xy += (away / dist) * smoothstep(1.4, 0.0, dist) * 0.6;

  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.5 + aRandom) / -mv.z;

  vMix = aRandom + uDance * sin(uTime * 4.0 + aRandom * 10.0);
  vAlpha = 0.35 + 0.65 * aRandom;
}
