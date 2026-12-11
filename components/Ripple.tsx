"use client";
import { useEffect, useRef } from "react";

/**
 * Water-ripple overlay for a cover image (WebGL1, no dependencies).
 * The canvas samples the sibling <img> it sits next to, so at rest it is invisible
 * and the real image stays the LCP. It only renders while ripples are alive,
 * fades out when the surface is still, and never mounts its loop under reduced motion.
 */
const MAX = 12;
const LIFE = 3.2; // seconds a drop keeps moving

const VERT = `attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FRAG = `precision mediump float;
uniform sampler2D u_img;uniform vec2 u_res;uniform vec2 u_size;uniform vec2 u_pos;uniform vec4 u_d[${MAX}];
varying vec2 v;
void main(){
  vec2 p=v*u_res;vec2 disp=vec2(0.);float light=0.;
  for(int i=0;i<${MAX};i++){
    vec4 d=u_d[i];
    if(d.w<=0.)continue;
    vec2 dir=p-d.xy;float dist=length(dir);
    float r=d.z*u_res.x*.22;
    float band=dist-r;
    float env=exp(-band*band/(2.*4900.))*exp(-d.z*.85)*d.w;
    float w=sin(band*.075)*env;
    disp+=dir/(dist+1.)*w*u_res.x*.011;
    light+=cos(band*.075)*env;
  }
  float s=max(u_res.x/u_size.x,u_res.y/u_size.y);
  vec2 drawn=u_size*s;vec2 off=(u_res-drawn)*u_pos;
  vec4 c=texture2D(u_img,clamp((p+disp-off)/drawn,0.,1.));
  c.rgb+=light*.07;
  gl_FragColor=vec4(c.rgb,1.);
}`;

export default function Ripple({ pos = [0.5, 0.5], className = "ripple", auto }: { pos?: [number, number]; className?: string; auto?: [number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = cv.parentElement;
    const img = host?.querySelector("img");
    if (!host || !img) return;
    const gl = cv.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("u_res"), uSize = U("u_size"), uPos = U("u_pos"), uD = U("u_d");
    gl.uniform2f(uPos, pos[0], pos[1]);

    const tex = gl.createTexture();
    let ready = false;
    const load = () => {
      if (!img.naturalWidth) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      } catch {
        return;
      }
      gl.uniform2f(uSize, img.naturalWidth, img.naturalHeight);
      ready = true;
    };
    if (img.complete) load();
    else img.addEventListener("load", load, { once: true });

    let cssW = 1, cssH = 1;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cssW = cv.clientWidth || 1;
      cssH = cv.clientHeight || 1;
      cv.width = Math.round(cssW * dpr);
      cv.height = Math.round(cssH * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uRes, cssW, cssH);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    // drops: x, y (css px), born (ms), strength
    const drops: { x: number; y: number; t: number; s: number }[] = [];
    const data = new Float32Array(MAX * 4);
    let raf = 0;
    let visible = true;
    const frame = (now: number) => {
      raf = 0;
      if (!ready) return;
      let alive = 0;
      data.fill(0);
      drops.forEach((d, i) => {
        const age = (now - d.t) / 1000;
        if (age < LIFE) {
          alive++;
          data.set([d.x, d.y, age, d.s * Math.min(1, (LIFE - age) / 0.8)], i * 4);
        }
      });
      gl.uniform4fv(uD, data);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      cv.style.opacity = alive ? "1" : "0";
      if (alive && visible) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };
    const add = (x: number, y: number, s: number) => {
      if (drops.length >= MAX) drops.shift();
      drops.push({ x, y, t: performance.now(), s });
      kick();
    };
    // canvas may be scaled by scroll effects: map client coords back to its own css box
    const local = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * cssW, ((e.clientY - r.top) / r.height) * cssH] as const;
    };
    let lx = -1e4, ly = -1e4, lt = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const [x, y] = local(e);
      const now = performance.now();
      if (Math.hypot(x - lx, y - ly) > 70 || now - lt > 260) {
        lx = x; ly = y; lt = now;
        add(x, y, 0.7);
      }
    };
    const down = (e: PointerEvent) => {
      const [x, y] = local(e);
      add(x, y, 1);
    };
    const zone = host.closest("[data-ripple-zone]") ?? host;
    zone.addEventListener("pointermove", move as EventListener, { passive: true });
    zone.addEventListener("pointerdown", down as EventListener, { passive: true });
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) kick();
    });
    io.observe(cv);
    const first = auto ? window.setTimeout(() => add(cssW * auto[0], cssH * auto[1], 1), 1700) : 0;

    return () => {
      window.clearTimeout(first);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      zone.removeEventListener("pointermove", move as EventListener);
      zone.removeEventListener("pointerdown", down as EventListener);
      img.removeEventListener("load", load);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // pos/auto are static per instance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
