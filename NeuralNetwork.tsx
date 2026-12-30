import { useEffect, useRef } from "react";

export function NeuralNetwork({ light }: { light: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const g = ctx;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let seed = 314;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const stars = Array.from({ length: 560 }, () => [random(), random(), random(), random()]);
    const nodes = stars.slice(0, 162).map(([u, v, w, k]) => {
      const radius = 222 * w ** 0.27;
      const h = v * 2 - 1, a = 2 * Math.PI * u, s = radius * Math.sqrt(1 - h*h);
      return [s * Math.cos(a), radius * h, s * Math.sin(a), k];
    });
    // Keep neighbors fixed in 3D while the projection rotates.
    const edges: [number, number][] = [];
    nodes.forEach(([x,y,z], i) => {
      for (let j = 0; j < i; j++) {
        const [a,b,c] = nodes[j];
        if (Math.hypot(a-x,b-y,c-z) < 102) edges.push([i,j]);
      }
    });

    let x = 0, y = 0, scale = 1, px = 0, py = 0, mx = 0, my = 0;
    let frame = 0, last = 0, t = 1, visible = true;
    function dot(a: number, b: number, r: number, color: string | CanvasGradient) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(a, b, r, 0, Math.PI * 2);
      g.fill();
    }
    function glow(a: number, b: number, r: number, color: string) {
      const gradient = g.createRadialGradient(a,b,0,a,b,r);
      gradient.addColorStop(0,color);
      gradient.addColorStop(1,"#ff4a0c00");
      dot(a,b,r,gradient);
    }
    function draw() {
      g.save();
      g.resetTransform();
      g.clearRect(0,0,g.canvas.width,g.canvas.height);
      g.restore();
      for (const [u,v,w,k] of stars) {
        g.globalAlpha = .16 + .62*k*(.6+.4*Math.sin(t+k*539));
        dot(u*1120-660+px*10*k, v*650-325, .25+w*w*.95, light ? "#ac6741" : "#ffdfbd");
      }
      g.globalAlpha = 1;
      glow(0,0,321,light ? "#ff88351c" : "#bd39052b");
      const a = t*.12+px*.38, b = .28*Math.sin(.23*t)+py*.3;
      const points = nodes.map(([nx,ny,nz,k]) => {
        const u = nx*Math.cos(a)-nz*Math.sin(a), v = nx*Math.sin(a)+nz*Math.cos(a);
        const depth = v*Math.cos(b)+ny*Math.sin(b), q = 680/(680-depth);
        return [u*q, (ny*Math.cos(b)-v*Math.sin(b))*q, q, k];
      });
      g.lineWidth = .85;
      g.strokeStyle = light ? "#b23b10" : "#ff743a";
      for (const [i,j] of edges) {
        const [ax,ay,q] = points[i], [bx,by,r] = points[j];
        g.globalAlpha = Math.min(.85, ((q+r)/2)**4*.23);
        g.beginPath();
        g.moveTo(ax,ay);
        g.lineTo(bx,by);
        g.stroke();
        if (i%6 === 0) {
          const f = (t*.33+i*.49+j*.73)%1;
          g.globalAlpha = 1;
          dot(ax+(bx-ax)*f,ay+(by-ay)*f,1.35,light ? "#942800" : "#ffeacf");
        }
      }
      g.globalAlpha = 1;
      for (const [ax,ay,q,k] of points.sort((a,b) => a[2]-b[2])) {
        const r = q*q*(1.1+2.3*k)*(.94+.17*Math.sin(3*t+k*87));
        glow(ax,ay,5*r,light ? "#ff571353" : "#ff510795");
        dot(ax,ay,r,light ? "#b03805" : "#ff682d");
        dot(ax,ay,.6*r,light ? "#ff8133" : "#fff3cb");
      }
    }
    function resize() {
      const {clientWidth: w, clientHeight: h} = g.canvas;
      const d = Math.min(devicePixelRatio, 2);
      g.canvas.width = w*d;
      g.canvas.height = h*d;
      x = w*(w<=700 ? .5 : .735);
      y = h*.5;
      scale = Math.min(h/610, w/(w<=700 ? 715 : 1330)) || 1;
      g.setTransform(d*scale,0,0,d*scale,x*d,y*d);
      draw();
    }
    function move(e: PointerEvent) {
      if (motion.matches || !visible || e.pointerType === "touch") return;
      const rect = g.canvas.getBoundingClientRect();
      mx = Math.max(-1,Math.min(1,(e.clientX-rect.left-x)/scale/320));
      my = Math.max(-1,Math.min(1,(e.clientY-rect.top-y)/scale/260));
    }
    function tick(now: number) {
      if (now-last >= 32) {
        t += Math.min(.06,(now-last)/1000);
        last = now;
        px += (mx-px)*.09;
        py += (my-py)*.09;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
    }
    const size = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize();
    size.observe(canvas);
    view.observe(canvas);
    motion.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    window.addEventListener("pointermove",move);
    return () => {
      size.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      window.removeEventListener("pointermove",move);
    };
  }, [light]);
  return <div className="landscape" aria-hidden="true"><canvas ref={ref} /></div>;
}
