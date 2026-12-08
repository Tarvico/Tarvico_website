// ─────────────────────────────────────────────────────────────────────────────
// Keystone engine: the TARVICO signature renderer (production).
//
// The Tarvico mark (an open Λ chevron holding a gold triangle) is rebuilt as a
// signed-distance field and rendered in one fragment shader. Three scenes share
// the same geometry so the object becomes a visual language, not a decoration:
//
//   object   – the sculpted mark; scroll dollies the camera into the aperture
//   aperture – an architectural close-up held at the aperture, pointer-driven
//   horizon  – Meridian: the mark drawn in light above a horizon, the gold core
//              rising as a shaft of light (editorial pages)
//
// Two materials share the geometry: the dark stage (bone and gold in a void)
// and the ivory stage (graphite and gold under architectural light), switched
// by uTheme without recreating the context.
//
// Dependency-free WebGL2, written as a plain ES module.
//
// Provenance: original Tarvico implementation. Lifecycle patterns studied in
// three.js (MIT; src/renderers/WebGLRenderer.js: context loss/restore,
// disposal); logo-driven metal concept studied in react-bits MetallicPaint
// (MIT + Commons Clause: technique only, no code used). Triangle distance
// function after Inigo Quilez (MIT, iquilezles.org/articles/distfunctions2d).
// ─────────────────────────────────────────────────────────────────────────────

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

