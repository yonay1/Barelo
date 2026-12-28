import { Scene, PerspectiveCamera, WebGLRenderer, DirectionalLight, HemisphereLight, InstancedMesh, BoxGeometry, MeshStandardMaterial, Object3D } from "three";
function stage() {
  let home = document.querySelector("#home"), scene = new Scene(), camera = new PerspectiveCamera(53.13, 1, 0.1, 40), canvas = document.createElement("canvas"), context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  let renderer = new WebGLRenderer({ canvas, context, alpha: true });
  canvas.setAttribute("aria-hidden", "true"), home.querySelector(".artist").before(canvas);
  let light = new DirectionalLight(16777215, 5);
  light.position.set(4, 2, 1), scene.add(light, new HemisphereLight(16759739, 2490373, 1.2));
  let flakes = new InstancedMesh(new BoxGeometry(0.028, 0.012, 2e-3), new MeshStandardMaterial({ metalness: 0.4, roughness: 0.32, color: 16307415, transparent: true, opacity: 0.52, depthWrite: false }), innerWidth < 761 ? 35 : 85);
  flakes.frustumCulled = false, scene.add(flakes);
  let random = Math.random, particles = Array.from({ length: flakes.count }, () => ({ x: random() - 0.5, y: random(), depth: 1.8 + random() * 9, speed: 0.052 + random() * 0.12 })), temp = new Object3D(), targetX = 0, targetY = 0, previous = 0, frame, visible = false, small;
  function draw(value) {
    if (frame = requestAnimationFrame(draw), value - previous < 32) return;
    previous = value;
    let time = value * 1e-3;
    camera.position.x += (targetX - camera.position.x) * 0.065, camera.position.y += (targetY - camera.position.y) * 0.065, particles.forEach(({ x: px, y: py, depth, speed }, index) => {
      temp.position.set((px + 0.07 * Math.sin(index + time * 1.5)) * depth * camera.aspect, (0.5 - (py + time * speed) % 1) * depth, -depth), temp.rotation.set(index + time * 3.1, index * 3 + time * 2, index + Math.sin(time * 2.4)), temp.updateMatrix(), flakes.setMatrixAt(index, temp.matrix);
    }), flakes.instanceMatrix.needsUpdate = true, renderer.render(scene, camera);
  }
  function resize() {
    small = home.clientWidth <= 760, camera.aspect = home.clientWidth / home.clientHeight, camera.updateProjectionMatrix(), renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.35)), renderer.setSize(home.clientWidth, home.clientHeight, false);
  }
  resize();
  let observer = new ResizeObserver(resize);
  observer.observe(home);
  function move(value) {
    targetX = (value.clientX / innerWidth - 0.5) * 0.81, targetY = (0.5 - value.clientY / innerHeight) * 0.46;
  }
  function schedule() {
    cancelAnimationFrame(frame), visible && !document.hidden && (frame = requestAnimationFrame(draw));
  }
  let visibility = new IntersectionObserver(([value]) => {
    visible = value.isIntersecting, schedule();
  });
  visibility.observe(home), home.addEventListener("pointermove", move), document.addEventListener("visibilitychange", schedule);
  function dispose() {
    visibility.disconnect(), observer.disconnect(), home.removeEventListener("pointermove", move), document.removeEventListener("visibilitychange", schedule), cancelAnimationFrame(frame);
    for (let value of [flakes, flakes.geometry, flakes.material, renderer]) value.dispose();
    canvas.remove();
  }
  return canvas.addEventListener("webglcontextlost", dispose, { once: true }), dispose;
}
export {
  stage
};
