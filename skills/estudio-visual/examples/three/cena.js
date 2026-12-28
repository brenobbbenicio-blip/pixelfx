import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const canvas = document.querySelector("canvas");
const button = document.querySelector("button");
const capture = document.body.hasAttribute("data-captura");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const tau = Math.PI * 2;
const cycle = 4000;
document.body.classList.toggle("captura", capture);

function setup() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(29, 1, 0.2, 30);
  camera.position.z = 10.2;

  const generator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.035, 0.1, 40, { size: 64 });
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.83;
  room.dispose();
  generator.dispose();

  const key = new THREE.DirectionalLight(0xfff3de, 3);
  key.position.set(-3.5, 5, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
  key.shadow.normalBias = 0.004;
  key.shadow.radius = 3;
  const rim = new THREE.DirectionalLight(0xffe7ce, 2.4);
  rim.position.set(3, 1, -2);
  scene.add(key, rim);

  // Cada lâmina gira no sistema de coordenadas local do anel.
  const count = 88;
  const shape = new RoundedBoxGeometry(1.48, 0.66, 0.038, 2, 0.018);
  const finish = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.68 });
  const ring = new THREE.InstancedMesh(shape, finish, count);
  ring.castShadow = ring.receiveShadow = true;
  ring.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  ring.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2.8);
  scene.add(ring);
  const color = new THREE.Color();
  const copper = new THREE.Color("#ae310e"), amber = new THREE.Color("#ff9940");
  for (let i = 0; i < count; i++) {
    const u = tau * i / count;
    ring.setColorAt(i, color.lerpColors(copper, amber, 0.5 + 0.5 * Math.cos(2 * u + 1)));
  }

  const unit = new THREE.Object3D();
  let yaw = 0, pitch = 0, phase = 0;
  function draw(t) {
    phase = (t + 1) % 1;
    const a = phase * tau;
    for (let i = 0; i < count; i++) {
      const u = tau * i / count;
      const wave = 3 * u - a;
      const radius = 1.48 + 0.12 * Math.sin(wave);
      unit.position.set(radius * Math.cos(u), radius * Math.sin(u), 0.37 * Math.cos(wave));
      unit.rotation.set(Math.PI / 2, 0, u, "ZXY");
      unit.rotateZ(u * 1.5 - a * 0.5 + 0.32);
      unit.updateMatrix();
      ring.setMatrixAt(i, unit.matrix);
    }
    ring.instanceMatrix.needsUpdate = true;
    ring.rotation.set(0.57 + pitch, -0.5 + yaw, -0.16);
    renderer.render(scene, camera);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = 10.6 / Math.min(1, camera.aspect);
    camera.far = Math.max(30, camera.position.z + 6);
    camera.updateProjectionMatrix();
    draw(phase);
  }
  const events = new AbortController();
  const opts = { signal: events.signal };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let paused = true, start, pointer;
  function play(on) {
    paused = !on;
    button.textContent = paused ? "Reproduzir" : "Pausar";
    button.toggleAttribute("data-paused", paused);
    start = performance.now() - phase * cycle;
    renderer.setAnimationLoop(paused ? null : now => draw((now - start) / cycle));
  }
  function turn(x, y) {
    yaw += x;
    pitch += y;
    draw(phase);
  }
  if (capture) {
    window.quadro = draw;
  } else {
    play(!reduced.matches);
    reduced.addEventListener("change", () => play(!reduced.matches), opts);
    button.addEventListener("click", () => play(paused), opts);
    canvas.addEventListener("pointerdown", e => {
      pointer = e;
      canvas.setPointerCapture(e.pointerId);
    }, opts);
    canvas.addEventListener("pointermove", e => {
      if (pointer?.pointerId === e.pointerId) {
        turn((e.clientX - pointer.clientX) / 150, (e.clientY - pointer.clientY) / 150);
        pointer = e;
      }
    }, opts);
    canvas.addEventListener("lostpointercapture", () => { pointer = null; }, opts);
    canvas.addEventListener("keydown", e => {
      const step = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] };
      if (e.key === " ") play(paused);
      else if (Object.hasOwn(step, e.key)) turn(...step[e.key]);
      else return;
      e.preventDefault();
    }, opts);
  }
  window.addEventListener("pagehide", e => {
    if (e.persisted) return;
    observer.disconnect();
    events.abort();
    renderer.setAnimationLoop(null);
    key.shadow.dispose();
    ring.dispose();
    shape.dispose();
    finish.dispose();
    environment.dispose();
    renderer.dispose();
  }, opts);
}

try {
  setup();
} catch (error) {
  if (capture) throw error;
  document.body.classList.add("fallback");
  const poster = document.getElementById("poster");
  if (poster.hasAttribute("src")) poster.hidden = false;
  else {
    const notice = document.createElement("p");
    notice.textContent = "Esta cena requer um navegador com WebGL 2.";
    document.querySelector("header > div").append(notice);
  }
  console.error(error);
}