const FRAG = `#version 300 es
precision highp float;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform float uScroll;
uniform float uIntro;
uniform float uTheme;   // 0 dark stage, 1 paper
uniform int   uSteps;
uniform int   uScene;   // 0 object, 1 aperture, 2 horizon
uniform vec3  uFrame;   // screen offset x,y and zoom
out vec4 fragColor;

const vec3 GOLD = vec3(1.0, 0.63, 0.22);
const vec3 BONE = vec3(0.80, 0.77, 0.72);
// Ivory stage: chosen so that after the tone curve and gamma below it lands on
// the light theme's --stage (#f1ebdf), so the canvas meets the page without a seam.
const vec3 PAPER = vec3(1.566, 1.173, 0.776);
const vec3 GRAPHITE = vec3(0.105, 0.098, 0.092);
vec3 aces(vec3 c){ return c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); }

mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }

float sdTri(vec2 p, vec2 p0, vec2 p1, vec2 p2){
  vec2 e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2;
  vec2 v0 = p - p0, v1 = p - p1, v2 = p - p2;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0., 1.);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0., 1.);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0., 1.);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
                   vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
                   vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
  return -sqrt(d.x) * sign(d.y);
}
float extrude(float z, float d2, float h){ vec2 w = vec2(d2, abs(z) - h); return min(max(w.x, w.y), 0.) + length(max(w, 0.)); }

// Geometry measured from the Tarvico mark (512px master, apex at 256,95).
float chevron2D(vec2 p){
  float outer = sdTri(p, vec2(0., .97), vec2(-1.207, -.967), vec2(1.207, -.967));
  float inner = sdTri(p, vec2(0., .262), vec2(-.57, -1.32), vec2(.57, -1.32));
  return max(outer, -inner);
}
float core2D(vec2 p){ return sdTri(p, vec2(0., -.36), vec2(-.37, -.967), vec2(.37, -.967)); }

float gGlow = 1e3;
vec2 map(vec3 p){
  float drift = uScene == 1 ? .25 : 1.;
  float ay = -.38 + uMouse.x * .22 + sin(uTime * .17) * .07 * drift + uScroll * 1.05;
  float ax = .05 - uMouse.y * .10 + sin(uTime * .13) * .025;
  p.y += .06 + sin(uTime * .5) * .015 * (1. - uScroll) * drift;
  p.xz *= rot(ay); p.yz *= rot(ax);
  float r = .035;
  float dc = extrude(p.z, chevron2D(p.xy) + r, .2 - r) - r;
  vec3 g = p; g.y += (1. - uIntro) * .9; g.z -= .02;
  float dg = extrude(g.z, core2D(g.xy) + .02, .13 - .02) - .02;
  gGlow = min(gGlow, dg);
  return dc < dg ? vec2(dc, 1.) : vec2(dg, 2.);
}
vec3 calcNormal(vec3 p){
  vec2 e = vec2(.0015, 0.);
  return normalize(vec3(map(p + e.xyy).x - map(p - e.xyy).x, map(p + e.yxy).x - map(p - e.yxy).x, map(p + e.yyx).x - map(p - e.yyx).x));
}
float ao(vec3 p, vec3 n){
  float o = 0., s = 1.;
  for (int i = 1; i <= 4; i++) { float h = .05 * float(i); o += (h - map(p + n * h).x) * s; s *= .6; }
  return clamp(1. - 2.2 * o, 0., 1.);
}
vec3 env(vec3 d){
  float key  = smoothstep(.70, .97, dot(d, normalize(vec3(-.55, .6, .58))));
  float rim  = smoothstep(.82, .99, dot(d, normalize(vec3(.85, .25, -.2))));
  float fill = smoothstep(.6, 1., dot(d, normalize(vec3(.3, -.2, 1.)))) * .25;
  float strip = smoothstep(.035, 0., abs(d.y - .12)) * smoothstep(-.4, .7, d.z);
  float sky = smoothstep(-.2, 1., d.y) * .06;
  return vec3(1., .97, .92) * (key * 2.4 + fill + sky) + vec3(1., .78, .45) * rim * 1.6 + vec3(1.) * strip * .9;
}
float lattice(vec2 uv, float k){
  vec2 a = uv * k;
  float l1 = abs(fract(a.y) - .5), l2 = abs(fract(dot(a, vec2(.866, .5))) - .5), l3 = abs(fract(dot(a, vec2(-.866, .5))) - .5);
  return smoothstep(.02, 0., min(l1, min(l2, l3)));
}

vec3 stage(vec2 uv, float s, out vec3 bgOut){
  float halo = exp(-3.2 * length(uv - vec2(0., -.02)));
  float lat = lattice(uv + vec2(0., uTime * .004), 5.5) * (1. - smoothstep(.2, 1.05, length(uv)));
  float hz = smoothstep(.0025, 0., abs(uv.y + .47 + s * .2)) * smoothstep(.95, .1, abs(uv.x)) * uIntro;
  // dark stage: a near-black void with a warm halo, a faint lattice and a gold horizon
  vec3 d = vec3(.0032, .0031, .0036) + vec3(.030, .019, .007) * halo * uIntro;
  d = mix(d, vec3(.020, .016, .010), lat * .55 * uIntro);
  d += vec3(.42, .24, .06) * hz * .6;
  // ivory stage: a pool of architectural light, a drafting lattice, a gold-ink horizon
  vec3 l = PAPER * (.955 + .075 * halo * uIntro);
  l = mix(l, PAPER * .8, lat * .3 * uIntro);
  l = mix(l, vec3(.30, .19, .05), hz * .55);
  vec3 bg = mix(d, l, uTheme);
  bgOut = bg;
  return bg;
}

// Meridian: the mark drawn in light above a horizon; the core rises as light.
vec3 horizon(vec2 suv){
  vec2 p = suv - uFrame.xy;
  float d = p.y + .18;
  vec3 c = mix(vec3(.0035, .0032, .003), vec3(.012, .008, .004), smoothstep(.7, -.25, d));
  float bands = noise(vec2(p.x * 1.4 + uTime * .02, d * 9. - uTime * .05)) * smoothstep(.6, 0., d) * step(0., d);
  c += vec3(.035, .022, .008) * bands * .5;
  vec2 m = (p - vec2(0., .26)) / (.42 * uFrame.z);
  float ch = chevron2D(m);
  float edge = smoothstep(.012, 0., abs(ch)) * smoothstep(-1.1, .2, m.y);
  c += vec3(.55, .42, .26) * edge * .35 * uIntro;
  float rise = mix(-.6, 0., uIntro) + uScroll * .25;
  float core = core2D(m - vec2(0., rise));
  float shaft = smoothstep(.10, 0., core) * (.75 + .25 * sin(uTime * .6));
  c += GOLD * shaft * .10 + GOLD * smoothstep(.004, -.004, core) * .42 + GOLD * smoothstep(.006, 0., abs(core)) * .5;
  float line = smoothstep(.0028, 0., abs(d)) + smoothstep(.06, 0., abs(d)) * .22;
  c += vec3(.95, .62, .22) * line * smoothstep(1.3, 0., abs(p.x)) * .9;
  c += vec3(.45, .26, .08) * smoothstep(0., -.35, d) * smoothstep(.3, 0., abs(p.x)) * .1 * (1. + noise(vec2(p.x * 30., d * 80. + uTime)) * .8);
  // ivory: the same drawing in ink and metallic gold on the lit stage
  vec3 L = PAPER * mix(1., .92, smoothstep(.7, -.25, d) * step(0., d) + step(d, 0.) * .5);
  L = mix(L, vec3(.05, .045, .04), edge * .6 * uIntro);
  L = mix(L, PAPER * vec3(1., .9, .72), shaft * .22);
  L = mix(L, GOLD * .48, smoothstep(.004, -.004, core) * .92);
  L = mix(L, GOLD * .3, smoothstep(.006, 0., abs(core)) * .7);
  L = mix(L, vec3(.30, .19, .05), line * smoothstep(1.3, 0., abs(p.x)) * .85);
  return mix(c, L, uTheme);
}

void main(){
  vec2 suv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  vec3 col;
  if (uScene == 2) {
    col = horizon(suv);
  } else {
    float s = smoothstep(0., 1., uScroll);
    vec2 uv = suv - uFrame.xy * (1. - s);
    float dist = mix(5.6 / uFrame.z, 1.55, s * s);
    vec3 ta = vec3(0., mix(-.02, -.62, s), 0.);
    vec3 ro = vec3(0., mix(.12, -.52, s), dist);
    vec3 ww = normalize(ta - ro), uu = normalize(cross(ww, vec3(0., 1., 0.))), vv = cross(uu, ww);
    vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.9 * ww);
    vec3 bg; stage(uv, s, bg);
    col = bg;
    float t = 0.; vec2 h = vec2(1e3, 0.);
    for (int i = 0; i < 110; i++) {
      if (i >= uSteps) break;
      h = map(ro + rd * t);
      if (h.x < .0012 || t > dist + 5.) break;
      t += h.x * .9;
    }
    if (t < dist + 5. && h.x < .01) {
      vec3 p = ro + rd * t, n = calcNormal(p), r = reflect(rd, n);
      float fre = pow(1. - max(dot(n, -rd), 0.), 4.);
      float occ = ao(p, n);
      float dif = max(dot(n, normalize(vec3(-.5, .7, .6))), 0.);
      if (h.y < 1.5) {
        vec3 base = mix(BONE, GRAPHITE, uTheme);
        // satin sheen with fine brushed variation along the surface
        float brush = .85 + .15 * noise(vec2(dot(p.xy, vec2(.5, .866)) * 140., p.z * 6.));
        vec3 sheen = env(normalize(mix(r, n, .35))) * brush;
        col = base * (.015 + dif * .62) * occ + sheen * mix(.10, .30, uTheme) * base * occ + fre * env(r) * .35;
      } else {
        float pulse = .55 + .45 * sin(uTime * 1.1);
        col = GOLD * (env(r) * .9 + .01) * occ + GOLD * (.05 + .05 * pulse + s * .22) + fre * vec3(1., .7, .35) * .45;
      }
      col = mix(col, bg, smoothstep(dist + 2.5, dist + 5., t));
    }
    col += GOLD * exp(-gGlow * 14.) * (.22 + s * .3) * uIntro * mix(.35, .12, uTheme);
    col = col * (2.51 * col + .03) / (col * (2.43 * col + .59) + .14);
    col *= mix(1. - .45 * dot(uv, uv), 1. - .05 * dot(uv, uv), uTheme);
    col = mix(col, mix(vec3(.0032), aces(PAPER), uTheme), smoothstep(.82, 1., uScroll));
    col = mix(mix(bg, aces(bg), uTheme), col, smoothstep(0., .35, uIntro));
  }
  if (uScene == 2) col = col * (2.51 * col + .03) / (col * (2.43 * col + .59) + .14);
  col = pow(max(col, 0.), vec3(.4545));
  col += (hash(gl_FragCoord.xy + vec2(uTime * 61.7, uTime * 23.3)) - .5) * .018;
  fragColor = vec4(col, 1.);
}`

