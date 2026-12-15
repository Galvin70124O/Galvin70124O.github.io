// The hero's particle name: lime squares sampled from the drawn name. They gather into GALVIN G,
// scatter and swirl away from the cursor or a finger, then reform; as the page scrolls they fall
// into a slow wave that opens toward the work. main.js loads this only where WebGL 2 runs well.
// If anything here fails, the SVG name underneath stays as it is.
import { BufferAttribute, BufferGeometry, OrthographicCamera, Points, PointsMaterial, Scene, WebGLRenderer } from 'three';

const hero = document.querySelector('.hero');
const mark = hero && hero.querySelector('.hero__mark svg');
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = window.matchMedia('(max-width: 699px), (pointer: coarse)').matches;

const COUNT = small ? 2500 : 6000;
const POINT_PX = small ? 1.6 : 2.2;
const LIME = 0xc6f24e;
const REACH_PX = small ? 70 : 120; // how far from the cursor or finger the particles flee
const PUSH = 2.4;
const SWIRL = 0.8; // share of the push that turns sideways, so they swirl instead of only scattering
const SPRING = 0.045;
const DAMPING = 0.86;
const SVG_WIDTH = 1000; // the wordmark's viewBox: font size 397 and baseline 292, as in index.html
const FONT_SIZE = 397;
const BASELINE = 292;

let canvas = null;

if (hero && mark) start().catch(fail);

function fail(error) {
  console.error('The particle name stopped; the SVG name is shown instead.', error);
  hero.classList.remove('is-gl');
  if (canvas) canvas.remove();
}

