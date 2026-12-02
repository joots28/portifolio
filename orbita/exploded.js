import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const EARTH = {
  name: "Terra",
  texture: "https://ssi.solarsystemscope.com/textures/download/2k_earth_daymap.jpg",
  color: "#3d8be8",
  layers: [
    {
      name: "Crosta",
      short: "Continental e oceânica",
      description: "A camada rochosa externa da Terra. A crosta continental costuma ser mais espessa e menos densa; a oceânica é mais fina e geralmente basáltica.",
      depth: "0–70 km",
      midDepth: 35,
      state: "Sólida e rígida",
      density: "2,6–3,0 g/cm³",
      color: "#78b8ac",
      radius: 1.0
    },
    {
      name: "Manto superior",
      short: "Silicatos sólidos e dúcteis",
      description: "Formado principalmente por rochas silicatadas. Embora seja predominantemente sólido, parte do material pode deformar-se e fluir muito lentamente em escalas geológicas.",
      depth: "35–410 km",
      midDepth: 222,
      state: "Sólido / dúctil",
      density: "3,3–4,4 g/cm³",
      color: "#c96b45",
      radius: 0.88
    },
    {
      name: "Zona de transição",
      short: "Transformações minerais",
      description: "Faixa em que minerais do manto, como a olivina, passam por mudanças de estrutura cristalina devido ao aumento da pressão. As descontinuidades próximas de 410 e 660 km ajudam a delimitar essa região.",
      depth: "410–660 km",
      midDepth: 535,
      state: "Sólido",
      density: "3,7–4,0 g/cm³",
      color: "#df9650",
      radius: 0.76
    },
    {
      name: "Manto inferior",
      short: "Rochas sob alta pressão",
      description: "Região espessa que se estende até a fronteira com o núcleo externo. Seus minerais permanecem sólidos, mas podem deformar-se lentamente sob temperaturas e pressões extremas.",
      depth: "660–2.890 km",
      midDepth: 1775,
      state: "Sólido / fluxo lento",
      density: "4,4–5,6 g/cm³",
      color: "#a94f3d",
      radius: 0.55
    },
    {
      name: "Núcleo externo",
      short: "Ferro e níquel líquidos",
      description: "Uma região metálica líquida, composta principalmente por ferro e níquel. Seus movimentos de convecção e rotação contribuem para a geração do campo magnético terrestre.",
      depth: "2.890–5.150 km",
      midDepth: 4020,
      state: "Líquido",
      density: "9,9–12,2 g/cm³",
      color: "#efa93f",
      radius: 0.36
    },
    {
      name: "Núcleo interno",
      short: "Ferro e níquel sólidos",
      description: "A região central da Terra. Apesar das temperaturas muito elevadas, a pressão extrema mantém o material predominantemente sólido.",
      depth: "5.150–6.371 km",
      midDepth: 5760,
      state: "Sólido",
      density: "12,8–13,1 g/cm³",
      color: "#ffe2a1",
      radius: 0.19
    }
  ]
};

// Pontos de referência simplificados do modelo sísmico PREM.
const PREM = [
  { depth: 0, density: 1.02, vp: 1.45 },
  { depth: 21, density: 2.60, vp: 5.80 },
  { depth: 35, density: 2.90, vp: 6.80 },
  { depth: 220, density: 3.37, vp: 8.06 },
  { depth: 410, density: 3.54, vp: 8.93 },
  { depth: 660, density: 3.99, vp: 10.20 },
  { depth: 2891, density: 5.56, vp: 13.72 },
  { depth: 2891, density: 9.90, vp: 8.06 },
  { depth: 5150, density: 12.16, vp: 10.36 },
  { depth: 5150, density: 12.76, vp: 11.03 },
  { depth: 6371, density: 13.09, vp: 11.26 }
];

const canvas = document.querySelector("#planet-canvas");
const host = document.querySelector("#canvas-wrap");
const loading = document.querySelector("#loading");
const layerList = document.querySelector("#layer-list");
const chartCanvas = document.querySelector("#prem-chart");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0a1221");

const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(0, 0.3, 7.2);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

scene.add(new THREE.AmbientLight(0x9dbbff, 1.15));

const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
keyLight.position.set(-3, 4, 5);
scene.add(keyLight);

const rimLight = new THREE.PointLight(0x4e9dff, 17, 20);
rimLight.position.set(3, -1, -3);
scene.add(rimLight);

