import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

/** Materials drawn live by the graphics card. `quiet` is 0 on the text and 1 away from it. */
const materials = {
  web: `
    vec2 p = vec2(uv.x * ratio, uv.y) * scale;
    vec2 pull = (uv - pointer) * vec2(ratio, 1.0);
    p += pull * 0.35 * exp(-dot(pull, pull) * 7.0);
    float wave = sin(p.x * 1.5 + p.y * 1.1 + time * 0.22 + 1.4 * sin(p.y * 1.5 - time * 0.17 + p.x * 0.7));
    float fold = sin(wave * 2.5 + p.x * 1.7 - p.y * 1.5 + time * 0.12);
    vec3 color = mix(vec3(0.03, 0.10, 0.62), vec3(0.10, 0.36, 1.0), smoothstep(-1.0, 1.0, fold));
    color += vec3(0.35, 0.62, 1.0) * pow(1.0 - abs(fold - 0.25) / 1.25, 9.0) * 0.75;
    color += vec3(0.75, 0.45, 1.0) * pow(max(0.0, wave), 7.0) * 0.22;
    color = mix(vec3(0.05, 0.16, 0.74), color, 0.12 + 0.88 * quiet);`,
  motion: `
    vec2 p = vec2(uv.x * ratio, uv.y);
    float field = 0.5 + 0.28 * sin(p.x * 1.3 + time * 0.16 + sin(p.y * 2.1 - time * 0.11)) + 0.22 * sin(p.y * 2.6 - p.x * 0.9 - time * 0.2);
    vec3 color = mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.30, 0.20), smoothstep(0.1, 0.65, field));
    color = mix(color, vec3(0.93, 0.13, 0.45), smoothstep(0.5, 1.0, field));
    vec2 near = (uv - pointer) * vec2(ratio, 1.0);
    float y = p.y + 0.13 * sin(p.x * 2.3 - time * 0.35) + 0.07 * sin(p.x * 4.9 + time * 0.22 + p.y * 3.0) + 0.06 * exp(-dot(near, near) * 12.0);
    float rows = y * size.y / 11.0;
    float row = floor(rows);
    float line = 1.0 - smoothstep(0.0, 1.4 * fwidth(rows), abs(fract(rows) - 0.5) - 0.02);
    float run = fract(p.x * 0.45 - time * (0.07 + 0.05 * fract(sin(row * 12.99) * 43758.5)) + fract(sin(row * 78.2) * 43758.5));
    color = mix(color, vec3(1.0, 0.93, 0.80), line * (0.3 + 0.7 * pow(run, 3.0)));
    color = mix(vec3(1.0, 0.90, 0.79), color, quiet);`,
  labs: `
    vec2 cell = floor(uv * size / 5.0);
    vec2 q = cell * 5.0 / size.y;
    vec2 near = q - vec2(pointer.x * ratio, pointer.y);
    float field = 0.42 + 0.26 * sin(q.x * 3.1 + time * 0.32 + 1.6 * sin(q.y * 2.4 - time * 0.21)) + 0.2 * sin(q.y * 4.3 - q.x * 2.0 + time * 0.27);
    field = (field + 0.7 * exp(-dot(near, near) * 16.0)) * quiet;
    float limit = (bayer(cell) + 0.5) / 64.0;
    vec3 dot = mix(vec3(0.98, 0.30, 0.52), vec3(0.62, 0.42, 0.98), smoothstep(0.1, 0.9, uv.x + 0.25 * sin(q.y * 3.0 + time * 0.2)));
    vec2 inside = fract(uv * size / 5.0);
    float square = step(inside.x, 0.8) * step(inside.y, 0.8);
    vec3 color = mix(vec3(1.0, 0.945, 0.96), dot, step(limit, field * 0.92) * square * 0.86);`,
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
out vec4 result;
float bayer(vec2 cell) {
  ivec2 c = ivec2(mod(cell, 8.0));
  int value = 0;
  for (int bit = 0; bit < 3; bit++) {
    int x = (c.x >> bit) & 1;
    int y = (c.y >> bit) & 1;
    value |= ((x ^ y) << (5 - 2 * bit)) | (y << (4 - 2 * bit));
  }
  return float(value);
}
void main() {
  vec2 uv = gl_FragCoord.xy / density / size;
  uv.y = 1.0 - uv.y;
  float ratio = size.x / size.y;
  float scale = size.y / 520.0;
  float quiet = mix(smoothstep(start, start + 0.24, uv.y), smoothstep(start, start + 0.16, uv.x), beside);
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
    const places = { size: uniform("size"), pointer: uniform("pointer"), time: uniform("time"), density: uniform("density"), beside: uniform("beside"), start: uniform("start") }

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
      density = Math.min(name === "web" ? 1 : 2, window.devicePixelRatio)
      element.width = Math.round(element.clientWidth * density)
      element.height = Math.round(element.clientHeight * density)
      gl.viewport(0, 0, element.width, element.height)
      gl.uniform2f(places.size, element.clientWidth, element.clientHeight)
      gl.uniform1f(places.density, density)
      // The material starts where the text ends: to its right on wide screens, below it on the others.
      const beside = area.matches(".page-hero") && window.innerWidth > 1020
      const bounds = area.getBoundingClientRect()
      const text = area.querySelector(".hero-copy, .division-copy")!.getBoundingClientRect()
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
