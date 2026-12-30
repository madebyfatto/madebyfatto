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
  labs: `
    vec2 cell = floor(uv * size / 5.0);
    vec2 q = cell * 5.0 / size.y;
    vec2 near = q - vec2(pointer.x * ratio, pointer.y);
    float field = 0.42 + 0.26 * sin(q.x * 3.1 + time * 0.32 + 1.6 * sin(q.y * 2.4 - time * 0.21)) + 0.2 * sin(q.y * 4.3 - q.x * 2.0 + time * 0.27);
    field += 0.7 * exp(-dot(near, near) * 16.0);
    float limit = (bayer(cell) + 0.5) / 64.0;
    vec3 dot = mix(vec3(0.98, 0.30, 0.52), vec3(0.62, 0.42, 0.98), smoothstep(0.1, 0.9, uv.x + 0.25 * sin(q.y * 3.0 + time * 0.2)));
    vec2 inside = fract(uv * size / 5.0);
    float square = step(inside.x, 0.8) * step(inside.y, 0.8);
    float open = smoothstep(0.0, 110.0, away);
    vec3 color = mix(vec3(1.0, 0.945, 0.96), dot, step(limit, field * 0.92 * mix(0.35, 1.0, open)) * square * mix(0.10, 0.86, open));`,
  // Home: strokes that point anywhere, until a wave puts them in order.
  home: `
    // On a phone the text takes the whole width, so the strokes come closer to it.
    float reach_out = clamp(size.x * 0.13, 36.0, 170.0);
    float pitch = clamp(size.x / 60.0, 11.0, 15.0);
    vec2 cell = floor(uv * size / pitch);
    vec2 inside = (fract(uv * size / pitch) - 0.5) * pitch;
    float span = clamp(size.x * 0.42, 210.0, 560.0);
    vec2 p = (cell + 0.5) * pitch / span;
    vec2 middle = (box.xy * size) / span;
    float chance = hash(cell);
    float order = 0.5 + 0.5 * sin(length((p - middle) * vec2(0.8, 1.25)) * 6.2 - time * 0.6 + 0.7 * sin(p.x * 1.7 + time * 0.12) + 0.5 * sin(p.y * 2.9 - time * 0.16));
    order = smoothstep(0.12, 0.66, order);
    float flow = 0.9 * sin(p.x * 1.15 + time * 0.10) + 0.8 * sin(p.y * 1.9 - p.x * 0.6 - time * 0.13);
    float angle = mix(chance * 6.283 + sin(time * 0.5 + chance * 40.0) * 0.8, flow, order);
    vec2 direction = vec2(cos(angle), sin(angle));
    float reach = mix(1.2, 6.2, order);
    float along = clamp(dot(inside, direction), -reach, reach);
    float stroke = 1.0 - smoothstep(0.55, 1.35, length(inside - direction * along) - 0.35 * order);
    float tone = clamp(0.5 + 0.42 * sin(p.x * 1.05 - p.y * 0.9 + time * 0.09), 0.0, 1.0);
    vec3 ink = tone < 0.5 ? mix(vec3(1.0, 0.54, 0.30), vec3(1.0, 0.14, 0.36), tone * 2.0) : mix(vec3(1.0, 0.14, 0.36), vec3(0.52, 0.32, 0.96), tone * 2.0 - 1.0);
    ink = mix(vec3(0.62, 0.61, 0.66), ink, smoothstep(0.1, 0.6, order));
    float edge = (1.0 - smoothstep(0.66, 1.0, uv.y)) * smoothstep(40.0, 40.0 + reach_out * 0.4, uv.y * size.y);
    float strength = mix(0.34, 0.95, order) * smoothstep(-6.0, reach_out, away) * edge;
    vec3 color = mix(vec3(0.988), ink, stroke * strength);`,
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
  // Web: a screen seen from very close. Each light is a pixel, and together they show the art direction.
  web: `
    float pitch = 7.0;
    vec2 cell = floor(uv * size / pitch);
    vec2 inside = (fract(uv * size / pitch) - 0.5) * pitch;
    vec2 q = (cell + 0.5) * pitch / size;
    vec3 seen = texture(picture, vec2(q.x * ratio / 4.0 + time * 0.008, q.y)).rgb;
    float light = dot(seen, looks);
    light *= 0.86 + 0.14 * sin(time * 1.3 + hash(cell) * 6.283);
    float sweep = 0.5 + 0.5 * sin(q.x * ratio * 2.2 - q.y * 1.4 - time * 0.45);
    vec3 deep = mix(vec3(0.055, 0.10, 0.60), vec3(0.13, 0.27, 0.98), smoothstep(0.0, 1.0, 0.25 + 0.75 * q.x * (0.4 + 0.6 * q.y)));
    vec3 warm = mix(vec3(1.0, 0.90, 0.80), vec3(1.0, 0.72, 0.55), sweep);
    vec3 cold = mix(vec3(0.70, 0.84, 1.0), vec3(0.80, 0.66, 1.0), sweep);
    vec2 block = floor(vec2(q.x * ratio + time * 0.032, q.y) * 4.0);
    float pick = hash(mod(block, 16.0));
    vec3 many = pick < 0.3 ? vec3(1.0, 0.83, 0.23) : pick < 0.55 ? vec3(1.0, 0.36, 0.55) : pick < 0.8 ? vec3(0.25, 0.90, 0.62) : vec3(1.0);
    vec3 lamp = warm * looks.r + cold * looks.g + many * looks.b;
    float lens = 1.0 - smoothstep(1.7, 2.7, length(inside));
    float open = mix(0.16, 1.0, smoothstep(0.0, 150.0, away));
    vec3 color = deep + lens * vec3(0.07, 0.10, 0.16);
    color = mix(color, lamp, lens * light * open * (0.62 + 0.38 * sweep));`,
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
uniform vec3 looks;
uniform sampler2D picture;
out vec4 result;
float hash(vec2 cell) { return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); }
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
  // How far this point is from the text, in pixels.
  float away = length(max(abs(uv - box.xy) - box.zw, 0.0) * size);
  ${material}
  result = vec4(color, 1.0);
}`

/** What the screen of Fatto Web shows, one art direction in each color channel. The two sides meet. */
function drawLooks() {
  const canvas = document.createElement("canvas")
  canvas.width = 2048
  canvas.height = 512
  const context = canvas.getContext("2d")!
  context.fillStyle = "#000"
  context.fillRect(0, 0, 2048, 512)
  context.globalCompositeOperation = "lighter"

  // Editorial: letters as tall as the page.
  context.fillStyle = "#f00"
  context.textBaseline = "alphabetic"
  context.font = '400 560px "Instrument Serif", Georgia, serif'
  const words = "Fatto & Aa g"
  context.save()
  context.scale(1990 / context.measureText(words).width, 1)
  context.fillText(words, 0, 430)
  context.restore()

  // Night: orbits and stars.
  context.strokeStyle = "#0f0"
  for (const [x, y, radius] of [[620, 640, 420], [1560, -90, 360]]) {
    for (let ring = 0; ring < 4; ring++) {
      context.globalAlpha = 1 - ring * 0.2
      context.lineWidth = ring === 0 ? 26 : 9
      context.beginPath()
      context.arc(x, y, radius + ring * 62, 0, Math.PI * 2)
      context.stroke()
    }
  }
  context.fillStyle = "#0f0"
  for (let star = 0; star < 150; star++) {
    context.globalAlpha = 0.35 + 0.65 * ((star * 0.37) % 1)
    context.fillRect((star * 733) % 2040, (star * 389) % 505, 7, 7)
  }

  // Color: shapes cut from a square.
  context.fillStyle = "#00f"
  context.globalAlpha = 1
  for (let column = 0; column < 16; column++) {
    for (let row = 0; row < 4; row++) {
      const x = column * 128
      const y = row * 128
      const kind = (column * 5 + row * 3 + ((column * row) % 3)) % 6
      context.globalAlpha = kind % 2 ? 1 : 0.6
      context.beginPath()
      if (kind === 0) context.arc(x + 64, y + 64, 44, 0, Math.PI * 2)
      else if (kind === 1) context.arc(x, y, 128, 0, Math.PI / 2), context.lineTo(x, y)
      else if (kind === 2) context.arc(x + 128, y + 128, 128, Math.PI, Math.PI * 1.5), context.lineTo(x + 128, y + 128)
      else if (kind === 3) context.moveTo(x, y), context.lineTo(x + 128, y + 128), context.lineTo(x, y + 128)
      else if (kind === 4) context.rect(x, y, 128, 128)
      context.fill()
    }
  }
  return canvas
}

type Props = { name: keyof typeof materials; look?: number }

export default function LiveTexture({ name, look = 0 }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const chosen = useRef(look)
  const redraw = useRef(() => {})
  chosen.current = look

  useEffect(() => redraw.current(), [look])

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
    const places = { size: uniform("size"), pointer: uniform("pointer"), time: uniform("time"), density: uniform("density"), beside: uniform("beside"), start: uniform("start"), box: uniform("box"), looks: uniform("looks") }
    const showing: number[] = [0, 1, 2].map((item) => (item === chosen.current ? 1 : 0))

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
      showing.forEach((amount, item) => {
        showing[item] = amount + ((item === chosen.current ? 1 : 0) - amount) * (still ? 1 : 0.07)
      })
      gl.uniform3f(places.looks, showing[0], showing[1], showing[2])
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
    if (name === "web") {
      const paint = () => {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawLooks())
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        draw(performance.now())
      }
      paint()
      // The letters are drawn again once their font arrives.
      document.fonts.load('400 100px "Instrument Serif"').then(paint)
    }
    if (still) redraw.current = () => draw(0)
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
