import { useEffect, useRef } from "react";
import { Vector3, Euler, Matrix4 } from "three";

export default function Orb({ light }: { light: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const still = matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 700px)",
    ).matches;
    const { sin, cos, PI } = Math;
    const points: Vector3[] = [],
      stars: number[][] = [];
    for (let i = 1; i < 142; i++) {
      const v = (PI * i) / 142;
      const n = Math.floor(250 * sin(v));
      for (let j = 0; j < n; j++) {
        const u = (2 * PI * j) / n;
        const r =
          324 +
          sin(v) *
            (39 * sin(3 * u + v * 5) +
              23 * cos(5 * u - 4 * v) +
              13 * sin(12 * v + u));
        points.push(
          new Vector3(r * sin(v) * cos(u), r * cos(v), r * sin(v) * sin(u)),
        );
      }
    }
    for (let i = 0; i < 800; i++) {
      const u = i * 2.4,
        r = 298 + Math.random() * 225;
      stars.push([cos(u) * r, sin(u) * r, Math.random() * 3]);
    }
    let x = 0,
      y = 0,
      frame = 0,
      last = -100,
      time = 0,
      visible = true;
    const mouse = (e: PointerEvent) => {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    };
    const pos = new Vector3(),
      rot = new Matrix4();
    const colors = Array.from(
      { length: 101 },
      (_, i) => "hsl(" + (9 + i * 0.27) + " 96% " + (light ? 40 : 63) + "%)",
    );
    function draw(t: number) {
      if (!still) frame = requestAnimationFrame(draw);
      if (!visible || t - last < 33) return;
      time += Math.min(60, t - last) * 0.00019;
      last = t;
      ctx.setTransform(1, 0, 0, 1, 500, 500);
      ctx.clearRect(-500, -500, 1000, 1000);
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      for (const [a, b, s] of stars) {
        ctx.fillStyle = a < 0 ? "#ff521a" : "#ffe3bc";
        ctx.globalAlpha = 0.46 * (1 - Math.hypot(a, b) / 600) * 3;
        ctx.fillRect(a, b, s, s);
      }
      rot.makeRotationFromEuler(
        new Euler(0.28 + y * 0.4, time + x * 0.6, -0.54, "ZXY"),
      );
      for (const p of points) {
        const { x: a, y: b, z } = pos.copy(p).applyMatrix4(rot);
        const f = 0.5 + z / 830;
        ctx.globalAlpha = 0.08 + 0.88 * f * f;
        ctx.fillStyle =
          colors[
            Math.max(0, Math.min(100, Math.floor(50 + a * 0.11 + b * 0.07)))
          ];
        const s = 1.45 + f * 2.55;
        ctx.fillRect(a, b, s, s);
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    draw(0);
    if (!still) window.addEventListener("pointermove", mouse);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", mouse);
    };
  }, [light]);
  return <canvas width="1000" height="1000" ref={ref} aria-hidden="true" />;
}
