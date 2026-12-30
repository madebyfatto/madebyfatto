import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

/** Materials drawn live by the graphics card. `quiet` is 0 on the text and 1 away from it. */
const materials = {
  motion: `
    vec2 p = vec2(uv.x * ratio, uv.y);
    float field = 0.5 + 0.28 * sin(p.x * 1.3 + time * 0.16 + sin(p.y * 2.1 - time * 0.11)) + 0.22 * sin(p.y * 2.6 - p.x * 0.9 - time * 0.2);
    vec3 color = mix(vec3(1.0, 0.66, 0.30), vec3(1.0, 0.33, 0.20), smoothstep(0.1, 0.65, field));
    color = mix(color, vec3(0.93, 0.13, 0.45), smoothstep(0.5, 1.0, field));
    vec2 near = (uv - pointer) * vec2(ratio, 1.0);
    float y = p.y + 0.13 * sin(p.x * 2.3 - time * 0.35) + 0.07 * sin(p.x * 4.9 + time * 0.22 + p.y * 3.0) + 0.06 * exp(-dot(near, near) * 12.0);
    float rows = y * size.y / 11.0;
    float row = floor(rows);
    float line = 1.0 - smoothstep(0.0, 1.4 * fwidth(rows), abs(fract(rows) - 0.5) - 0.02);
    float run = fract(p.x * 0.45 - time * (0.07 + 0.05 * fract(sin(row * 12.99) * 43758.5)) + fract(sin(row * 78.2) * 43758.5));
    color = mix(color, vec3(1.0, 0.93, 0.80), line * (0.3 + 0.7 * pow(run, 3.0)));
    vec3 calm = mix(vec3(1.0, 0.80, 0.55), vec3(1.0, 0.64, 0.34), smoothstep(0.2, 0.8, field));
    calm = mix(calm, vec3(1.0, 0.95, 0.86), line * (0.3 + 0.6 * pow(run, 3.0)));
    color = mix(calm, color, quiet);`,
  // Apps: a wall of app icons, where some light up in the colors of the products.
  apps: `
    float pitch = clamp(size.x / 8.0, 58.0, 88.0);
    float unit = pitch / 88.0;
    vec2 at = uv * size + vec2(time * 5.0, time * 2.2);
    vec2 cell = floor(at / pitch);
    at.y += mod(cell.x, 2.0) * pitch * 0.5;
    cell = floor(at / pitch);
    vec2 inside = (fract(at / pitch) - 0.5) * pitch;
    float chance = hash(cell);
    vec2 d = abs(inside) - vec2(19.0 * unit);
    float shape = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 17.0 * unit;
    float fill = 1.0 - smoothstep(-0.7, 0.7, shape);
    float line = 1.0 - smoothstep(0.3, 1.3, abs(shape + 0.7));
    float lit = smoothstep(0.28, 0.72, sin(time * (0.22 + 0.2 * chance) + chance * 70.0));
    float pick = hash(cell + 31.0);
    float slope = clamp((inside.x - inside.y) / 72.0 / unit + 0.5, 0.0, 1.0);
    vec3 tint = pick < 0.34 ? mix(vec3(1.0, 0.05, 0.19), vec3(1.0, 0.42, 0.58), slope)
      : pick < 0.56 ? vec3(0.03, 0.24, 0.17)
      : pick < 0.74 ? vec3(0.80, 0.97, 0.29)
      : mix(vec3(1.0, 0.69, 0.32), mix(vec3(1.0, 0.25, 0.44), vec3(0.72, 0.44, 1.0), smoothstep(0.5, 1.0, slope)), smoothstep(0.0, 0.55, slope));
    float top = smoothstep(46.0, clamp(size.x * 0.1, 70.0, 130.0), uv.y * size.y);
    float open = smoothstep(0.0, clamp(size.x * 0.14, 44.0, 190.0), away) * (1.0 - smoothstep(0.58, 1.0, uv.y)) * top;
    vec3 color = mix(vec3(0.988), vec3(0.945, 0.943, 0.955), fill * mix(0.35, 1.0, open) * top * (1.0 - smoothstep(0.7, 1.0, uv.y)));
    color = mix(color, vec3(0.88, 0.875, 0.90), line * open * (1.0 - lit));
    color = mix(color, tint, fill * lit * open);`,
}

