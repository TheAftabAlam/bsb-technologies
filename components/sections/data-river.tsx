"use client";

import { useEffect, useRef } from "react";

/**
 * The hero background: a mesh of connected data points flowing along the S-shaped channel of the
 * BSB mark, laid out in depth. Plain WebGL, about 9,000 points, paused when it is off screen.
 */
const PATH = `
const float A=3.14159265;
// Distance along the channel -> position on the plane, plus the sideways direction.
vec4 channel(float s){
  if(s<9.2) return vec4(8.-s,2.,0.,1.);
  s-=9.2; if(s<A) return vec4(-1.2-sin(s),1.+cos(s),-sin(s),cos(s));
  s-=A;   if(s<2.4) return vec4(-1.2+s,0.,0.,-1.);
  s-=2.4; if(s<A) return vec4(1.2+sin(s),-1.+cos(s),-sin(s),-cos(s));
  s-=A;   return vec4(1.2-s,-2.,0.,1.);
}
const float LEN=27.0831853;
uniform float t; uniform vec2 res; uniform vec2 look; uniform float px;
varying float glow; varying float fade;
vec4 place(float s,float w){
  vec4 c=channel(clamp(s,0.,LEN-.001));
  vec2 p=c.xy+c.zw*w;
  float h=.16*sin(s*1.1-t*.7+w*3.)+.10*sin(s*2.7+t*.5-w*6.)+.07*sin(p.x*2.+p.y*1.7+t*.4);
  // Camera above and in front of the plane, looking down at it.
  vec3 v=vec3(p.x*1.25-look.x*.9,h-3.5-look.y*.5,-p.y*2.-7.);
  const float tilt=.43; float cp=cos(tilt),sp=sin(tilt);
  float depth=-v.y*sp-v.z*cp; float up=v.y*cp-v.z*sp;
  float aspect=max(res.x/res.y,.8);
  fade=smoothstep(14.,5.,depth)*smoothstep(8.8,4.,abs(p.x));
  return vec4(v.x*1.9/aspect,up*1.9+depth*.12,0.,depth);
}`;
const VERT = `attribute vec3 a; ${PATH}
void main(){
  float s=a.x; float speed=a.z;
  if(speed>0.) s=mod(a.x+t*speed,LEN);
  gl_Position=place(s,a.y);
  float pulse=pow(.5+.5*sin(s*.9-t*1.6),6.);
  glow=speed>0.?1.:.16+.7*pulse;
  gl_PointSize=(speed>0.?17.:6.4)*px/gl_Position.w;
}`;
const FRAG = `precision mediump float; varying float glow; varying float fade; uniform float dots; 
void main(){
  float a=1.;
  if(dots>0.){ float d=length(gl_PointCoord-.5); a=smoothstep(.5,.05,d); }
  vec3 c=mix(vec3(.05,.27,1.),vec3(.36,.88,1.),glow);
  float k=(dots>0.?1.15:.36)*a*fade*(.4+glow);
  gl_FragColor=vec4(c*k,k*.6);
}`;

export function DataRiver({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current;
    const gl = node?.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!node || !gl) return;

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

    const small = window.innerWidth < 768;
    const along = small ? 190 : 330;
    const across = small ? 14 : 22;
    const points: number[] = [];
    const lines: number[] = [];
    for (let i = 0; i < along; i++)
      for (let j = 0; j < across; j++) {
        points.push((i / (along - 1)) * 27.08, (j / (across - 1) - 0.5) * 0.86, 0);
        const at = i * across + j;
        if (i < along - 1) lines.push(at, at + across);
        if (j < across - 1 && i % 3 === 0) lines.push(at, at + 1);
        if (i < along - 1 && j < across - 1 && (i * 7 + j * 13) % 11 === 0) lines.push(at, at + across + 1);
      }
    const mesh = points.length / 3;
    for (let i = 0; i < (small ? 90 : 220); i++) points.push(Math.random() * 27, (Math.random() - 0.5) * 0.84, 0.35 + Math.random() * 0.9);
    const moving = points.length / 3 - mesh;

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(lines), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(gl.getAttribLocation(program, "a"));
    gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 3, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = { t: uniform("t"), res: uniform("res"), look: uniform("look"), px: uniform("px"), dots: uniform("dots") };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const look = { x: 0, y: 0, toX: 0, toY: 0 };
    let frame = 0;
    let visible = true;

    const draw = (now: number) => {
      look.x += (look.toX - look.x) * 0.04;
      look.y += (look.toY - look.y) * 0.04;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.t, still.matches ? 12 : now / 1000 + 12);
      gl.uniform2f(u.look, look.x, look.y);
      gl.uniform1f(u.dots, 0);
      gl.drawElements(gl.LINES, lines.length, gl.UNSIGNED_SHORT, 0);
      gl.uniform1f(u.dots, 1);
      gl.drawArrays(gl.POINTS, 0, mesh + moving);
      frame = visible && !still.matches ? requestAnimationFrame(draw) : 0;
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.6);
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      gl.viewport(0, 0, node.width, node.height);
      gl.uniform2f(u.res, node.width, node.height);
      gl.uniform1f(u.px, node.height / 420);
      start();
    };
    const onMove = (event: PointerEvent) => {
      look.toX = event.clientX / window.innerWidth - 0.5;
      look.toY = 0.5 - event.clientY / window.innerHeight;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(node);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });
    views.observe(node);
    window.addEventListener("pointermove", onMove, { passive: true });
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", onMove);
      still.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className={className} />;
}
