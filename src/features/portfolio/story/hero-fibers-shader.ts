/**
 * Fitas de fibras ópticas em 3D.
 *
 * Os fios correm lado a lado em três fitas que se torcem no espaço. O vertex shader
 * calcula a curva, gira a cena conforme o ponteiro, projeta em perspectiva e abre
 * as fibras em volta do mouse. O fragment shader desenha o fio e os pulsos de luz.
 */
export const VERTEX_SHADER = `
precision highp float;

attribute vec4 a_fiber; // x: posição ao longo do fio (0-1), y: lado do traço, z: fita + posição nela, w: sorteio

uniform vec2 u_view;    // tamanho da hero em px de CSS
uniform vec2 u_center;  // centro da cena, em coordenadas de tela (-1 a 1)
uniform float u_scale;
uniform float u_time;
uniform vec2 u_tilt;    // rotação da câmera: x = guinada, y = inclinação
uniform vec3 u_pointer; // xy em px a partir do centro, z = força

varying float v_side;
varying float v_t;
varying float v_depth;
varying vec2 v_seed;
varying float v_near;
varying float v_thin;

vec3 curve(float t) {
  // Parte inteira do sorteio: em qual fita o fio está. Fração: a posição dele na largura da fita.
  float band = floor(a_fiber.z);
  float lane = fract(a_fiber.z) * 2.0 - 1.0;
  float x = mix(-4.8, 4.8, t);
  float spread = 0.62 + 0.34 * sin(x * 0.55 + band * 2.4 + u_time * 0.09);
  float twist = x * 0.5 + band * 2.0 + lane * 0.45 + u_time * 0.11;
  return vec3(
    x,
    0.55 * sin(x * 0.62 + band * 1.5 + u_time * 0.1) + lane * spread * cos(twist),
    0.8 * cos(x * 0.5 + band * 2.2) + lane * spread * sin(twist)
  );
}

vec3 project(vec3 p) {
  // Inclinação fixa do cabo na tela.
  float c = cos(0.5);
  float s = sin(0.5);
  p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  c = cos(u_tilt.x);
  s = sin(u_tilt.x);
  p.xz = vec2(c * p.x + s * p.z, c * p.z - s * p.x);
  c = cos(u_tilt.y);
  s = sin(u_tilt.y);
  p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
  float depth = max(5.2 - p.z, 0.7);
  return vec3(p.xy * u_scale * 5.2 / depth + u_center * u_view * 0.5, depth);
}

vec3 bend(vec3 p) {
  vec2 away = p.xy - u_pointer.xy;
  p.xy += away * u_pointer.z * 0.85 * exp(-dot(away, away) / 42000.0);
  return p;
}

void main() {
  vec3 here = bend(project(curve(a_fiber.x)));
  vec3 next = bend(project(curve(a_fiber.x + 0.004)));
  vec2 dir = normalize(next.xy - here.xy + 0.0001);
  float width = clamp(34.0 / (here.z * here.z), 0.7, 8.0) * (0.75 + 0.7 * fract(a_fiber.z * 17.3));
  // Fio mais fino que o pixel não some nem serrilha: fica na largura mínima e mais apagado.
  v_thin = clamp(width / 1.7, 0.35, 1.0);
  width = max(width, 1.7);
  vec2 away = here.xy - u_pointer.xy;

  v_side = a_fiber.y;
  v_t = a_fiber.x;
  v_depth = smoothstep(7.4, 3.4, here.z);
  v_seed = a_fiber.zw;
  v_near = u_pointer.z * exp(-dot(away, away) / 42000.0);

  vec2 position = here.xy + vec2(-dir.y, dir.x) * a_fiber.y * width;
  gl_Position = vec4(position / (u_view * 0.5), 0.0, 1.0);
}`;

export const FRAGMENT_SHADER = `
precision highp float;

uniform float u_time;
uniform float u_reveal; // 0 a 1: quanto dos fios já foi desenhado na entrada
uniform float u_light; // 0 = tema escuro, 1 = tema claro

varying float v_side;
varying float v_t;
varying float v_depth;
varying vec2 v_seed;
varying float v_near;
varying float v_thin;

void main() {
  float across = abs(v_side);
  float core = smoothstep(0.8, 0.0, across);
  float glow = pow(1.0 - across, 2.0);

  // Pulsos: cabeça acesa e rastro que se apaga, cada fibra no seu ritmo.
  float speed = 0.05 + 0.07 * fract(v_seed.y * 7.13);
  float phase = fract(v_t * 1.5 - u_time * speed + v_seed.y * 13.7);
  float pulse = pow(phase, 18.0) * smoothstep(1.0, 0.992, phase);
  pulse *= step(0.62, fract(v_seed.y * 31.7));

  float ends = smoothstep(0.0, 0.12, v_t) * smoothstep(1.0, 0.88, v_t);
  ends *= smoothstep(0.0, 0.25, u_reveal * 1.25 - v_t);
  float thread = (0.08 + 0.62 * v_depth * v_depth) * (0.75 + 0.25 * fract(v_seed.y * 5.3)) * v_thin;
  float energy = (thread * core + pulse * (core + 0.7 * glow) * (0.5 + 1.2 * v_depth)
    + v_near * core * 0.4) * ends;

  vec3 cyan = vec3(0.10, 0.84, 0.95);
  vec3 blue = vec3(0.05, 0.40, 1.0);
  vec3 tint = mix(blue, cyan, clamp(fract(v_seed.x) * 1.1 + v_near, 0.0, 1.0));
  vec3 darkColor = mix(tint, vec3(0.86, 0.99, 1.0), clamp(pulse * core, 0.0, 0.85)) * energy;
  vec3 ink = mix(vec3(0.0, 0.60, 0.80), vec3(0.02, 0.34, 0.86), fract(v_seed.x));

  // Escuro soma luz; claro funciona como tinta.
  float a = clamp(energy, 0.0, 1.0);
  vec4 dark = vec4(darkColor, a * 0.6);
  vec4 light = vec4(ink * a, a);
  gl_FragColor = mix(dark, light, u_light);
}`;
