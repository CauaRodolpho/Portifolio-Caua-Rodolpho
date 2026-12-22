/**
 * Luz atravessando a água (cáusticas), calculada por pixel.
 *
 * A superfície é uma soma de ondas `h`. Cada ponto do fundo recebe a luz que a
 * superfície desviou em `REFRACTION * grad(h)`; onde os raios se cruzam, o
 * determinante do jacobiano desse desvio chega a zero e a luz se concentra em
 * filamentos. Ciano e azul usam desvios um pouco diferentes, como numa dispersão
 * real, e por isso as bordas dos filamentos mudam de cor.
 */
export const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

export const FRAGMENT_SHADER = `
precision highp float;

uniform float u_unit;     // pixels do canvas por unidade da cena
uniform float u_time;
uniform float u_light;    // 0 = tema escuro, 1 = tema claro
uniform vec3 u_pointer;   // xy na cena, z = força da lente

const float REFRACTION = 0.42;
const int WAVES = 9;

vec2 gradient;
vec3 hessian; // hxx, hyy, hxy

void surface(vec2 p) {
  gradient = vec2(0.0);
  hessian = vec3(0.0);
  float angle = 0.4;
  float k = 1.85;
  float phase = 0.0;
  for (int i = 0; i < WAVES; i++) {
    vec2 dir = vec2(cos(angle), sin(angle));
    float x = dot(dir, p) * k + u_time * (0.22 + 0.09 * k) + phase;
    float amp = 0.92 / (k * k);
    float c = cos(x) * amp * k;
    float s = -sin(x) * amp * k * k;
    gradient += dir * c;
    hessian += s * vec3(dir.x * dir.x, dir.y * dir.y, dir.x * dir.y);
    angle += 2.399963;
    phase += 1.7 + k;
    k *= 1.19;
  }
  // O ponteiro age como uma lente suave sobre a água.
  vec2 d = p - u_pointer.xy;
  float inv = 1.0 / 0.16;
  float g = u_pointer.z * exp(-0.5 * dot(d, d) * inv);
  gradient -= d * inv * g;
  hessian += g * vec3(d.x * d.x * inv * inv - inv, d.y * d.y * inv * inv - inv, d.x * d.y * inv * inv);
}

float focus(float depth) {
  float det = (1.0 + depth * hessian.x) * (1.0 + depth * hessian.y)
    - depth * depth * hessian.z * hessian.z;
  // Depois do cruzamento (det < 0) os raios seguem sobrepostos: a luz continua forte.
  return 1.0 / (max(det, 0.12 * abs(det)) + 0.1);
}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  vec2 q = gl_FragCoord.xy / u_unit;
  vec2 p = q;
  for (int i = 0; i < 3; i++) {
    surface(p);
    p = q - REFRACTION * gradient;
  }
  surface(p);

  float cyan = focus(REFRACTION);
  float blue = focus(REFRACTION * 1.22);
  float web = smoothstep(1.6, 9.0, cyan);
  float halo = smoothstep(0.55, 6.5, blue);
  float glow = smoothstep(0.3, 2.2, focus(REFRACTION * 0.72));
  float grain = hash(gl_FragCoord.xy + floor(u_time * 9.0) * 17.0) - 0.5;

  // Escuro: luz ciano sobre água funda.
  vec3 darkColor = vec3(0.0, 0.075, 0.15)
    + vec3(0.0, 0.20, 0.33) * glow
    + vec3(0.0, 0.40, 0.66) * halo * 0.85
    + vec3(0.30, 0.62, 0.55) * web;
  darkColor *= 1.0 + grain * 0.55;
  float darkAlpha = clamp(max(darkColor.r, max(darkColor.g, darkColor.b)), 0.0, 1.0);

  // Claro: piscina rasa ao sol, filamentos brancos.
  float edge = halo * (1.0 - web);
  vec3 lightColor = mix(vec3(0.30, 0.71, 0.86), vec3(0.70, 0.93, 0.97), glow);
  lightColor = mix(lightColor, vec3(0.88, 0.98, 1.0), edge * 0.85);
  lightColor = mix(lightColor, vec3(1.0), web);
  lightColor += grain * 0.12;
  float lightAlpha = 0.72 + 0.28 * web;

  vec4 dark = vec4(clamp(darkColor, 0.0, darkAlpha), darkAlpha);
  vec4 light = vec4(clamp(lightColor, 0.0, 1.0) * lightAlpha, lightAlpha);
  gl_FragColor = mix(dark, light, u_light);
}`;
