/**
 * Esfera de partículas 3D del inicio (Three.js).
 * Se carga en diferido desde Hero.astro, así no bloquea la carga de la página.
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, EdgesGeometry, EllipseCurve, Group,
  IcosahedronGeometry, LineBasicMaterial, LineLoop, LineSegments, MathUtils, PerspectiveCamera,
  Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three';

export function initHero(canvas: HTMLCanvasElement, section: HTMLElement, reducedMotion: boolean): void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return; // sin WebGL: queda el fondo en CSS
  }

  const mobile = matchMedia('(max-width: 900px)').matches;
  const PR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  renderer.setPixelRatio(PR);
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 6;
  const group = new Group();
  scene.add(group);

  // Capa de partículas
  const N = mobile ? 2600 : 6500;
  const RAD = 1.65;
  const pos = new Float32Array(N * 3);
  const rnd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const k = i + 0.5;
    const phi = Math.acos(1 - (2 * k) / N);
    const th = Math.PI * (1 + Math.sqrt(5)) * k;
    const r = RAD * (1 + (Math.random() - 0.5) * 0.06);
    pos[i * 3] = r * Math.cos(th) * Math.sin(phi);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(th) * Math.sin(phi);
    rnd[i] = Math.random();
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('aRnd', new BufferAttribute(rnd, 1));
  const uni = { uTime: { value: 0 }, uScatter: { value: 0 }, uPR: { value: PR } };
  const mat = new ShaderMaterial({
    uniforms: uni,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aRnd; uniform float uTime, uScatter, uPR; varying float vMix, vAlpha;
      void main() {
        vec3 n = normalize(position);
        float w = sin(position.y * 3.2 + uTime * 1.1) * .07 + sin(position.x * 4.1 - uTime * .8) * .05 + sin(position.z * 5.3 + uTime * 1.4) * .03;
        vec3 p = position + n * (w + uScatter * (.4 + aRnd * 2.8));
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.1 + aRnd * 2.1) * uPR * (6. / -mv.z);
        vMix = smoothstep(-1.8, 1.8, position.y + sin(uTime * .5) * .6);
        vAlpha = (.22 + .78 * smoothstep(7.8, 4.6, -mv.z)) * (1. - uScatter * .9);
      }`,
    fragmentShader: /* glsl */ `
      varying float vMix, vAlpha;
      void main() {
        float r = length(gl_PointCoord - .5); if (r > .5) discard;
        vec3 c = mix(vec3(1., .13, .25), vec3(0., .9, 1.), vMix);
        gl_FragColor = vec4(c, smoothstep(.5, 0., r) * vAlpha);
      }`,
  });
  group.add(new Points(geo, mat));

  // Núcleo de alambre + anillos en órbita
  const core = new LineSegments(
    new EdgesGeometry(new IcosahedronGeometry(0.85, 1)),
    new LineBasicMaterial({ color: 0xff2040, transparent: true, opacity: 0.35, blending: AdditiveBlending }),
  );
  group.add(core);
  const ring = (r: number, color: number, opacity: number, tx: number, tz: number) => {
    const g = new BufferGeometry().setFromPoints(new EllipseCurve(0, 0, r, r, 0, Math.PI * 2).getPoints(160));
    const l = new LineLoop(g, new LineBasicMaterial({ color, transparent: true, opacity, blending: AdditiveBlending }));
    l.rotation.x = tx;
    l.rotation.z = tz;
    group.add(l);
    return l;
  };
  const ring1 = ring(2.25, 0x00e5ff, 0.28, 1.25, 0.3);
  const ring2 = ring(2.55, 0xff2040, 0.16, 1.75, -0.5);

  // Tamaño, mouse y scroll
  let tx = 0, ty = 0, mxN = 0, myN = 0, scatter = 0, visible = true, raf = 0;
  const resize = () => {
    const w = section.clientWidth, h = section.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const visW = 2 * Math.tan(MathUtils.degToRad(22.5)) * camera.position.z * camera.aspect;
    if (w > 900) { group.position.set(visW * 0.25, 0, 0); group.scale.setScalar(1); }
    else { group.position.set(0, 0.55, 0); group.scale.setScalar(Math.min(1, visW / 4.6)); }
  };
  addEventListener('pointermove', (e) => { mxN = e.clientX / innerWidth - 0.5; myN = e.clientY / innerHeight - 0.5; }, { passive: true });
  addEventListener('scroll', () => { scatter = Math.min(1, Math.max(0, scrollY / (section.offsetHeight * 0.9))); kick(); }, { passive: true });
  addEventListener('resize', () => { resize(); if (!raf) renderer.render(scene, camera); }, { passive: true });

  const t0 = performance.now();
  function frame() {
    const t = (performance.now() - t0) / 1000;
    uni.uTime.value = t;
    uni.uScatter.value += (scatter - uni.uScatter.value) * 0.08;
    tx += (myN * 0.5 - tx) * 0.05;
    ty += (mxN * 0.8 - ty) * 0.05;
    group.rotation.x = tx;
    group.rotation.y = t * 0.08 + ty;
    core.rotation.y = -t * 0.25;
    core.rotation.x = t * 0.12;
    ring1.rotation.z = 0.3 + t * 0.15;
    ring2.rotation.z = -0.5 - t * 0.1;
    renderer.render(scene, camera);
    raf = visible && uni.uScatter.value < 0.995 ? requestAnimationFrame(frame) : 0;
  }
  function kick() { if (!reducedMotion && visible && !raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; kick(); }).observe(section);

  resize();
  if (reducedMotion) renderer.render(scene, camera); else kick();
  canvas.classList.add('on');
}