const SCENES = { object: 0, aperture: 1, horizon: 2 }

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ scene?: 'object'|'aperture'|'horizon', frame?: [number, number, number], theme?: number,
 *           tier?: 'low'|'mid'|'high', reduced?: boolean, scroll?: number, allowSoftware?: boolean, onReady?: () => void }} [opts]
 */
export function createKeystone(canvas, opts = {}) {
  const reduced = opts.reduced ?? matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = matchMedia('(pointer: coarse)').matches
  const tier = opts.tier ?? (coarse ? 'mid' : 'high')
  const maxScale = tier === 'high' ? 1 : .72
  const steps = tier === 'high' ? 96 : 64
  const dprCap = tier === 'high' ? 1.5 : 1

  const state = {
    scene: SCENES[opts.scene ?? 'object'], frame: opts.frame ?? [0, 0, 1], theme: opts.theme ?? 0,
    scroll: opts.scroll ?? 0, mouse: [0, 0], target: [0, 0], intro: reduced ? 1 : 0,
    scale: tier === 'high' ? .85 : .65, visible: true, raf: 0, t0: performance.now(), ema: 16, lost: false, ready: false,
  }

  // Shaders compile off the main thread where KHR_parallel_shader_compile is
  // available, so linking never blocks input (keeps INP/TBT flat on mobile).
  let gl, prog, buf, vs, fs, u, par, linked = false
  const build = () => {
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: tier === 'high' ? 'high-performance' : 'default', preserveDrawingBuffer: false })
    if (!gl) return false
    // Software rasterisers (SwiftShader, llvmpipe) cannot hold frame rate for a
    // raymarcher: decline and let the static poster stand.
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '')
    if (/swiftshader|llvmpipe|softpipe|software/i.test(renderer) && !opts.allowSoftware) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return false }
    par = gl.getExtension('KHR_parallel_shader_compile')
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s }
    vs = sh(gl.VERTEX_SHADER, VERT); fs = sh(gl.FRAGMENT_SHADER, FRAG)
    prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
    linked = false
    return true
  }
  const finish = () => {
    if (linked) return true
    if (par && !gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) return false
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.dataset.failed = 'true'
      throw new Error(gl.getProgramInfoLog(prog) || gl.getShaderInfoLog(fs) || 'link')
    }
    gl.useProgram(prog)
    buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = n => gl.getUniformLocation(prog, n)
    u = { res: U('uRes'), time: U('uTime'), mouse: U('uMouse'), scroll: U('uScroll'), intro: U('uIntro'), theme: U('uTheme'), steps: U('uSteps'), scene: U('uScene'), frame: U('uFrame') }
    linked = true
    return true
  }
  if (!build()) return null

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, dprCap) * state.scale
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  }
  const draw = now => {
    if (state.lost || !finish()) return false
    const t = (now - state.t0) / 1000
    if (!reduced) state.intro = Math.min(1, state.intro + 1 / 110)
    state.mouse[0] += (state.target[0] - state.mouse[0]) * .05
    state.mouse[1] += (state.target[1] - state.mouse[1]) * .05
    resize()
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(u.res, canvas.width, canvas.height)
    gl.uniform1f(u.time, reduced ? 4 : t)
    gl.uniform2f(u.mouse, state.mouse[0], state.mouse[1])
    gl.uniform1f(u.scroll, state.scroll)
    gl.uniform1f(u.intro, 1 - Math.pow(1 - state.intro, 3))
    gl.uniform1f(u.theme, state.theme)
    gl.uniform1i(u.steps, steps)
    gl.uniform1i(u.scene, state.scene)
    gl.uniform3f(u.frame, state.frame[0], state.frame[1], state.frame[2])
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (!state.ready) { state.ready = true; opts.onReady?.() }
    return true
  }
  let last = performance.now()
  const loop = now => {
    const dt = now - last; last = now
    state.ema = state.ema * .92 + Math.min(dt, 100) * .08
    if (state.ema > 24 && state.scale > .5) state.scale = Math.max(.5, state.scale - .05)
    else if (state.ema < 15 && state.scale < maxScale) state.scale = Math.min(maxScale, state.scale + .01)
    draw(now)
    state.raf = requestAnimationFrame(loop)
  }
  const start = () => { if (!state.raf && state.visible && !document.hidden && !reduced && !state.lost) { last = performance.now(); state.raf = requestAnimationFrame(loop) } }
  const stop = () => { cancelAnimationFrame(state.raf); state.raf = 0 }
  // Still frame (reduced motion or paused): wait for the async link, then draw once.
  let pending = 0
  const redraw = () => {
    if (state.raf || pending) return
    const tick = () => { pending = 0; if (!draw(performance.now()) && !state.lost) pending = requestAnimationFrame(tick) }
    tick()
  }

  const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; state.visible ? start() : stop() })
  io.observe(canvas)
  const onVis = () => (document.hidden ? stop() : start())
  const onMove = e => { state.target = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1] }
  const onLost = e => { e.preventDefault(); state.lost = true; stop() }
  const onRestored = () => { state.lost = false; try { build(); start(); redraw() } catch { canvas.dataset.failed = 'true' } }
  document.addEventListener('visibilitychange', onVis)
  canvas.addEventListener('webglcontextlost', onLost)
  canvas.addEventListener('webglcontextrestored', onRestored)
  if (!coarse && !reduced) addEventListener('pointermove', onMove, { passive: true })
  addEventListener('resize', redraw)

  if (reduced) redraw(); else start()

  return {
    setScroll(v) { state.scroll = Math.min(1, Math.max(0, v)); if (reduced) redraw() },
    setFrame(x, y, z = 1) { state.frame = [x, y, z]; redraw() },
    setTheme(v) { if (state.theme !== v) { state.theme = v; redraw() } },
    get scale() { return state.scale },
    destroy() {
      stop(); cancelAnimationFrame(pending); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      removeEventListener('pointermove', onMove); removeEventListener('resize', redraw)
      if (!state.lost) { if (buf) gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs) }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
