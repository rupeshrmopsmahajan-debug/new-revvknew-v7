// export const PALETTE_SPECS = {
//   azure: {
//     base: [0.15, 0.52, 0.98],
//     mid: [0.42, 0.72, 1.0],
//     cloud: [0.95, 0.97, 1.0],
//     accent: [0.92, 0.64, 0.94],
//     seed: 1.37,
//     fallbackCss:
//       'radial-gradient(120% 100% at 80% 15%, rgba(242,248,255,0.95) 0%, rgba(107,184,255,0.85) 38%, rgba(35,136,255,0.98) 100%)',
//   },
//   rose: {
//     base: [0.84, 0.29, 0.49], // Tuned to match --primary (#d74a7e)
//     mid: [0.96, 0.54, 0.7],
//     cloud: [1.0, 0.94, 0.96],
//     accent: [0.98, 0.85, 0.91],
//     seed: 4.19,
//     fallbackCss:
//       'radial-gradient(120% 100% at 85% 20%, rgba(255,243,245,0.92) 0%, rgba(245,138,178,0.88) 42%, rgba(215,74,126,0.98) 100%)',
//   },
//   moss: {
//     base: [0.47, 0.67, 0.21],
//     mid: [0.66, 0.81, 0.39],
//     cloud: [0.96, 0.98, 0.91],
//     accent: [0.95, 0.91, 0.48],
//     seed: 7.83,
//     fallbackCss:
//       'radial-gradient(120% 100% at 78% 18%, rgba(244,249,232,0.9) 0%, rgba(168,205,98,0.86) 44%, rgba(119,170,54,0.98) 100%)',
//   },
//   violet: {
//     base: [0.43, 0.27, 0.93],
//     mid: [0.65, 0.52, 0.98],
//     cloud: [0.96, 0.95, 1.0],
//     accent: [0.98, 0.65, 0.82],
//     seed: 10.61,
//     fallbackCss:
//       'radial-gradient(120% 100% at 80% 18%, rgba(246,243,255,0.92) 0%, rgba(166,133,250,0.86) 44%, rgba(110,69,237,0.98) 100%)',
//   },
//   amber: {
//     base: [0.92, 0.45, 0.14],
//     mid: [0.98, 0.67, 0.34],
//     cloud: [1.0, 0.96, 0.9],
//     accent: [1.0, 0.86, 0.56],
//     seed: 13.45,
//     fallbackCss:
//       'radial-gradient(120% 100% at 80% 18%, rgba(255,247,235,0.92) 0%, rgba(250,171,87,0.86) 44%, rgba(235,115,36,0.98) 100%)',
//   },
// };

// export const PALETTE_ORDER = ['rose', 'azure', 'moss', 'violet', 'amber'];

// export const VERTEX_SHADER_SRC = `
// attribute vec2 a_position;
// varying vec2 v_uv;
// void main() {
//   v_uv = a_position * 0.5 + 0.5;
//   gl_Position = vec4(a_position, 0.0, 1.0);
// }
// `;

// export const FRAGMENT_SHADER_SRC = `
// precision mediump float;

// varying vec2 v_uv;

// uniform float u_time;
// uniform vec2 u_resolution;
// uniform vec2 u_mouse;
// uniform float u_hover;
// uniform vec3 u_baseColor;
// uniform vec3 u_midColor;
// uniform vec3 u_cloudColor;
// uniform vec3 u_accentColor;
// uniform float u_seed;

// float hash(vec2 p) {
//   p = fract(p * vec2(123.34, 456.21));
//   p += dot(p, p + 45.32);
//   return fract(p.x * p.y);
// }

// float noise(vec2 p) {
//   vec2 i = floor(p);
//   vec2 f = fract(p);
//   vec2 u = f * f * (3.0 - 2.0 * f);
//   float a = hash(i);
//   float b = hash(i + vec2(1.0, 0.0));
//   float c = hash(i + vec2(0.0, 1.0));
//   float d = hash(i + vec2(1.0, 1.0));
//   return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
// }

// float fbm(vec2 p) {
//   float value = 0.0;
//   float amp = 0.52;
//   mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
//   for (int i = 0; i < 4; i++) {
//     value += amp * noise(p);
//     p = rot * p * 2.02 + vec2(1.7, 9.2);
//     amp *= 0.5;
//   }
//   return value;
// }

// void main() {
//   vec2 uv = v_uv;
//   float aspect = u_resolution.x / max(u_resolution.y, 1.0);
//   vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
//   vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

//   float t = u_time * 0.22;

//   vec2 delta = p - m;
//   float dist = length(delta);
//   float influence = exp(-dist * dist * 5.2) * u_hover;
//   float angle = influence * 0.85;
//   float s = sin(angle);
//   float c = cos(angle);
//   vec2 swirled = mat2(c, -s, s, c) * delta + m;
//   vec2 flowCoord = mix(p, swirled, 0.65) * 1.85 + vec2(u_seed, u_seed * 0.63);

//   vec2 q = vec2(
//     fbm(flowCoord + vec2(t * 0.55, -t * 0.35)),
//     fbm(flowCoord + vec2(-t * 0.42 + 4.2, t * 0.48 + 1.8))
//   );

//   vec2 r = vec2(
//     fbm(flowCoord + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.28, t * 0.18)),
//     fbm(flowCoord + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.24, t * 0.31))
//   );

//   float f = fbm(flowCoord + 2.15 * r);

//   vec3 col = mix(u_baseColor, u_midColor, smoothstep(0.18, 0.72, f));

