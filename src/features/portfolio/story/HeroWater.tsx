import { useEffect, useRef } from "react";
import { useTheme } from "@/components/theme-provider";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./hero-water-shader";

const STILL_TIME = 14; // instante mostrado quando não há movimento
const SLOW_FRAME = 30; // ms: acima disso, a resolução cai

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
 * Fundo da hero. Sem WebGL, o gradiente de `.hero-water` continua no lugar.
 * `playing` falso (botão de pausa) e `prefers-reduced-motion` mostram um quadro parado.
 */
export function HeroWater({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const state = useRef({ playing, light: theme === "light" ? 1 : 0, refresh: () => {} });

  useEffect(() => {
    state.current.playing = playing;
    state.current.light = theme === "light" ? 1 : 0;
    state.current.refresh();
  }, [playing, theme]);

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
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      unit: uniform("u_unit"),
      time: uniform("u_time"),
      light: uniform("u_light"),
      pointer: uniform("u_pointer"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const minFrame = coarse ? 1000 / 30 - 4 : 0;
    const pointer = { x: 0, y: 0, force: 0, targetX: 0, targetY: 0, targetForce: 0 };
    // px de CSS por unidade da cena: malha menor em telas estreitas.
    let unit = 190;
    let scale = coarse ? 0.7 : 1;
    let light = shared.light;
    let time = STILL_TIME;
    let last = 0;
    let frame = 0;
    let visible = true;
    let lost = false;
    let samples = 0;
    let elapsed = 0;

    const resize = () => {
      unit = canvas.clientWidth < 768 ? 130 : 190;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = () => {
      if (lost) return;
      gl.uniform1f(uniforms.unit, unit * scale);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.light, light);
      gl.uniform3f(uniforms.pointer, pointer.x, pointer.y, pointer.force);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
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
        if (elapsed / samples > SLOW_FRAME + minFrame / 2 && scale > 0.35) {
          scale *= 0.7;
          resize();
        }
        samples = 0;
        elapsed = 0;
      }
      const step = Math.min(delta, 60) / 1000;
      const ease = 1 - Math.exp(-step * 5);
      time += step;
      light += (shared.light - light) * ease;
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      pointer.force += (pointer.targetForce - pointer.force) * ease;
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
        draw();
      }
    };
    shared.refresh = refresh;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.targetX = (event.clientX - box.left) / unit;
      pointer.targetY = (box.bottom - event.clientY) / unit;
      if (pointer.targetForce === 0 && pointer.force < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetForce = 0.34;
    };
    const onLeave = () => {
      pointer.targetForce = 0;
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
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="hero-water" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
