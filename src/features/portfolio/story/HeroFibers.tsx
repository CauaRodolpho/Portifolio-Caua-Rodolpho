import { useEffect, useRef } from "react";
import { useTheme } from "@/components/theme-provider";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./hero-fibers-shader";

const STILL_TIME = 14; // instante mostrado quando não há movimento
const SLOW_FRAME = 30; // ms: acima disso, a resolução cai
const BANDS = 3;
const REVEAL_SECONDS = 1.6;
const SEGMENTS = 160; // até 203 fibras cabem no índice de 16 bits

/** Fitas de todas as fibras em um buffer só: a forma é calculada no vertex shader. */
function createFibers(count: number) {
  const vertices = new Float32Array(count * (SEGMENTS + 1) * 2 * 4);
  const indices = new Uint16Array(count * SEGMENTS * 6);
  let v = 0;
  let i = 0;
  for (let fiber = 0; fiber < count; fiber += 1) {
    // Três fitas com os fios em ordem; o sorteio (baixa discrepância) só varia luz e ritmo.
    const perBand = count / BANDS;
    const seedA = Math.floor(fiber / perBand) + ((fiber % perBand) + 0.5) / perBand;
    const seedB = (0.5 + fiber * 0.569840296) % 1;
    const first = fiber * (SEGMENTS + 1) * 2;
    for (let step = 0; step <= SEGMENTS; step += 1) {
      for (const side of [-1, 1]) {
        vertices.set([step / SEGMENTS, side, seedA, seedB], v);
        v += 4;
      }
      if (step < SEGMENTS) {
        const at = first + step * 2;
        indices.set([at, at + 1, at + 2, at + 2, at + 1, at + 3], i);
        i += 6;
      }
    }
  }
  return { vertices, indices };
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Fundo da hero: fitas de fibras ópticas em 3D. Sem WebGL, o gradiente de `.hero-fibers` continua no lugar.
 * `start` dispara a entrada, em que os fios se desenham.
 * `playing` falso (botão de pausa) e `prefers-reduced-motion` mostram um quadro parado.
 */
export function HeroFibers({ playing, start = true }: { playing: boolean; start?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const state = useRef({ playing, start, light: theme === "light" ? 1 : 0, refresh: () => {} });

  useEffect(() => {
    state.current.playing = playing;
    state.current.start = start;
    state.current.light = theme === "light" ? 1 : 0;
    state.current.refresh();
  }, [playing, start, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>(".hero");
    const shared = state.current;
    if (!canvas || !hero) return;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    gl.useProgram(program);
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const { vertices, indices } = createFibers(coarse ? 90 : 168);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    const fiber = gl.getAttribLocation(program, "a_fiber");
    gl.enableVertexAttribArray(fiber);
    gl.vertexAttribPointer(fiber, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      view: uniform("u_view"),
      center: uniform("u_center"),
      scale: uniform("u_scale"),
      time: uniform("u_time"),
      light: uniform("u_light"),
      reveal: uniform("u_reveal"),
      tilt: uniform("u_tilt"),
      pointer: uniform("u_pointer"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const minFrame = coarse ? 1000 / 30 - 4 : 0;
    const pointer = { x: 0, y: 0, force: 0, targetX: 0, targetY: 0, targetForce: 0 };
    const tilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let width = 1;
    let height = 1;
    const density = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
    let quality = 1;
    let light = shared.light;
    let time = STILL_TIME;
    let reveal = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let lost = false;
    let samples = 0;
    let elapsed = 0;

    const resize = () => {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(width * density * quality);
      canvas.height = Math.round(height * density * quality);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = () => {
      if (lost) return;
      const wide = width >= 640;
      gl.uniform2f(uniforms.view, width, height);
      // Tela larga: cabo atrás da ilustração. Celular: atrás do personagem, no topo.
      gl.uniform2f(uniforms.center, wide ? 0.42 : 0.1, wide ? 0.08 : 1 - 500 / height);
      gl.uniform1f(uniforms.scale, wide ? Math.min(width, 1700) * 0.19 : 150);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.light, light);
      gl.uniform1f(uniforms.reveal, reveal * (2 - reveal));
      // Balanço próprio, para a profundidade aparecer também no toque.
      gl.uniform2f(
        uniforms.tilt,
        tilt.x + Math.sin(time * 0.17) * 0.16,
        tilt.y + Math.cos(time * 0.13) * 0.08,
      );
      gl.uniform3f(uniforms.pointer, pointer.x, pointer.y, pointer.force);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.blendFunc(gl.ONE, light > 0.5 ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    };
    const moving = () => shared.playing && !reduced.matches && visible && !document.hidden && !lost;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const delta = now - last;
      if (delta < minFrame) return;
      last = now;
      // Aparelho lento: menos pixels, em vez de travar a página.
      if (delta < 250) {
        samples += 1;
        elapsed += delta;
      }
      if (samples === 40) {
        if (elapsed / samples > SLOW_FRAME + minFrame / 2 && quality > 0.4) {
          quality *= 0.75;
          resize();
        }
        samples = 0;
        elapsed = 0;
      }
      const step = Math.min(delta, 60) / 1000;
      const ease = 1 - Math.exp(-step * 5);
      time += step;
      if (shared.start) reveal = Math.min(1, reveal + step / REVEAL_SECONDS);
      light += (shared.light - light) * ease;
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      pointer.force += (pointer.targetForce - pointer.force) * ease;
      tilt.x += (tilt.targetX - tilt.x) * ease * 0.7;
      tilt.y += (tilt.targetY - tilt.y) * ease * 0.7;
      draw();
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (moving()) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        light = shared.light;
        // Parado de propósito (pausa ou movimento reduzido): mostra os fios completos.
        if (!shared.playing || reduced.matches) reveal = 1;
        draw();
      }
    };
    shared.refresh = refresh;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - box.left - box.width / 2;
      pointer.targetY = box.top + box.height / 2 - event.clientY;
      tilt.targetX = (pointer.targetX / box.width) * 1.1;
      tilt.targetY = (-pointer.targetY / box.height) * 0.8;
      if (pointer.targetForce === 0 && pointer.force < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetForce = 1;
    };
    const onLeave = () => {
      pointer.targetForce = 0;
      tilt.targetX = 0;
      tilt.targetY = 0;
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(frame);
      canvas.style.display = "none";
      canvas.parentElement?.classList.remove("is-live");
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resizeObserver.observe(canvas);
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", refresh);
    reduced.addEventListener("change", refresh);
    canvas.addEventListener("webglcontextlost", onLost);
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    canvas.parentElement?.classList.add("is-live");
    resize();
    refresh();

    return () => {
      shared.refresh = () => {};
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      reduced.removeEventListener("change", refresh);
      canvas.removeEventListener("webglcontextlost", onLost);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="hero-fibers" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
