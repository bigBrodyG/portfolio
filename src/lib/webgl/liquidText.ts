import * as THREE from 'three';

export interface LiquidTextOpts {
  text: string;
  /** CSS color of the text fill, e.g. "#DF6A58" */
  color?: string;
  /** Fraction of viewport width the text should span (0..1). */
  fill?: number;
  /** Font family + weight, e.g. "800 1px 'Syne'". Size is computed. */
  fontStack?: string;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Classic Ashima simplex noise (2D) + the liquid composite.
const FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTex;
  uniform float uTime;
  uniform float uProgress;   // intro reveal 0..1
  uniform float uDissolve;   // scroll exit 0..1
  uniform vec2  uMouse;      // pointer in uv space
  uniform float uMouseVel;   // 0..1 pointer energy
  uniform float uAspect;     // width / height
  uniform vec3  uAccent;
  uniform vec3  uAccentHi;

  vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0))
                    + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 nUv = vec2(uv.x * uAspect, uv.y);

    // Layered flow noise for the displacement field.
    float t = uTime * 0.18;
    float n1 = snoise(nUv * 3.0 + vec2(t, -t * 0.7));
    float n2 = snoise(nUv * 6.0 - vec2(t * 0.6, t));

    // Pointer ripple: energy near the cursor pushes the field outward.
    vec2 toMouse = uv - uMouse;
    float md = length(vec2(toMouse.x * uAspect, toMouse.y));
    float ripple = exp(-md * 7.0) * uMouseVel;

    // Idle breathing: very subtle sine pulse so settled letters feel alive but stay legible.
    float idle = 0.0045 + 0.0035 * sin(uTime * 0.55);

    // Amplitude: large at intro start + during dissolve + under cursor + idle breathing.
    float amp = (1.0 - uProgress) * 0.14
              + uDissolve * 0.22
              + ripple * 0.045
              + idle * uProgress * (1.0 - uDissolve);

    vec2 disp = vec2(n1, n2) * amp;
    disp += normalize(toMouse + 1e-5) * ripple * 0.03;

    vec2 sampleUv = uv + disp;
    float tex = texture2D(uTex, sampleUv).a;

    // Reveal: letters condense out of noise as uProgress rises.
    float rn = snoise(nUv * 2.2) * 0.5 + 0.5;
    float reveal = smoothstep(rn - 0.25, rn + 0.05, uProgress);

    // Dissolve: erode back into noise as uDissolve rises.
    float dn = snoise(nUv * 2.6 + 11.3) * 0.5 + 0.5;
    float erode = smoothstep(dn - 0.05, dn + 0.25, uDissolve);

    float alpha = tex * reveal * (1.0 - erode);

    // Edge bleed: brighten where the field is energetic.
    float energy = clamp(abs(n1) * amp * 6.0 + ripple, 0.0, 1.0);
    vec3 col = mix(uAccent, uAccentHi, energy);

    gl_FragColor = vec4(col, alpha);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export class LiquidText {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private material: THREE.ShaderMaterial;
  private texCanvas: HTMLCanvasElement;
  private texCtx: CanvasRenderingContext2D;
  private texture: THREE.CanvasTexture;

  private text: string;
  private color: string;
  private fill: number;
  private fontStack: string;
  private dpr: number;

  private raf = 0;
  private running = false;
  private last = 0;
  private vel = 0;
  private mouse = new THREE.Vector2(0.5, 0.5);
  private targetMouse = new THREE.Vector2(0.5, 0.5);
  private lostHandler?: (e: Event) => void;

  /** Set true to fall back to no-op (e.g. on context loss). */
  public dead = false;

  constructor(canvas: HTMLCanvasElement, opts: LiquidTextOpts) {
    this.canvas = canvas;
    this.text = opts.text;
    this.color = opts.color ?? '#DF6A58';
    this.fill = opts.fill ?? 0.92;
    this.fontStack = opts.fontStack ?? "800 1px 'Syne', sans-serif";
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(this.dpr);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.texCanvas = document.createElement('canvas');
    this.texCtx = this.texCanvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.texCanvas);
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    const [r, g, b] = hexToRgb(this.color);
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTex: { value: this.texture },
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uDissolve: { value: 0 },
        uMouse: { value: this.mouse },
        uMouseVel: { value: 0 },
        uAspect: { value: 1 },
        uAccent: { value: new THREE.Color(r, g, b) },
        uAccentHi: { value: new THREE.Color(Math.min(r + 0.35, 1), Math.min(g + 0.28, 1), Math.min(b + 0.22, 1)) },
      },
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    this.scene.add(mesh);

    this.lostHandler = (e: Event) => {
      e.preventDefault();
      this.dead = true;
      this.stop();
    };
    canvas.addEventListener('webglcontextlost', this.lostHandler);

    this.resize();
  }

  setText(text: string) {
    this.text = text;
    this.drawTexture();
  }

  /** mouse in CSS pixels relative to the canvas; vx/vy in px/frame. */
  setMouse(xCss: number, yCss: number, energy: number) {
    const rect = this.canvas.getBoundingClientRect();
    this.targetMouse.set(xCss / rect.width, 1 - yCss / rect.height);
    this.vel = Math.min(this.vel + energy, 1);
  }

  setProgress(n: number) { this.material.uniforms.uProgress.value = n; }
  setDissolve(n: number) { this.material.uniforms.uDissolve.value = n; }

  private drawTexture() {
    const w = Math.floor(this.canvas.clientWidth * this.dpr);
    const h = Math.floor(this.canvas.clientHeight * this.dpr);
    if (w === 0 || h === 0) return;
    this.texCanvas.width = w;
    this.texCanvas.height = h;
    const ctx = this.texCtx;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Reserve a safety margin so displacement noise doesn't push letters off-canvas.
    const SAFE_X = 0.86;
    const SAFE_Y = 0.70;

    const mkFont = (sz: number) => this.fontStack.replace('1px', `${Math.floor(sz)}px`);

    // Start by sizing to a fraction of canvas height; we'll shrink if width overshoots.
    let size = h * SAFE_Y;
    ctx.font = mkFont(size);
    let mw = ctx.measureText(this.text).width;

    const widthBudget = w * this.fill * SAFE_X;
    if (mw > widthBudget) {
      size *= widthBudget / mw;
      ctx.font = mkFont(size);
    }

    // Final safety: clamp by ascent.
    const m = ctx.measureText(this.text);
    const ascent = (m.actualBoundingBoxAscent || size * 0.72) + (m.actualBoundingBoxDescent || size * 0.18);
    if (ascent > h * 0.85) {
      size *= (h * 0.85) / ascent;
      ctx.font = mkFont(size);
    }
    ctx.fillText(this.text, w / 2, h / 2);
    this.texture.needsUpdate = true;
  }

  resize() {
    if (this.dead) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (w === 0 || h === 0) return;
    this.renderer.setSize(w, h, false);
    this.material.uniforms.uAspect.value = w / h;
    this.drawTexture();
  }

  private tick = (now: number) => {
    if (!this.running || this.dead) return;
    const dt = this.last ? (now - this.last) / 1000 : 0.016;
    this.last = now;

    this.material.uniforms.uTime.value += dt;
    // ease mouse + decay velocity
    this.mouse.lerp(this.targetMouse, 0.12);
    this.vel *= 0.92;
    this.material.uniforms.uMouseVel.value = this.vel;

    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.tick);
  };

  start() {
    if (this.running || this.dead) return;
    this.running = true;
    this.last = 0;
    this.raf = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  dispose() {
    this.stop();
    if (this.lostHandler) this.canvas.removeEventListener('webglcontextlost', this.lostHandler);
    this.texture.dispose();
    this.material.dispose();
    this.scene.traverse((o) => {
      if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose();
    });
    this.renderer.dispose();
  }
}
