import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const PLANETS = {
  mercury: {
    name:"Mercúrio", index:"01", kind:"PLANETA ROCHOSO", color:"#b4a391",
    summary:"Um pequeno planeta metálico, com núcleo proporcionalmente grande e uma crosta antiga marcada por crateras.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_mercury.jpg",
    layers:[
      {name:"Crosta",short:"Camada externa rochosa",description:"Camada superficial sólida, rica em silicatos e marcada por crateras de impacto.",color:"#a99b8b",radius:.98},
      {name:"Manto silicatado",short:"Silicatos sólidos",description:"Camada rochosa situada entre a crosta e o núcleo metálico.",color:"#b96f48",radius:.73},
      {name:"Núcleo externo",short:"Metal líquido (provável)",description:"Região metálica parcialmente líquida, inferida a partir de dados gravitacionais e magnéticos.",color:"#e58a3d",radius:.49},
      {name:"Núcleo interno",short:"Ferro-níquel sólido",description:"Região central sólida, composta principalmente por ferro e níquel.",color:"#f3d18b",radius:.31}
    ]
  },
  venus: {
    name:"Vênus",index:"02",kind:"PLANETA ROCHOSO",color:"#d8ad78",
    summary:"Sob uma atmosfera extremamente densa, Vênus possui interior rochoso e provavelmente um núcleo metálico.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_venus_surface.jpg",
    layers:[
      {name:"Atmosfera",short:"CO₂ e nuvens de ácido sulfúrico",description:"Atmosfera muito densa, composta principalmente por dióxido de carbono, com nuvens de ácido sulfúrico.",color:"#e5ca92",radius:1.04},
      {name:"Crosta",short:"Superfície basáltica",description:"Camada externa rochosa, com planícies vulcânicas, montanhas e grandes estruturas tectônicas.",color:"#c28b55",radius:.94},
      {name:"Manto",short:"Silicatos sólidos",description:"Grande região de rochas silicatadas que transporta calor do interior para regiões superiores.",color:"#b95e3d",radius:.69},
      {name:"Núcleo metálico",short:"Ferro e níquel",description:"Região central rica em ferro; seu estado físico exato ainda possui incertezas.",color:"#e8b45c",radius:.36}
    ]
  },
  earth: {
    name:"Terra",index:"03",kind:"PLANETA ROCHOSO",color:"#3d8be8",
    summary:"Um planeta diferenciado em crosta, manto e núcleo, com água líquida abundante na superfície.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_earth_daymap.jpg",
    layers:[
      {name:"Crosta",short:"Silicatos sólidos",description:"Camada externa fina e rígida, dividida em crosta continental e oceânica.",color:"#6da8a0",radius:.98},
      {name:"Manto",short:"Rochas sólidas com fluxo lento",description:"Camada espessa de silicatos. Em escalas geológicas, parte do material flui lentamente por convecção.",color:"#c76c43",radius:.76},
      {name:"Núcleo externo",short:"Ferro e níquel líquidos",description:"Camada metálica líquida cujo movimento ajuda a gerar o campo magnético terrestre.",color:"#e9a33d",radius:.48},
      {name:"Núcleo interno",short:"Ferro e níquel sólidos",description:"Esfera central sólida, mantida nesse estado pela enorme pressão do interior terrestre.",color:"#ffe0a0",radius:.28}
    ]
  },
  mars: {
    name:"Marte",index:"04",kind:"PLANETA ROCHOSO",color:"#d27653",
    summary:"O Planeta Vermelho tem crosta basáltica, manto rochoso e núcleo metálico cuja composição ainda é investigada.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_mars.jpg",
    layers:[
      {name:"Crosta",short:"Rochas basálticas",description:"Camada externa sólida, rica em materiais vulcânicos, poeira e minerais alterados pela água.",color:"#c87553",radius:.98},
      {name:"Manto",short:"Silicatos sólidos",description:"Região rochosa interna que preserva pistas sobre a evolução térmica e vulcânica de Marte.",color:"#a84e35",radius:.72},
      {name:"Núcleo",short:"Ferro, níquel e elementos leves",description:"Região central metálica. Dados sísmicos indicam um núcleo líquido rico em ferro e elementos leves.",color:"#e5a14e",radius:.39}
    ]
  },
  jupiter: {
    name:"Júpiter",index:"05",kind:"GIGANTE GASOSO",color:"#c99d7d",
    summary:"Não há uma superfície sólida definida. A pressão cresce com a profundidade e transforma gradualmente o hidrogênio.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_jupiter.jpg",
    layers:[
      {name:"Topo das nuvens",short:"Amônia, água e nuvens",description:"Região atmosférica visível, com faixas, tempestades e nuvens de diferentes composições.",color:"#d9b18d",radius:1},
      {name:"Atmosfera profunda",short:"Hidrogênio e hélio",description:"Gases sob pressão e temperatura crescentes, sem uma fronteira sólida definida.",color:"#b77d5e",radius:.79},
      {name:"Hidrogênio metálico",short:"Hidrogênio sob alta pressão",description:"Em grandes profundidades, o hidrogênio passa a conduzir eletricidade como um metal líquido.",color:"#d68d4e",radius:.55},
      {name:"Núcleo difuso",short:"Elementos pesados misturados",description:"Modelos sugerem uma região central possivelmente diluída, com elementos pesados misturados ao hidrogênio metálico.",color:"#f0c77d",radius:.28}
    ]
  },
  saturn: {
    name:"Saturno",index:"06",kind:"GIGANTE GASOSO",color:"#d9c092",
    summary:"Saturno é composto principalmente por hidrogênio e hélio. Seu interior profundo é dominado por fluidos sob pressões extremas.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_saturn.jpg",
    layers:[
      {name:"Topo das nuvens",short:"Bandas atmosféricas",description:"Camada superior visível, formada por nuvens e névoas em uma atmosfera de hidrogênio e hélio.",color:"#e0c99c",radius:1},
      {name:"Hidrogênio molecular",short:"Fluido de H₂ e He",description:"Envelope profundo de hidrogênio e hélio, progressivamente mais denso e quente.",color:"#bd986b",radius:.79},
      {name:"Hidrogênio metálico",short:"Fluido condutor",description:"Região em que a pressão favorece o comportamento metálico do hidrogênio.",color:"#d58d4f",radius:.55},
      {name:"Núcleo difuso",short:"Materiais pesados",description:"Região central enriquecida em elementos pesados; sua distribuição exata ainda é estudada.",color:"#e9c47e",radius:.3}
    ]
  },
  uranus: {
    name:"Urano",index:"07",kind:"GIGANTE DE GELO",color:"#8bd8df",
    summary:"Urano não possui uma superfície sólida convencional. Seu interior deve conter fluidos quentes e densos ricos em água, amônia e metano.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_uranus.jpg",
    layers:[
      {name:"Atmosfera",short:"Hidrogênio, hélio e metano",description:"Camada gasosa externa; o metano absorve parte da luz vermelha e contribui para a coloração azul-esverdeada.",color:"#9ce4e4",radius:1},
      {name:"Envelope rico em voláteis",short:"Fluidos de água, amônia e metano",description:"Região profunda, quente e densa, composta por misturas de substâncias voláteis em estados físicos complexos.",color:"#398eaa",radius:.72},
      {name:"Região central rochosa",short:"Silicatos e metais",description:"Modelos indicam uma região central mais rica em materiais rochosos e metálicos.",color:"#d58a55",radius:.34}
    ]
  },
  neptune: {
    name:"Netuno",index:"08",kind:"GIGANTE DE GELO",color:"#527ce8",
    summary:"A estrutura de Netuno provavelmente inclui atmosfera de hidrogênio e hélio, um manto rico em voláteis e um interior rochoso.",
    texture:"https://ssi.solarsystemscope.com/textures/download/2k_neptune.jpg",
    layers:[
      {name:"Atmosfera",short:"Hidrogênio, hélio e metano",description:"Camada externa com ventos muito rápidos, nuvens e sistemas de tempestades.",color:"#668ce9",radius:1},
      {name:"Manto de voláteis",short:"Água, amônia e metano",description:"Interior fluido e quente, rico em compostos voláteis sob condições extremas de pressão.",color:"#2781b8",radius:.71},
      {name:"Região central rochosa",short:"Silicatos e metais",description:"Região interna prevista pelos modelos de estrutura, mais rica em materiais rochosos.",color:"#d58b58",radius:.33}
    ]
  }
};