const vertex = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`

const fragment = (material: string) => `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float density;
uniform float beside;
uniform float start;
uniform vec4 box;
out vec4 result;
float hash(vec2 cell) { return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 uv = gl_FragCoord.xy / density / size;
  uv.y = 1.0 - uv.y;
  float ratio = size.x / size.y;
  float scale = size.y / 520.0;
  float quiet = mix(smoothstep(start, start + 0.24, uv.y), smoothstep(start, start + 0.16, uv.x), beside);
  // How far this point is from the text, in pixels.
  float away = length(max(abs(uv - box.xy) - box.zw, 0.0) * size);
  ${material}
  result = vec4(color, 1.0);
}`

export default function LiveTexture({ name }: { name: keyof typeof materials }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const gl = element.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" })
    // Without a graphics card, the plain color of the area stays.
    if (!gl) return void (element.hidden = true)

    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment(materials[name])]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return void (element.hidden = true)
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(gl.getAttribLocation(program, "corner"))
    gl.vertexAttribPointer(gl.getAttribLocation(program, "corner"), 2, gl.FLOAT, false, 0, 0)
    const uniform = (key: string) => gl.getUniformLocation(program, key)
    const places = { size: uniform("size"), pointer: uniform("pointer"), time: uniform("time"), density: uniform("density"), beside: uniform("beside"), start: uniform("start"), box: uniform("box") }

    const still = reducedMotion()
    // Where the light rests while there is no cursor.
    const rest = { x: 0.95, y: 0.9 }
    let target = rest
    let light = { ...rest }
    let density = 1
    let frame = 0
    let last = 0

    const draw = (now: number) => {
      light = { x: light.x + (target.x - light.x) * 0.08, y: light.y + (target.y - light.y) * 0.08 }
      gl.uniform2f(places.pointer, light.x, light.y)
      gl.uniform1f(places.time, still ? 12 : 12 + now / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < 30) return
      last = now
      draw(now)
    }
    const resize = new ResizeObserver(() => {
      density = Math.min(2, window.devicePixelRatio)
      element.width = Math.round(element.clientWidth * density)
      element.height = Math.round(element.clientHeight * density)
      gl.viewport(0, 0, element.width, element.height)
      gl.uniform2f(places.size, element.clientWidth, element.clientHeight)
      gl.uniform1f(places.density, density)
      // The material starts where the text ends: to its right on wide screens, below it on the others.
      const beside = area.matches(".page-hero") && window.innerWidth > 1020
      const bounds = area.getBoundingClientRect()
      const parts = Array.from(area.querySelectorAll(".hero-copy, .division-copy, .front-copy, .eyebrow, h1, .lead"), (part) => part.getBoundingClientRect())
      const text = {
        left: Math.min(...parts.map((part) => part.left)),
        right: Math.max(...parts.map((part) => part.right)),
        top: Math.min(...parts.map((part) => part.top)),
        bottom: Math.max(...parts.map((part) => part.bottom)),
      }
      gl.uniform4f(places.box, ((text.left + text.right) / 2 - bounds.left) / bounds.width, ((text.top + text.bottom) / 2 - bounds.top) / bounds.height, (text.right - text.left) / 2 / bounds.width, (text.bottom - text.top) / 2 / bounds.height)
      gl.uniform1f(places.beside, beside ? 1 : 0)
      gl.uniform1f(places.start, beside ? (text.right - bounds.left) / bounds.width - 0.03 : (text.bottom - bounds.top) / bounds.height)
      draw(performance.now())
    })
    resize.observe(element)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)

    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      target = { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height }
    }
    const leave = () => {
      target = rest
    }
    area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
    }
  }, [name])

  return <canvas className="live-texture" ref={canvas} aria-hidden="true" />
}
