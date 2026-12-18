uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vMix;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float glow = smoothstep(0.5, 0.0, d);
  vec3 color = mix(uColorA, uColorB, smoothstep(0.8, 1.0, vMix));
  gl_FragColor = vec4(color, glow * vAlpha);
}