const canvas = document.querySelector("#planet-canvas");
const host = document.querySelector("#canvas-wrap");
const loading = document.querySelector("#loading");
const picker = document.querySelector("#planet-picker");
const layerList = document.querySelector("#layer-list");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0a1221");
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(0, 0.2, 5.6);
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

scene.add(new THREE.AmbientLight(0x9dbbff, 1.25));
const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
keyLight.position.set(-3, 4, 5);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x4e9dff, 18, 20);
rimLight.position.set(3, -1, -3);
scene.add(rimLight);

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
for (let i=0;i<550;i++) {
  const radius = 5 + Math.random()*18;
  const theta = Math.random()*Math.PI*2;
  const phi = Math.acos(2*Math.random()-1);
  starPositions.push(radius*Math.sin(phi)*Math.cos(theta),radius*Math.cos(phi),radius*Math.sin(phi)*Math.sin(theta));
}
starGeometry.setAttribute("position",new THREE.Float32BufferAttribute(starPositions,3));
const stars = new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xb9d7ff,size:.025,transparent:true,opacity:.8}));
scene.add(stars);

const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.minDistance = 2.6;
controls.maxDistance = 9;
controls.enablePan = false;
controls.autoRotate = !reducedMotion;
controls.autoRotateSpeed = .55;