const coreLight = new THREE.PointLight(0xffa34f, 2.4, 5);
coreLight.position.set(0, 0, 0);
scene.add(coreLight);

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
for (let i = 0; i < 420; i += 1) {
  const radius = 5 + Math.random() * 18;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  starPositions.push(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}
starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({ color: 0xb9d7ff, size: 0.024, transparent: true, opacity: 0.8 })
);
scene.add(stars);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 3.4;
controls.maxDistance = 12;
controls.enablePan = false;
controls.autoRotate = !reducedMotion;
controls.autoRotateSpeed = 0.42;

const modelRoot = new THREE.Group();
scene.add(modelRoot);

const textureLoader = new THREE.TextureLoader();
textureLoader.setCrossOrigin("anonymous");

let currentLayers = [];
let selectedLayer = 0;
let explodeAmount = 0.65;
let spin = !reducedMotion;
let resizeObserver = null;
let chartObserver = null;

function makeMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.72,
    metalness: options.metalness ?? 0.05,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
    emissive: color,
    emissiveIntensity: options.emissiveIntensity ?? 0.035
  });
}

function disposeObject(object) {
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.filter(Boolean).forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value && value.isTexture) value.dispose();
      });
      material.dispose();
    });
  });
}

function clearModel() {
  for (const object of [...modelRoot.children]) {
    modelRoot.remove(object);
    disposeObject(object);
  }
  currentLayers = [];
}

function addCutFace(group, radius, innerRadius, angle, color, layerIndex, hitTargets) {
  const geometry = innerRadius > 0.001
    ? new THREE.RingGeometry(innerRadius, radius, 96)
    : new THREE.CircleGeometry(radius, 96);

  const material = makeMaterial(color, {
    roughness: 0.92,
    metalness: 0.02,
    emissiveIntensity: 0.08,
    side: THREE.DoubleSide
  });
  const face = new THREE.Mesh(geometry, material);
  const normal = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
  face.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  face.userData.layerIndex = layerIndex;
  group.add(face);
  hitTargets.push(face);
}

function buildEarth() {
  clearModel();

  // A small missing wedge creates the cutaway. The flat annular faces make
  // the boundaries between concentric regions visible in the open section.
  const cutStart = Math.PI * 0.08;
  const cutLength = Math.PI * 1.72;
  const cutAngles = [cutStart, cutStart + cutLength];

  EARTH.layers.forEach((layer, index) => {
    const group = new THREE.Group();
    const nextLayer = EARTH.layers[index + 1];
    const innerRadius = nextLayer ? nextLayer.radius : 0;

    const geometry = new THREE.SphereGeometry(
      layer.radius,
      96,
      64,
      cutStart,
      cutLength,
      0,
      Math.PI
    );

    const material = makeMaterial(layer.color, {
      roughness: index >= 4 ? 0.48 : 0.82,
      metalness: index >= 4 ? 0.18 : 0.025
    });

    const surface = new THREE.Mesh(geometry, material);
    surface.userData.layerIndex = index;
    group.add(surface);

    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 32),
      new THREE.LineBasicMaterial({ color: layer.color, transparent: true, opacity: 0.22 })
    );
    group.add(edge);

    const hitTargets = [surface];

    cutAngles.forEach((angle) => {
      addCutFace(group, layer.radius, innerRadius, angle, layer.color, index, hitTargets);
    });

    if (index === 0) {
      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.025, 64, 48),
        new THREE.MeshBasicMaterial({
          color: 0x66bfff,
          transparent: true,
          opacity: 0.055,
          side: THREE.BackSide,
          depthWrite: false
        })
      );
      group.add(atmosphere);

      textureLoader.load(
        EARTH.texture,
        (texture) => {
          if (!modelRoot.children.includes(group)) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          surface.material.map = texture;
          surface.material.color.set("#ffffff");
          surface.material.needsUpdate = true;
        },
        undefined,
        () => {
          document.querySelector("#model-state").textContent = "MODELO 3D · TEXTURA INDISPONÍVEL";
        }
      );
    }

    const direction = index - (EARTH.layers.length - 1) / 2;
    group.userData.layerIndex = index;
    modelRoot.add(group);

    currentLayers.push({
      group,
      surface,
      layer,
      index,
      direction,
      hitTargets,
      cutFaces: group.children.filter((child) => child.userData.layerIndex === index && child !== surface)
    });
  });

  applyExplode(explodeAmount);
  selectLayer(selectedLayer);
}