async function start() {
  await document.fonts.load(`640 ${FONT_SIZE}px Imbue`);

  const renderer = new WebGLRenderer({ alpha: true, failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvas = renderer.domElement;
  canvas.className = 'hero__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);

  const positions = new Float32Array(COUNT * 3);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  const material = new PointsMaterial({ color: LIME, size: POINT_PX, sizeAttenuation: false, transparent: true });
  const scene = new Scene();
  scene.add(new Points(geometry, material));
  const camera = new OrthographicCamera(0, 1, 0, 1, -1, 1); // CSS pixels of the hero, y pointing down

  const home = new Float32Array(COUNT * 2); // each particle's place in the name
  const velocity = new Float32Array(COUNT * 2);
  const phase = Float32Array.from({ length: COUNT }, () => Math.random() * Math.PI * 2);
  const pointer = { x: 0, y: 0, active: false };
  let width = 0;
  let height = 0;
  let onScreen = true;
  let frame = 0;
  let last = 0;
  let time = 0;

  function layout() {
    const box = hero.getBoundingClientRect();
    width = box.width;
    height = box.height;
    renderer.setSize(width, height, false);
    camera.right = width;
    camera.bottom = height;
    camera.updateProjectionMatrix();
    sampleName(box);
  }

  // Draw the name exactly where the SVG sits, then pick evenly spread filled pixels as homes.
  function sampleName(box) {
    const r = mark.getBoundingClientRect();
    const scale = r.width / SVG_WIDTH;
    const w = Math.ceil(r.width);
    const h = Math.ceil(r.height);
    const ctx = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true });
    ctx.font = `640 ${FONT_SIZE * scale}px Imbue`;
    ctx.setTransform(r.width / ctx.measureText('GALVIN G').width, 0, 0, 1, 0, 0); // the SVG stretches the name to full width
    ctx.fillText('GALVIN G', 0, BASELINE * scale);
    const alpha = ctx.getImageData(0, 0, w, h).data;

    let filled = 0;
    for (let i = 3; i < alpha.length; i += 4) if (alpha[i] > 128) filled += 1;
    const step = Math.max(1, Math.sqrt(filled / COUNT));
    const spots = [];
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        if (alpha[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128) spots.push(x, y);
      }
    }

    const n = spots.length / 2;
    if (n === 0) throw new Error('The name drew no pixels to sample.'); // otherwise every home would be NaN
    const order = Array.from({ length: n }, (_, k) => k);
    for (let k = n - 1; k > 0; k -= 1) {
      const j = Math.floor(Math.random() * (k + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    const left = r.left - box.left;
    const top = r.top - box.top;
    for (let i = 0; i < COUNT; i += 1) {
      const k = order[i % n];
      const jitter = i < n ? step * 0.7 : step; // breaks the sampling grid; doubled-up spots spread a little more
      home[i * 2] = left + spots[k * 2] + (Math.random() - 0.5) * jitter;
      home[i * 2 + 1] = top + spots[k * 2 + 1] + (Math.random() - 0.5) * jitter;
    }
  }

  function placeAtHome() {
    for (let i = 0; i < COUNT; i += 1) {
      positions[i * 3] = home[i * 2];
      positions[i * 3 + 1] = home[i * 2 + 1];
    }
  }

  function scatter() {
    for (let i = 0; i < COUNT; i += 1) {
      positions[i * 3] = home[i * 2] + (Math.random() - 0.5) * width * 0.6;
      positions[i * 3 + 1] = home[i * 2 + 1] + (Math.random() - 0.5) * height * 0.8;
    }
  }

  function step(dt) {
    time += dt;
    const box = hero.getBoundingClientRect();
    const scrolled = Math.min(Math.max(-box.top / box.height, 0), 1);
    const wave = scrolled * scrolled * (3 - 2 * scrolled); // smoothstep
    const centre = width / 2;
    const waveLine = height * (0.55 + 0.35 * wave);
    const waveHeight = height * 0.1 * wave;
    const frames = dt * 60;
    const damping = DAMPING ** frames;
    const reach2 = REACH_PX * REACH_PX;

    for (let i = 0; i < COUNT; i += 1) {
      const hx = home[i * 2];
      const hy = home[i * 2 + 1];
      // scrolling opens the name outward and lowers it into a travelling wave
      const tx = hx + (hx - centre) * 0.5 * wave;
      const ty = hy + (waveLine + Math.sin(tx * 0.008 + time * 1.4) * waveHeight - hy) * wave
        + Math.sin(time * 1.3 + phase[i]) * 0.6;
      const x = positions[i * 3];
      const y = positions[i * 3 + 1];
      let vx = velocity[i * 2];
      let vy = velocity[i * 2 + 1];

      if (pointer.active) {
        const ox = x - pointer.x;
        const oy = y - pointer.y;
        const d2 = ox * ox + oy * oy;
        if (d2 < reach2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const push = (1 - d / REACH_PX) * PUSH * frames;
          vx += (ox - oy * SWIRL) / d * push;
          vy += (oy + ox * SWIRL) / d * push;
        }
      }
      vx = (vx + (tx - x) * SPRING * frames) * damping;
      vy = (vy + (ty - y) * SPRING * frames) * damping;
      velocity[i * 2] = vx;
      velocity[i * 2 + 1] = vy;
      positions[i * 3] = x + vx * frames;
      positions[i * 3 + 1] = y + vy * frames;
    }
    material.opacity = 1 - 0.6 * wave;
  }

  function draw() {
    geometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
    hero.classList.add('is-gl');
  }

  function loop(now) {
    frame = 0;
    const dt = Math.min((now - last) / 1000 || 0, 1 / 30); // a long gap (tab switch) must not fling them
    last = now;
    step(dt);
    draw();
    if (onScreen && !document.hidden) frame = requestAnimationFrame(loop);
  }

  function wake() {
    if (still || frame || !onScreen || document.hidden || !canvas.isConnected) return; // removed after a failure: stay stopped
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  function sleep() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  const aim = (clientX, clientY) => {
    const box = hero.getBoundingClientRect();
    pointer.x = clientX - box.left;
    pointer.y = clientY - box.top;
    pointer.active = true;
  };
  if (!still) {
    hero.addEventListener('pointermove', (event) => aim(event.clientX, event.clientY), { passive: true });
    hero.addEventListener('pointerdown', (event) => aim(event.clientX, event.clientY), { passive: true });
    hero.addEventListener('touchmove', (event) => aim(event.touches[0].clientX, event.touches[0].clientY), { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.active = false; });
    hero.addEventListener('touchend', () => { pointer.active = false; }, { passive: true });
  }

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
    else sleep();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake()));

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    sleep();
    fail(new Error('WebGL context lost'));
  });

  let lastSize = '';
  let resizeTimer = 0;
  new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const size = `${hero.clientWidth}x${hero.clientHeight}`;
      if (size === lastSize || !canvas.isConnected) return; // after a failure the SVG keeps the hero
      lastSize = size;
      try {
        layout();
        if (still) {
          placeAtHome();
          draw();
        } else {
          wake();
        }
      } catch (error) {
        sleep();
        fail(error);
      }
    }, 150);
  }).observe(hero);

  layout();
  lastSize = `${hero.clientWidth}x${hero.clientHeight}`;
  if (still) {
    placeAtHome();
    draw();
  } else {
    scatter();
    wake();
  }
}