const modelRoot = new THREE.Group();
scene.add(modelRoot);
const textureLoader = new THREE.TextureLoader();
textureLoader.setCrossOrigin("anonymous");
let activeKey = "earth";
let currentLayers = [];
let selectedLayer = 0;
let labelsVisible = true;
let explodeAmount = 0.65;
let spin = !reducedMotion;
let animationFrame = 0;
let resizeObserver;

function makeMaterial(color, options={}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? .72,
    metalness: options.metalness ?? .05,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
    emissive: color,
    emissiveIntensity: options.emissiveIntensity ?? .035
  });
}

function disposeObject(object) {
  object.traverse(child => {
    child.geometry?.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.filter(Boolean).forEach(material => {
      for (const value of Object.values(material)) {
        if (value && value.isTexture) value.dispose();
      }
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

function buildModel(key) {
  clearModel();
  const planet = PLANETS[key];
  const isGasGiant = ["jupiter","saturn"].includes(key);
  const isIceGiant = ["uranus","neptune"].includes(key);

  // A missing longitudinal wedge exposes the concentric internal regions.
  // This is a didactic cutaway, not a physically scaled geological section.
  const cutawayStart = Math.PI * 0.08;
  const cutawayLength = Math.PI * 1.72;

  planet.layers.forEach((layer,index) => {
    const group = new THREE.Group();
    const geometry = new THREE.SphereGeometry(
      layer.radius, 80, 56, cutawayStart, cutawayLength, 0, Math.PI
    );
    const material = makeMaterial(layer.color, {
      roughness: isGasGiant || isIceGiant ? 0.58 : 0.82,
      metalness: index === planet.layers.length - 1 ? 0.2 : 0.025
    });
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    // Add a subtle luminous outline to distinguish adjacent internal regions.
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 28),
      new THREE.LineBasicMaterial({ color: layer.color, transparent: true, opacity: 0.34 })
    );
    group.add(edge);

    if (index === 0 && planet.texture) {
      textureLoader.load(planet.texture, texture => {
        if (activeKey !== key || !modelRoot.children.includes(group)) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        mesh.material.map = texture;
        mesh.material.color.set("#ffffff");
        mesh.material.needsUpdate = true;
      }, undefined, () => {});
    }

    // Atmospheres are represented separately and remain transparent around the cutaway.
    if (index === 0 && !isGasGiant) {
      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(layer.radius * 1.035, 56, 40),
        new THREE.MeshBasicMaterial({
          color: planet.color,
          transparent: true,
          opacity: 0.075,
          side: THREE.BackSide,
          depthWrite: false
        })
      );
      group.add(atmosphere);
    }

    const direction = index - (planet.layers.length - 1) / 2;
    const record = { group, mesh, layer, index, direction, baseRadius: layer.radius, edge };
    group.userData.layerIndex = index;
    modelRoot.add(group);
    currentLayers.push(record);
  });

  applyExplode(explodeAmount);
  selectLayer(Math.min(selectedLayer, planet.layers.length - 1));
}

function applyExplode(amount) {
  explodeAmount = amount;
  const spacing = 1.35 * amount;
  currentLayers.forEach(record => {
    record.group.userData.targetY = record.direction * spacing;
  });
  document.querySelector("#explode-value").textContent = Math.round(amount * 100) + "%";
  document.querySelector("#model-state").textContent = amount > 0.04 ? "CAMADAS SEPARADAS" : "CAMADAS AGRUPADAS";
  document.querySelector("#toggle-explode").textContent = amount > 0.04 ? "Reagrupar camadas" : "Explodir camadas";
}

function selectLayer(index) {
  if (!currentLayers.length) return;
  selectedLayer = Math.max(0,Math.min(index,currentLayers.length-1));
  const layer = PLANETS[activeKey].layers[selectedLayer];
  document.querySelector("#selected-title").textContent = layer.name;
  document.querySelector("#selected-description").textContent = layer.description;
  [...layerList.children].forEach((item,i)=>item.classList.toggle("selected",i===selectedLayer));
  currentLayers.forEach((record, i) => {
    record.mesh.material.emissiveIntensity = i === selectedLayer ? 0.2 : 0.025;
    record.mesh.material.emissive.set(i === selectedLayer ? "#6bbbd4" : record.layer.color);
    record.edge.material.opacity = i === selectedLayer ? 0.8 : 0.28;
  });
}

function renderLayerList(planet) {
  layerList.replaceChildren();
  document.querySelector("#layer-count").textContent = String(planet.layers.length).padStart(2,"0");
  planet.layers.forEach((layer,index)=>{
    const button=document.createElement("button");
    button.type="button";
    button.className="layer-item";
    button.innerHTML='<span class="layer-swatch"></span><span><strong></strong><small></small></span><span class="layer-index"></span>';
    button.querySelector(".layer-swatch").style.background=layer.color;
    button.querySelector(".layer-swatch").style.color=layer.color;
    button.querySelector("strong").textContent=layer.name;
    button.querySelector("small").textContent=layer.short;
    button.querySelector(".layer-index").textContent=String(index+1).padStart(2,"0");
    button.addEventListener("click",()=>selectLayer(index));
    layerList.append(button);
  });
}

function setPlanet(key) {
  if (!PLANETS[key]) return;
  activeKey=key;
  const planet=PLANETS[key];
  document.querySelector("#planet-title").textContent=planet.name;
  document.querySelector("#planet-kind").textContent=planet.kind;
  document.querySelector("#planet-summary").textContent=planet.summary;
  document.querySelector("#planet-number").textContent=planet.index+" / 08";
  document.querySelector("#view-label").textContent=planet.name.toLocaleUpperCase("pt-BR")+" / CORTE ESTRUTURAL";
  document.title="Vista Explodida 3D — "+planet.name+" | ÓRBITA";
  picker.querySelectorAll("button").forEach(button=>button.classList.toggle("active",button.dataset.planet===key));
  renderLayerList(planet);
  selectedLayer=0;
  buildModel(key);
}

function resize() {
  const width=host.clientWidth;
  const height=host.clientHeight;
  if (!width || !height) return;
  camera.aspect=width/height;
  camera.position.z=width<560?6.2:5.6;
  camera.updateProjectionMatrix();
  renderer.setSize(width,height,false);
}
resizeObserver=new ResizeObserver(resize);
resizeObserver.observe(host);
window.addEventListener("beforeunload",()=>resizeObserver.disconnect());

function animate() {
  animationFrame=requestAnimationFrame(animate);
  if (spin) modelRoot.rotation.y += 0.0012;
  for (const record of currentLayers) {
    const targetY = record.group.userData.targetY ?? 0;
    record.group.position.y = THREE.MathUtils.lerp(record.group.position.y, targetY, 0.09);
  }
  controls.update();
  renderer.render(scene,camera);
}
animate();

// Picking a visible shell selects the matching layer in the inspector.
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerStart = null;

canvas.addEventListener("pointerdown", event => {
  pointerStart = { x: event.clientX, y: event.clientY };
});

canvas.addEventListener("pointerup", event => {
  if (!pointerStart) return;
  const moved = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
  pointerStart = null;
  if (moved > 6) return;

  const bounds = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(currentLayers.map(record => record.mesh), false);
  if (hits.length) selectLayer(hits[0].object.parent.userData.layerIndex);
});

canvas.addEventListener("pointermove", event => {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(currentLayers.map(record => record.mesh), false);
  canvas.style.cursor = hits.length ? "pointer" : "grab";
});

picker.addEventListener("click",event=>{
  const button=event.target.closest("[data-planet]");
  if (button) setPlanet(button.dataset.planet);
});

const range=document.querySelector("#explode-range");
range.addEventListener("input",()=>applyExplode(Number(range.value)/100));
document.querySelector("#toggle-explode").addEventListener("click",()=>{
  const next=explodeAmount>.04?0:1;
  range.value=String(Math.round(next*100));
  applyExplode(next);
});
document.querySelector("#toggle-spin").addEventListener("click",event=>{
  spin=!spin;
  controls.autoRotate=spin;
  event.currentTarget.textContent=spin?"Pausar rotação":"Retomar rotação";
});
document.querySelector("#toggle-labels").addEventListener("click",event=>{
  labelsVisible=!labelsVisible;
  layerList.hidden=!labelsVisible;
  event.currentTarget.textContent=labelsVisible?"Ocultar rótulos":"Mostrar rótulos";
  event.currentTarget.setAttribute("aria-pressed",String(labelsVisible));
});
document.querySelector("#reset-camera").addEventListener("click",()=>{
  camera.position.set(0,.2,window.innerWidth<560?6.2:5.6);
  controls.target.set(0,0,0);
  controls.update();
});
controls.addEventListener("start",()=>{document.querySelector("#model-state").textContent="CÂMERA EM INTERAÇÃO";});
controls.addEventListener("end",()=>{document.querySelector("#model-state").textContent=explodeAmount>.04?"CAMADAS SEPARADAS":"CAMADAS AGRUPADAS";});

const params=new URLSearchParams(window.location.search);
const requested=params.get("planet");
setPlanet(PLANETS[requested]?requested:"earth");
resize();
loading.classList.add("hidden");