function applyExplode(amount) {
  explodeAmount = Math.max(0, Math.min(1, amount));
  const spacing = 0.58 * explodeAmount;

  currentLayers.forEach((record) => {
    record.group.userData.targetY = record.direction * spacing;
  });

  document.querySelector("#explode-value").textContent = Math.round(explodeAmount * 100) + "%";
  document.querySelector("#model-state").textContent = explodeAmount > 0.04
    ? "CAMADAS SEPARADAS"
    : "CAMADAS AGRUPADAS";
  document.querySelector("#toggle-explode").textContent = explodeAmount > 0.04
    ? "Reagrupar camadas"
    : "Explodir camadas";
}

function drawPremChart() {
  const rect = chartCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));

  if (chartCanvas.width !== width || chartCanvas.height !== height) {
    chartCanvas.width = width;
    chartCanvas.height = height;
  }

  const context = chartCanvas.getContext("2d");
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, rect.width, rect.height);

  const left = 43;
  const right = rect.width - 37;
  const top = 18;
  const bottom = rect.height - 31;
  const plotWidth = right - left;
  const plotHeight = bottom - top;

  context.font = "9px 'DM Mono', monospace";
  context.lineWidth = 1;

  for (let step = 0; step <= 4; step += 1) {
    const y = top + (plotHeight / 4) * step;
    context.strokeStyle = "rgba(167,190,226,.12)";
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();

    const value = 14 - step * 3.5;
    context.fillStyle = "#74839d";
    context.textAlign = "right";
    context.fillText(value.toFixed(1), left - 8, y + 3);
    context.textAlign = "left";
    context.fillText(value.toFixed(1), right + 7, y + 3);
  }

  for (let step = 0; step <= 4; step += 1) {
    const x = left + (plotWidth / 4) * step;
    context.strokeStyle = "rgba(167,190,226,.08)";
    context.beginPath();
    context.moveTo(x, top);
    context.lineTo(x, bottom);
    context.stroke();

    context.fillStyle = "#74839d";
    context.textAlign = "center";
    context.fillText(String(Math.round((6371 / 4) * step)), x, bottom + 17);
  }

  function drawSeries(key, color) {
    context.beginPath();
    PREM.forEach((point, index) => {
      const x = left + (point.depth / 6371) * plotWidth;
      const value = point[key];
      const y = bottom - (value / 14) * plotHeight;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.strokeStyle = color;
    context.lineWidth = 2;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.stroke();
  }

  drawSeries("density", "#ffb45f");
  drawSeries("vp", "#74e5ff");

  const depth = EARTH.layers[selectedLayer].midDepth;
  const markerX = left + (depth / 6371) * plotWidth;
  context.setLineDash([4, 4]);
  context.strokeStyle = "rgba(255,255,255,.72)";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(markerX, top);
  context.lineTo(markerX, bottom);
  context.stroke();
  context.setLineDash([]);

  context.fillStyle = "#e9f2ff";
  context.beginPath();
  context.arc(markerX, top + 4, 3, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#74839d";
  context.textAlign = "left";
  context.fillText("g/cm³", 2, 11);
  context.textAlign = "right";
  context.fillText("km/s", rect.width - 1, 11);
  context.textAlign = "center";
  context.fillText("PROFUNDIDADE (KM)", (left + right) / 2, rect.height - 3);
}

function selectLayer(index) {
  if (!currentLayers.length) return;

  selectedLayer = Math.max(0, Math.min(index, EARTH.layers.length - 1));
  const layer = EARTH.layers[selectedLayer];

  document.querySelector("#selected-title").textContent = layer.name;
  document.querySelector("#selected-description").textContent = layer.description;
  document.querySelector("#selected-depth").textContent = layer.depth;
  document.querySelector("#selected-state").textContent = layer.state;
  document.querySelector("#selected-density").textContent = layer.density;

  [...layerList.children].forEach((item, itemIndex) => {
    item.classList.toggle("selected", itemIndex === selectedLayer);
    item.setAttribute("aria-pressed", String(itemIndex === selectedLayer));
  });

  currentLayers.forEach((record, itemIndex) => {
    const active = itemIndex === selectedLayer;
    record.surface.material.emissiveIntensity = active ? 0.2 : 0.025;
    record.surface.material.emissive.set(active ? "#6bbbd4" : record.layer.color);
    record.cutFaces.forEach((face) => {
      face.material.emissiveIntensity = active ? 0.22 : 0.07;
    });
  });

  drawPremChart();
}

function renderLayerList() {
  layerList.replaceChildren();
  document.querySelector("#layer-count").textContent = String(EARTH.layers.length).padStart(2, "0");

  EARTH.layers.forEach((layer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "layer-item";
    button.setAttribute("aria-pressed", "false");

    const swatch = document.createElement("span");
    swatch.className = "layer-swatch";
    swatch.style.background = layer.color;
    swatch.style.color = layer.color;

    const copy = document.createElement("span");
    const title = document.createElement("strong");
    const detail = document.createElement("small");
    title.textContent = layer.name;
    detail.textContent = layer.short;
    copy.append(title, detail);

    const number = document.createElement("span");
    number.className = "layer-index";
    number.textContent = String(index + 1).padStart(2, "0");

    button.append(swatch, copy, number);
    button.addEventListener("click", () => selectLayer(index));
    layerList.append(button);
  });
}

function resizeRenderer() {
  const width = host.clientWidth;
  const height = host.clientHeight;
  if (!width || !height) return;

  camera.aspect = width / height;
  camera.position.z = width < 560 ? 8.1 : 7.2;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  drawPremChart();
}

function resetCamera() {
  camera.position.set(0, 0.3, window.innerWidth < 560 ? 8.1 : 7.2);
  controls.target.set(0, 0, 0);
  controls.update();
}

function animate() {
  requestAnimationFrame(animate);

  if (spin) modelRoot.rotation.y += 0.0009;

  currentLayers.forEach((record) => {
    const targetY = record.group.userData.targetY ?? 0;
    record.group.position.y = THREE.MathUtils.lerp(record.group.position.y, targetY, 0.09);

    if (record.index === 4) {
      record.surface.rotation.y += 0.00012;
    }
  });

  controls.update();
  renderer.render(scene, camera);
}

// Seleção direta de uma superfície ou de uma das faces abertas do corte.
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerStart = null;

canvas.addEventListener("pointerdown", (event) => {
  pointerStart = { x: event.clientX, y: event.clientY };
});

canvas.addEventListener("pointerup", (event) => {
  if (!pointerStart) return;

  const moved = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
  pointerStart = null;
  if (moved > 6) return;

  const bounds = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const targets = currentLayers.flatMap((record) => record.hitTargets);
  const hits = raycaster.intersectObjects(targets, false);
  if (hits.length && Number.isInteger(hits[0].object.userData.layerIndex)) {
    selectLayer(hits[0].object.userData.layerIndex);
  }
});

canvas.addEventListener("pointermove", (event) => {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const targets = currentLayers.flatMap((record) => record.hitTargets);
  canvas.style.cursor = raycaster.intersectObjects(targets, false).length ? "pointer" : "grab";
});

document.querySelector("#explode-range").addEventListener("input", (event) => {
  applyExplode(Number(event.currentTarget.value) / 100);
});

document.querySelector("#toggle-explode").addEventListener("click", () => {
  const next = explodeAmount > 0.04 ? 0 : 1;
  document.querySelector("#explode-range").value = String(Math.round(next * 100));
  applyExplode(next);
});

document.querySelector("#toggle-spin").addEventListener("click", (event) => {
  spin = !spin;
  controls.autoRotate = spin;
  event.currentTarget.textContent = spin ? "Pausar rotação" : "Retomar rotação";
});

document.querySelector("#toggle-labels").addEventListener("click", (event) => {
  const visible = event.currentTarget.getAttribute("aria-pressed") !== "true";
  layerList.hidden = !visible;
  event.currentTarget.setAttribute("aria-pressed", String(visible));
  event.currentTarget.textContent = visible ? "Ocultar lista" : "Mostrar lista";
});

document.querySelector("#reset-camera").addEventListener("click", resetCamera);

controls.addEventListener("start", () => {
  document.querySelector("#model-state").textContent = "CÂMERA EM INTERAÇÃO";
});
controls.addEventListener("end", () => {
  document.querySelector("#model-state").textContent = explodeAmount > 0.04
    ? "CAMADAS SEPARADAS"
    : "CAMADAS AGRUPADAS";
});

renderLayerList();
buildEarth();
resizeRenderer();
animate();
loading.classList.add("hidden");

resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(host);

if (chartCanvas.parentElement) {
  chartObserver = new ResizeObserver(drawPremChart);
  chartObserver.observe(chartCanvas.parentElement);
}

window.addEventListener("beforeunload", () => {
  if (resizeObserver) resizeObserver.disconnect();
  if (chartObserver) chartObserver.disconnect();
  clearModel();
  renderer.dispose();
});