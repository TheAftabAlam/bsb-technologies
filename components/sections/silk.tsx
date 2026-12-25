"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }";

/** Folds of blue light: a stretched noise field, bent by slower noise, lit along its ridges. */
const FRAG = `precision highp float;
uniform vec2 res; uniform float t;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 uv=gl_FragCoord.xy/res; vec2 p=(gl_FragCoord.xy-.5*res)/res.y;
  vec2 q=p*1.5; float s=t*.07;
  float a=noise(q*1.1+vec2(s,-s*.6))*2.-1.;
  float b=noise(q*1.3+vec2(4.2-s*.8,s)+a*.9)*2.-1.;
  vec2 w=q+vec2(a,b)*.62;
  float bend=w.y+.34*sin(w.x*2.1+a*1.9+s*2.);
  float folds=noise(vec2(w.x*.55+s,bend*7.5));
  float fine=noise(vec2(w.x*.9-s,bend*42.));
  float light=smoothstep(.36,.74,folds)*(.34+.66*smoothstep(.2,.7,fine))+.3*smoothstep(.55,.9,fine)*smoothstep(.2,.5,folds);
  float fall=smoothstep(1.02,.52,uv.y)*smoothstep(0.,.26,uv.y);
  float sides=1.-smoothstep(.38,1.02,abs(p.x)/(.5*max(res.x/res.y,1.)));
  float v=light*fall*sides;
  vec3 c=mix(vec3(.0,.13,.25),vec3(.05,.37,.58),smoothstep(.2,.95,v))*v;
  gl_FragColor=vec4(vec3(.0235)*(1.-v)+c,1.);
}`;

/** Original animated hero background. Without WebGL the CSS glow behind it is shown instead. */
export function Silk({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "t");
    const size = gl.getUniformLocation(program, "res");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let shown = false;
    const draw = (now: number) => {
      gl.uniform1f(time, 40 + (still.matches ? 0 : now / 1000));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      // The movement is slow, so 30 frames a second is plenty and saves battery.
      if (now - last > 32) { last = now; draw(now); }
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      cancelAnimationFrame(frame);
      if (shown && !still.matches) frame = requestAnimationFrame(loop);
    };
    // The picture is soft, so drawing it at 60% size looks the same.
    const resizer = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.6));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.6));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      draw(performance.now());
    });
    const watcher = new IntersectionObserver(([entry]) => { shown = entry.isIntersecting; play(); });
    resizer.observe(canvas);
    watcher.observe(canvas);
    still.addEventListener("change", play);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      still.removeEventListener("change", play);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