//   float cloudMask = smoothstep(0.46, 0.88, f * 0.72 + q.x * 0.42);
//   float rightBias = smoothstep(-0.35, 0.85, uv.x * 0.75 + (1.0 - uv.y) * 0.25);
//   float finalCloud = clamp(cloudMask * mix(0.42, 0.96, rightBias), 0.0, 0.92);
//   col = mix(col, u_cloudColor, finalCloud * 0.82);

//   float pointerBloom = exp(-dist * dist * 11.5) * u_hover;
//   float caustic = smoothstep(0.35, 0.85, r.x) * pointerBloom;
//   col = mix(col, u_accentColor, clamp(pointerBloom * 0.45 + caustic * 0.38, 0.0, 0.72));

//   float textGuard = (1.0 - smoothstep(0.0, 0.72, uv.x)) * 0.16;
//   col = mix(col, u_baseColor * 0.86, textGuard);

//   col = clamp(col, 0.0, 1.0);
//   gl_FragColor = vec4(col, 1.0);
// }
// `;
export const PALETTE_SPECS = {
  // azure: {
  //   base: [0.15, 0.52, 0.98],
  //   mid: [0.42, 0.72, 1.0],
  //   cloud: [0.95, 0.97, 1.0],
  //   accent: [0.92, 0.64, 0.94],
  //   seed: 1.37,
  //   fallbackCss:
  //     'radial-gradient(120% 100% at 80% 15%, rgba(242,248,255,0.95) 0%, rgba(107,184,255,0.85) 38%, rgba(35,136,255,0.98) 100%)',
  // },
  rose: {
    base: [0.84, 0.29, 0.49], // Tuned to match --primary (#d74a7e)
    mid: [0.96, 0.54, 0.7],
    cloud: [1.0, 0.94, 0.96],
    accent: [0.98, 0.85, 0.91],
    seed: 4.19,
    fallbackCss:
      'radial-gradient(120% 100% at 85% 20%, rgba(255,243,245,0.92) 0%, rgba(245,138,178,0.88) 42%, rgba(215,74,126,0.98) 100%)',
  },
  // moss: {
  //   base: [0.47, 0.67, 0.21],
  //   mid: [0.66, 0.81, 0.39],
  //   cloud: [0.96, 0.98, 0.91],
  //   accent: [0.95, 0.91, 0.48],
  //   seed: 7.83,
  //   fallbackCss:
  //     'radial-gradient(120% 100% at 78% 18%, rgba(244,249,232,0.9) 0%, rgba(168,205,98,0.86) 44%, rgba(119,170,54,0.98) 100%)',
  // },
  // violet: {
  //   base: [0.43, 0.27, 0.93],
  //   mid: [0.65, 0.52, 0.98],
  //   cloud: [0.96, 0.95, 1.0],
  //   accent: [0.98, 0.65, 0.82],
  //   seed: 10.61,
  //   fallbackCss:
  //     'radial-gradient(120% 100% at 80% 18%, rgba(246,243,255,0.92) 0%, rgba(166,133,250,0.86) 44%, rgba(110,69,237,0.98) 100%)',
  // },
  // amber: {
  //   base: [0.92, 0.45, 0.14],
  //   mid: [0.98, 0.67, 0.34],
  //   cloud: [1.0, 0.96, 0.9],
  //   accent: [1.0, 0.86, 0.56],
  //   seed: 13.45,
  //   fallbackCss:
  //     'radial-gradient(120% 100% at 80% 18%, rgba(255,247,235,0.92) 0%, rgba(250,171,87,0.86) 44%, rgba(235,115,36,0.98) 100%)',
  // },
};

export const PALETTE_ORDER = ['rose', 'azure', 'moss', 'violet', 'amber'];

export const VERTEX_SHADER_SRC = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER_SRC = `
precision mediump float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_hover;
uniform vec3 u_baseColor;
uniform vec3 u_midColor;
uniform vec3 u_cloudColor;
uniform vec3 u_accentColor;
uniform float u_seed;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

  float t = u_time * 0.22;

  vec2 delta = p - m;
  float dist = length(delta);
  float influence = exp(-dist * dist * 5.2) * u_hover;
  float angle = influence * 0.85;
  float s = sin(angle);
  float c = cos(angle);
  vec2 swirled = mat2(c, -s, s, c) * delta + m;
  vec2 flowCoord = mix(p, swirled, 0.65) * 1.85 + vec2(u_seed, u_seed * 0.63);

  vec2 q = vec2(
    fbm(flowCoord + vec2(t * 0.55, -t * 0.35)),
    fbm(flowCoord + vec2(-t * 0.42 + 4.2, t * 0.48 + 1.8))
  );

  vec2 r = vec2(
    fbm(flowCoord + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.28, t * 0.18)),
    fbm(flowCoord + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.24, t * 0.31))
  );

  float f = fbm(flowCoord + 2.15 * r);

  vec3 col = mix(u_baseColor, u_midColor, smoothstep(0.18, 0.72, f));

  float cloudMask = smoothstep(0.46, 0.88, f * 0.72 + q.x * 0.42);
  float rightBias = smoothstep(-0.35, 0.85, uv.x * 0.75 + (1.0 - uv.y) * 0.25);
  float finalCloud = clamp(cloudMask * mix(0.42, 0.96, rightBias), 0.0, 0.92);
  col = mix(col, u_cloudColor, finalCloud * 0.82);

  float pointerBloom = exp(-dist * dist * 11.5) * u_hover;
  float caustic = smoothstep(0.35, 0.85, r.x) * pointerBloom;
  col = mix(col, u_accentColor, clamp(pointerBloom * 0.45 + caustic * 0.38, 0.0, 0.72));

  float textGuard = (1.0 - smoothstep(0.0, 0.72, uv.x)) * 0.16;
  col = mix(col, u_baseColor * 0.86, textGuard);

  col = clamp(col, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;
