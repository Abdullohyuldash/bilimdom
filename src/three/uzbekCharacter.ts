import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CharacterMood } from '../types/game';

export interface CharacterSceneHandle {
  setMood: (mood: CharacterMood) => void;
  triggerWave: () => void;
  dispose: () => void;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDoppiSideTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Velvet black base
  ctx.fillStyle = '#151821';
  ctx.fillRect(0, 0, 256, 128);

  // Subtle woven textile micro-grid
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 256; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }

  // Bold Chust-style white bodom motif centered on the face
  ctx.save();
  ctx.translate(128, 52);
  ctx.rotate(0.22);
  ctx.scale(1.05, 1.05);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.bezierCurveTo(22, -14, 20, 16, 0, 26);
  ctx.bezierCurveTo(-18, 20, -20, -8, 4, -20);
  ctx.quadraticCurveTo(9, -30, 0, -32);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#151821';
  ctx.beginPath();
  ctx.arc(0, 4, 4.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  for (let a = 0; a < 6; a++) {
    const ang = (a / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(ang) * 23, Math.sin(ang) * 23 + 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Lower kungura white arches along the bottom band
  ctx.fillStyle = '#FFFFFF';
  for (let x = 0; x < 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 122);
    ctx.quadraticCurveTo(x + 16, 94, x + 32, 122);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#151821';
  for (let x = 0; x < 256; x += 32) {
    ctx.beginPath();
    ctx.arc(x + 16, 115, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 123, 256, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createChoponTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Authentic Uzbek Bekasam vertical silk-cotton stripe palette
  const stripes: Array<[string, number]> = [
    ['#1B3B5F', 18], // Deep Bukhara indigo
    ['#0F766E', 14], // Samarkand emerald-teal
    ['#FDE68A', 3],  // Fine cream silk thread
    ['#881337', 10], // Rich burgundy crimson
    ['#D97706', 6],  // Warm saffron gold
    ['#0F766E', 16], // Emerald-teal
    ['#F8FAFC', 3],  // Ivory pinstripe
    ['#1E293B', 10], // Deep ink stripe
  ];

  let x = 0;
  let idx = 0;
  while (x < 512) {
    const [color, w] = stripes[idx % stripes.length];
    ctx.fillStyle = color;
    ctx.fillRect(x, 0, w, 512);
    x += w;
    idx++;
  }

  // Subtle horizontal silk weave sheen
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  for (let y = 0; y < 512; y += 6) {
    ctx.fillRect(0, y, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.anisotropy = anisotropy;
  return tex;
}

function createAtlasSashTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#D97706');
  grad.addColorStop(0.25, '#E11D48');
  grad.addColorStop(0.5, '#0D9488');
  grad.addColorStop(0.75, '#F59E0B');
  grad.addColorStop(1, '#D97706');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Classic khan-atlas wavy diamond ikat pattern
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (let x = 16; x < 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 22);
    ctx.lineTo(x + 10, 64);
    ctx.lineTo(x, 106);
    ctx.lineTo(x - 10, 64);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(x, 64, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

function createRugTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm cream & terracotta-turquoise Uzbek suzani medallion rug
  ctx.fillStyle = '#FDF6E9';
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;

  // Outer turquoise ring
  ctx.strokeStyle = '#0D9488';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  // Golden inner ring
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 198, 0, Math.PI * 2);
  ctx.stroke();

  // Geometric petals
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = i % 2 === 0 ? '#0F766E' : '#EA580C';
    ctx.beginPath();
    ctx.moveTo(0, -172);
    ctx.lineTo(18, -124);
    ctx.lineTo(0, -96);
    ctx.lineTo(-18, -124);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Center eight-pointed star medallion
  ctx.fillStyle = '#0D9488';
  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.38)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.14)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function mountUzbekCharacterScene(
  container: HTMLElement,
  initialMood: CharacterMood,
  onReady?: () => void,
): CharacterSceneHandle {
  const isSoftwareGl = detectSoftwareGl();

  const scene = new THREE.Scene();
  const bgColor = new THREE.Color(0xf2f7fd);
  scene.background = bgColor;
  scene.fog = new THREE.Fog(0xf2f7fd, 8, 18);

  const width = Math.max(container.clientWidth, 100);
  const height = Math.max(container.clientHeight, 100);

  const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
  const fitCameraToAspect = (aspect: number) => {
    // Pull back slightly on wide-short mobile viewports so full character + pedestal fit vertically
    const zDist = aspect > 1.25 ? 4.75 + (aspect - 1.25) * 1.15 : 4.75;
    camera.position.set(0, 1.44, Math.min(zDist, 6.0));
    camera.lookAt(0, 0.98, 0);
  };
  fitCameraToAspect(width / height);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRT.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  // Studio 3-point warm/cool lighting
  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xfde6c4, 1.05);
  hemiLight.position.set(0, 8, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.85);
  keyLight.position.set(2.8, 4.5, 3.6);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  keyLight.shadow.camera.left = -2.4;
  keyLight.shadow.camera.right = 2.4;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -1.2;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
  rimLight.position.set(-2.5, 2.8, -3.2);
  scene.add(rimLight);

  // Subtle floor plane blending into fog
  const floorGeo = new THREE.CircleGeometry(14, 32);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xedf3fb,
    roughness: 0.92,
    metalness: 0.0,
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = 0;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Track disposables
  const geometries: THREE.BufferGeometry[] = [floorGeo];
  const materials: THREE.Material[] = [floorMat];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Contact shadow disc under pedestal
  const shadowTex = trackTex(createContactShadowTexture());
  const shadowDiscGeo = trackGeo(new THREE.CircleGeometry(1.18, 32));
  const shadowDiscMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    }),
  );
  const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  scene.add(shadowDisc);

  // Stage Pedestal (Walnut wood base + Uzbek suzani circular rug)
  const stageGroup = new THREE.Group();
  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c4a2d,
      roughness: 0.62,
      metalness: 0.05,
    }),
  );
  const goldTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.25,
      metalness: 0.82,
    }),
  );
  const pedestalBaseGeo = trackGeo(new THREE.CylinderGeometry(0.92, 1.0, 0.1, 8));
  const pedestalBase = new THREE.Mesh(pedestalBaseGeo, woodMat);
  pedestalBase.position.y = 0.05;
  pedestalBase.receiveShadow = true;
  pedestalBase.castShadow = true;
  stageGroup.add(pedestalBase);

  const pedestalRimGeo = trackGeo(new THREE.TorusGeometry(0.92, 0.022, 10, 32));
  const pedestalRim = new THREE.Mesh(pedestalRimGeo, goldTrimMat);
  pedestalRim.rotation.x = Math.PI / 2;
  pedestalRim.position.y = 0.1;
  stageGroup.add(pedestalRim);

  const rugTex = trackTex(createRugTexture(maxAnisotropy));
  const rugGeo = trackGeo(new THREE.CylinderGeometry(0.84, 0.84, 0.024, 32));
  const rugMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: rugTex,
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );
  const rugMesh = new THREE.Mesh(rugGeo, rugMat);
  rugMesh.position.y = 0.115;
  rugMesh.receiveShadow = true;
  stageGroup.add(rugMesh);
  scene.add(stageGroup);

  // =========================================================================
  // COMPOSITE NATIONAL CHARACTER ("DONISHMAND")
  // Pivoted at bottom-center sitting flush on pedestal top (y = 0.127)
  // =========================================================================
  const characterRoot = new THREE.Group();
  characterRoot.position.y = 0.127;
  scene.add(characterRoot);

  // Materials
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf6c9a4,
      roughness: 0.62,
      metalness: 0.02,
    }),
  );
  const choponTex = trackTex(createChoponTexture(maxAnisotropy));
  const choponMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: choponTex,
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.04,
    }),
  );
  const jiyakTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9f1239, // Traditional crimson-burgundy woven jiyak border
      roughness: 0.55,
      metalness: 0.08,
    }),
  );
  const kamzulInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Crisp white traditional shirt
      roughness: 0.75,
      metalness: 0.0,
    }),
  );
  const trouserMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.78,
      metalness: 0.02,
    }),
  );
  const bootMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a1810,
      roughness: 0.38,
      metalness: 0.12,
    }),
  );
  const sashTex = trackTex(createAtlasSashTexture(maxAnisotropy));
  const sashMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: sashTex,
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.12,
    }),
  );
  const doppiSideTex = trackTex(createDoppiSideTexture(maxAnisotropy));
  const doppiSideMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: doppiSideTex,
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.04,
    }),
  );
  const doppiVelvetMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x151821,
      roughness: 0.85,
      metalness: 0.04,
    }),
  );
  const eyeWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.0,
    }),
  );
  const pupilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e1b24,
      roughness: 0.12,
      metalness: 0.1,
    }),
  );
  const hairMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1f1916,
      roughness: 0.76,
      metalness: 0.04,
    }),
  );
  const mouthMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x992f34,
      roughness: 0.45,
      metalness: 0.0,
    }),
  );

  // Body container (for jump & breathing without moving pedestal)
  const bodyBounceGroup = new THREE.Group();
  characterRoot.add(bodyBounceGroup);

  // --- LEGS & BOOTS ---
  const createLeg = (side: -1 | 1) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.16, 0.36, 0);

    const thighGeo = trackGeo(new THREE.CylinderGeometry(0.105, 0.095, 0.28, 16));
    const thigh = new THREE.Mesh(thighGeo, trouserMat);
    thigh.position.y = -0.14;
    thigh.castShadow = true;
    legGroup.add(thigh);

    // Traditional rounded boot
    const bootShaftGeo = trackGeo(new THREE.CylinderGeometry(0.088, 0.085, 0.14, 16));
    const bootShaft = new THREE.Mesh(bootShaftGeo, bootMat);
    bootShaft.position.y = -0.28;
    bootShaft.castShadow = true;
    legGroup.add(bootShaft);

    const bootFootGeo = trackGeo(new THREE.CapsuleGeometry(0.075, 0.1, 8, 14));
    const bootFoot = new THREE.Mesh(bootFootGeo, bootMat);
    bootFoot.rotation.x = Math.PI / 2;
    bootFoot.position.set(0, -0.32, 0.05);
    bootFoot.scale.set(1.05, 1, 0.78);
    bootFoot.castShadow = true;
    legGroup.add(bootFoot);

    return legGroup;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  bodyBounceGroup.add(leftLeg, rightLeg);

  // --- TORSO / CHOPON ROBE ---
  const torsoPivot = new THREE.Group();
  torsoPivot.position.y = 0.34;
  bodyBounceGroup.add(torsoPivot);

  // Flared Chopon via LatheGeometry (clean silhouette)
  const choponProfile = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.37, 0.0),
    new THREE.Vector2(0.35, 0.14),
    new THREE.Vector2(0.28, 0.36),
    new THREE.Vector2(0.31, 0.64),
    new THREE.Vector2(0.23, 0.78),
    new THREE.Vector2(0.11, 0.82),
    new THREE.Vector2(0.0, 0.82),
  ];
  const choponGeo = trackGeo(new THREE.LatheGeometry(choponProfile, 28));
  const choponMesh = new THREE.Mesh(choponGeo, choponMat);
  choponMesh.castShadow = true;
  choponMesh.receiveShadow = true;
  torsoPivot.add(choponMesh);

  // Gold-and-crimson jiyak hem trim ring on bottom of chopon
  const hemGeo = trackGeo(new THREE.TorusGeometry(0.365, 0.02, 8, 32));
  const hemMesh = new THREE.Mesh(hemGeo, jiyakTrimMat);
  hemMesh.rotation.x = Math.PI / 2;
  hemMesh.position.y = 0.025;
  torsoPivot.add(hemMesh);

  // Inner white ko'ylak (traditional tunic) with embroidered collar
  const shirtGeo = trackGeo(new THREE.CylinderGeometry(0.115, 0.165, 0.46, 14, 1, false, -0.65, 1.3));
  const shirtMesh = new THREE.Mesh(shirtGeo, kamzulInnerMat);
  shirtMesh.position.set(0, 0.58, 0.145);
  torsoPivot.add(shirtMesh);

  // Left & Right traditional jiyak front robe trim
  const lapelGeo = trackGeo(new THREE.BoxGeometry(0.048, 0.72, 0.05));
  const leftLapel = new THREE.Mesh(lapelGeo, jiyakTrimMat);
  leftLapel.position.set(-0.082, 0.4, 0.27);
  leftLapel.rotation.z = -0.07;
  leftLapel.rotation.x = -0.08;
  const rightLapel = new THREE.Mesh(lapelGeo, jiyakTrimMat);
  rightLapel.position.set(0.082, 0.4, 0.27);
  rightLapel.rotation.z = 0.07;
  rightLapel.rotation.x = -0.08;
  torsoPivot.add(leftLapel, rightLapel);

  // Traditional Uzbek Belbog' (folded cloth waist sash with knot and hanging tails)
  const sashGeo = trackGeo(new THREE.CylinderGeometry(0.285, 0.298, 0.135, 28));
  const sashMesh = new THREE.Mesh(sashGeo, sashMat);
  sashMesh.position.y = 0.36;
  sashMesh.castShadow = true;
  torsoPivot.add(sashMesh);

  // Folded cloth knot (no metallic buckle)
  const knotGeo = trackGeo(new THREE.SphereGeometry(0.068, 14, 12));
  const knotMesh = new THREE.Mesh(knotGeo, sashMat);
  knotMesh.scale.set(1.25, 0.85, 0.75);
  knotMesh.position.set(-0.05, 0.355, 0.285);
  knotMesh.castShadow = true;
  torsoPivot.add(knotMesh);

  // Two draped cloth sash tails hanging from the knot
  const tailGeo = trackGeo(new THREE.BoxGeometry(0.075, 0.22, 0.025));
  const tailLeft = new THREE.Mesh(tailGeo, sashMat);
  tailLeft.position.set(-0.09, 0.23, 0.295);
  tailLeft.rotation.z = -0.18;
  tailLeft.rotation.x = -0.14;
  tailLeft.castShadow = true;
  const tailRight = new THREE.Mesh(tailGeo, sashMat);
  tailRight.position.set(-0.015, 0.24, 0.305);
  tailRight.rotation.z = 0.16;
  tailRight.rotation.x = -0.16;
  tailRight.castShadow = true;
  torsoPivot.add(tailLeft, tailRight);

  // --- ARTICULATED ARMS & HANDS (Tailored chopon sleeves) ---
  const createArm = (side: -1 | 1) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.29, 0.71, 0);

    // Smooth tailored shoulder joint
    const capGeo = trackGeo(new THREE.SphereGeometry(0.09, 16, 14));
    const capMesh = new THREE.Mesh(capGeo, choponMat);
    capMesh.castShadow = true;
    shoulder.add(capMesh);

    // Upper sleeve
    const upperGeo = trackGeo(new THREE.CylinderGeometry(0.088, 0.11, 0.26, 16));
    const upperMesh = new THREE.Mesh(upperGeo, choponMat);
    upperMesh.position.y = -0.13;
    upperMesh.castShadow = true;
    shoulder.add(upperMesh);

    const elbow = new THREE.Group();
    elbow.position.y = -0.25;
    shoulder.add(elbow);

    // Forearm sleeve
    const foreGeo = trackGeo(new THREE.CylinderGeometry(0.105, 0.09, 0.2, 16));
    const foreMesh = new THREE.Mesh(foreGeo, choponMat);
    foreMesh.position.y = -0.09;
    foreMesh.castShadow = true;
    elbow.add(foreMesh);

    // Gold cuff ring
    const cuffGeo = trackGeo(new THREE.TorusGeometry(0.092, 0.015, 8, 20));
    const cuffMesh = new THREE.Mesh(cuffGeo, goldTrimMat);
    cuffMesh.rotation.x = Math.PI / 2;
    cuffMesh.position.y = -0.185;
    elbow.add(cuffMesh);

    // Friendly rounded hand + thumb
    const palmGeo = trackGeo(new THREE.SphereGeometry(0.075, 16, 14));
    const palmMesh = new THREE.Mesh(palmGeo, skinMat);
    palmMesh.position.y = -0.23;
    palmMesh.scale.set(0.95, 1.12, 0.78);
    palmMesh.castShadow = true;
    elbow.add(palmMesh);

    const thumbGeo = trackGeo(new THREE.CapsuleGeometry(0.022, 0.035, 6, 10));
    const thumbMesh = new THREE.Mesh(thumbGeo, skinMat);
    thumbMesh.position.set(-side * 0.055, -0.22, 0.03);
    thumbMesh.rotation.z = side * 0.6;
    elbow.add(thumbMesh);

    return { shoulder, elbow };
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  torsoPivot.add(leftArm.shoulder, rightArm.shoulder);

  // --- NECK & HEAD ---
  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.1, 0.12, 16));
  const neckMesh = new THREE.Mesh(neckGeo, skinMat);
  neckMesh.position.y = 0.84;
  torsoPivot.add(neckMesh);

  const headPivot = new THREE.Group();
  headPivot.position.y = 0.9;
  torsoPivot.add(headPivot);

  // Rounded friendly childlike head
  const headGeo = trackGeo(new THREE.SphereGeometry(0.32, 28, 24));
  const headMesh = new THREE.Mesh(headGeo, skinMat);
  headMesh.position.y = 0.25;
  headMesh.scale.set(1.03, 0.98, 0.96);
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  // Soft hair rim tucked cleanly high under do'ppi (never covers eyebrows)
  const hairBackGeo = trackGeo(
    new THREE.SphereGeometry(0.324, 24, 18, 0, Math.PI * 2, 0.2, 0.82),
  );
  const hairBack = new THREE.Mesh(hairBackGeo, hairMat);
  hairBack.position.set(0, 0.285, -0.035);
  headPivot.add(hairBack);

  // Ears
  const earGeo = trackGeo(new THREE.SphereGeometry(0.068, 12, 12));
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.position.set(-0.32, 0.21, -0.01);
  leftEar.scale.set(0.55, 1.0, 0.8);
  const rightEar = new THREE.Mesh(earGeo, skinMat);
  rightEar.position.set(0.32, 0.21, -0.01);
  rightEar.scale.set(0.55, 1.0, 0.8);
  headPivot.add(leftEar, rightEar);

  // Nose (lowered proportionally with eyes)
  const noseGeo = trackGeo(new THREE.SphereGeometry(0.04, 12, 12));
  const noseMesh = new THREE.Mesh(noseGeo, skinMat);
  noseMesh.position.set(0, 0.175, 0.312);
  noseMesh.scale.set(1.0, 0.88, 0.85);
  headPivot.add(noseMesh);

  // Expressive Eyes with catchlights (positioned lower on face)
  const createEye = (x: number) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(x, 0.215, 0.27);

    const scleraGeo = trackGeo(new THREE.SphereGeometry(0.056, 16, 16));
    const sclera = new THREE.Mesh(scleraGeo, eyeWhiteMat);
    sclera.scale.set(0.95, 1.12, 0.55);
    eyeGroup.add(sclera);

    const irisGeo = trackGeo(new THREE.SphereGeometry(0.035, 14, 14));
    const iris = new THREE.Mesh(irisGeo, pupilMat);
    iris.position.set(0, 0, 0.024);
    iris.scale.set(1, 1.08, 0.6);
    eyeGroup.add(iris);

    const sparkleGeo = trackGeo(new THREE.SphereGeometry(0.012, 8, 8));
    const sparkle = new THREE.Mesh(sparkleGeo, eyeWhiteMat);
    sparkle.position.set(0.014, 0.016, 0.042);
    eyeGroup.add(sparkle);

    return eyeGroup;
  };

  const leftEye = createEye(-0.115);
  const rightEye = createEye(0.115);
  headPivot.add(leftEye, rightEye);

  // Eyebrows (positioned cleanly below hair rim, well visible)
  const browGeo = trackGeo(new THREE.CapsuleGeometry(0.015, 0.072, 6, 10));
  const leftBrow = new THREE.Mesh(browGeo, hairMat);
  leftBrow.position.set(-0.118, 0.295, 0.282);
  leftBrow.rotation.z = Math.PI / 2;
  const rightBrow = new THREE.Mesh(browGeo, hairMat);
  rightBrow.position.set(0.118, 0.295, 0.282);
  rightBrow.rotation.z = Math.PI / 2;
  headPivot.add(leftBrow, rightBrow);

  // Smile
  const smileGeo = trackGeo(new THREE.TorusGeometry(0.064, 0.013, 10, 20, Math.PI * 0.78));
  const smileMesh = new THREE.Mesh(smileGeo, mouthMat);
  smileMesh.position.set(0, 0.115, 0.282);
  smileMesh.rotation.z = Math.PI + (Math.PI - Math.PI * 0.78) / 2;
  headPivot.add(smileMesh);

  // --- TRADITIONAL SQUARE UZBEK DO'PPI (CHUST SKULLCAP) ---
  const doppiGroup = new THREE.Group();
  doppiGroup.position.set(0, 0.43, -0.015);
  doppiGroup.rotation.x = -0.05;

  // Classic 4-sided square Chust do'ppi crown with centered bodom embroidery on every side
  const doppiBoxGeo = trackGeo(new THREE.BoxGeometry(0.51, 0.135, 0.51));
  const doppiBoxMaterials = [
    doppiSideMat,
    doppiSideMat,
    doppiVelvetMat,
    doppiVelvetMat,
    doppiSideMat,
    doppiSideMat,
  ];
  const doppiCrown = new THREE.Mesh(doppiBoxGeo, doppiBoxMaterials);
  doppiCrown.position.y = 0.075;
  doppiCrown.castShadow = true;
  doppiGroup.add(doppiCrown);

  // Matching square embroidered base band
  const doppiRimGeo = trackGeo(new THREE.BoxGeometry(0.53, 0.032, 0.53));
  const doppiRim = new THREE.Mesh(doppiRimGeo, doppiVelvetMat);
  doppiRim.position.y = 0.008;
  doppiGroup.add(doppiRim);

  headPivot.add(doppiGroup);

  // --- CELEBRATION 3D GOLDEN STARS (visible during happy mood) ---
  const starsGroup = new THREE.Group();
  starsGroup.position.y = 1.25;
  scene.add(starsGroup);

  const starGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
  const starMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.85,
    }),
  );
  const starMeshes: Array<{ mesh: THREE.Mesh; angle: number; radius: number; speed: number; yOff: number }> = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(starGeo, starMat);
    const angle = (i / 8) * Math.PI * 2;
    const radius = 0.72 + (i % 2) * 0.22;
    m.scale.set(0, 0, 0);
    starsGroup.add(m);
    starMeshes.push({
      mesh: m,
      angle,
      radius,
      speed: 1.5 + (i % 3) * 0.45,
      yOff: ((i % 4) - 1.5) * 0.22,
    });
  }

  // --- CURIOUS THINKING ORB RING (subtle glowing accent during curious mood) ---
  const thinkRingGroup = new THREE.Group();
  thinkRingGroup.position.set(0.56, 2.02, 0.15);
  scene.add(thinkRingGroup);

  const dotGeo = trackGeo(new THREE.SphereGeometry(0.042, 12, 12));
  const dotMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.3,
    }),
  );
  const thinkDots: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const d = new THREE.Mesh(dotGeo, dotMat);
    d.position.set(i * 0.11 - 0.11, 0, 0);
    d.scale.set(0, 0, 0);
    thinkRingGroup.add(d);
    thinkDots.push(d);
  }

  // Pre-compile GPU shaders on hardware GPUs
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Animation & State machine
  let currentMood: CharacterMood = initialMood;
  let waveTimer = 0;
  let happyBoost = 0;
  let pointerTargetX = 0;
  let disposed = false;
  let frameId = 0;
  const startTimeMs = performance.now();
  let lastTimeMs = startTimeMs;

  // Smooth kinematic state variables
  let smoothJump = 0;
  let smoothHeadTiltZ = 0;
  let smoothHeadPitchX = 0;
  let smoothHeadYawY = 0;
  let smoothTorsoPitchX = 0;
  let smoothLeftArmZ = -0.22;
  let smoothLeftArmX = -0.05;
  let smoothRightArmZ = 0.22;
  let smoothRightArmX = -0.05;
  let smoothLeftElbowX = -0.25;
  let smoothRightElbowX = -0.25;
  let smoothStarScale = 0;
  let smoothThinkScale = 0;

  const onPointerMove = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerTargetX = THREE.MathUtils.clamp(nx, -1, 1) * 0.22;
  };
  const onPointerLeave = () => {
    pointerTargetX = 0;
  };
  const onPointerDown = () => {
    waveTimer = 1.6;
  };

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);

  const onResize = () => {
    if (disposed) return;
    const w = Math.max(container.clientWidth, 100);
    const h = Math.max(container.clientHeight, 100);
    const aspect = w / h;
    camera.aspect = aspect;
    fitCameraToAspect(aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
  resizeObserver?.observe(container);

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (status === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  };

  let readyNotified = false;

  const tick = () => {
    if (disposed) return;

    const nowMs = performance.now();
    const dt = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
    const t = (nowMs - startTimeMs) / 1000;
    lastTimeMs = nowMs;

    if (waveTimer > 0) waveTimer = Math.max(0, waveTimer - dt);
    if (happyBoost > 0) happyBoost = Math.max(0, happyBoost - dt);

    // Subtle breathing
    const breath = Math.sin(t * 2.2) * 0.012;
    torsoPivot.scale.set(1 + breath * 0.4, 1 + breath, 1 + breath * 0.4);

    // Eye blinking every ~3.4s
    const blinkCycle = t % 3.4;
    const isBlinking = blinkCycle > 3.24;
    const eyeScaleY = isBlinking ? 0.12 : currentMood === 'happy' ? 1.12 : 1.0;
    leftEye.scale.y = THREE.MathUtils.damp(leftEye.scale.y, eyeScaleY, 18, dt);
    rightEye.scale.y = THREE.MathUtils.damp(rightEye.scale.y, eyeScaleY, 18, dt);

    // Target poses per mood (Note: for leftArm at -X, negative rz swings outward; for rightArm at +X, positive rz swings outward)
    let targetJump = 0;
    let targetHeadTiltZ = Math.sin(t * 1.1) * 0.04;
    let targetHeadPitchX = Math.sin(t * 1.6) * 0.03;
    let targetHeadYawY = pointerTargetX + Math.sin(t * 0.75) * 0.14;
    let targetTorsoPitchX = 0;

    let targetLeftArmZ = -0.24 - Math.sin(t * 2.0) * 0.04;
    let targetLeftArmX = -0.06;
    let targetLeftElbowX = -0.28;

    let targetRightArmZ = 0.24 + Math.sin(t * 2.0) * 0.04;
    let targetRightArmX = -0.06;
    let targetRightElbowX = -0.28;

    let targetStarScale = 0;
    let targetThinkScale = 0;

    if (currentMood === 'curious') {
      // Leaning slightly forward, right hand raised toward chin, inquisitive head tilt
      targetHeadTiltZ = 0.2 + Math.sin(t * 1.4) * 0.03;
      targetHeadPitchX = 0.06;
      targetHeadYawY = pointerTargetX * 0.7 + Math.sin(t * 0.9) * 0.1;
      targetTorsoPitchX = 0.06;

      // Right hand raised inward/forward near chin
      targetRightArmZ = -0.18;
      targetRightArmX = -0.92;
      targetRightElbowX = -1.15 + Math.sin(t * 2.1) * 0.05;

      // Left arm resting gently outward
      targetLeftArmZ = -0.28;
      targetLeftArmX = 0.06;
      targetLeftElbowX = -0.35;

      targetThinkScale = 1;
    } else if (currentMood === 'happy') {
      // Joyful bouncing dance & raised outward cheering arms!
      targetJump = Math.abs(Math.sin(t * 5.2)) * 0.18;
      targetHeadTiltZ = Math.sin(t * 5.2) * 0.1;
      targetHeadPitchX = -0.06 + Math.sin(t * 10.4) * 0.04;
      targetHeadYawY = Math.sin(t * 2.6) * 0.15;
      targetTorsoPitchX = -0.04;

      const cheerWave = Math.sin(t * 7.5) * 0.24;
      targetLeftArmZ = -2.25 - cheerWave;
      targetLeftArmX = -0.32;
      targetLeftElbowX = -0.3;

      targetRightArmZ = 2.25 + cheerWave;
      targetRightArmX = -0.32;
      targetRightElbowX = -0.3;

      targetStarScale = 1;
    } else if (currentMood === 'encouraging') {
      // Gentle empathetic nod, warm reassuring hand near heart & welcoming open palm
      targetHeadTiltZ = 0.11;
      targetHeadPitchX = 0.08 + Math.sin(t * 2.6) * 0.07;
      targetHeadYawY = pointerTargetX * 0.5;
      targetTorsoPitchX = 0.04;

      // Right hand gently over heart
      targetRightArmZ = -0.25;
      targetRightArmX = -0.72;
      targetRightElbowX = -1.05;

      // Left arm open welcoming outward gesture
      targetLeftArmZ = -0.62 - Math.sin(t * 2.0) * 0.06;
      targetLeftArmX = -0.45;
      targetLeftElbowX = -0.35;
    } else if (waveTimer > 0) {
      // Friendly high wave when tapped in idle!
      targetJump = Math.abs(Math.sin(t * 6)) * 0.06;
      targetRightArmZ = 2.35 + Math.sin(t * 11) * 0.35;
      targetRightArmX = -0.25;
      targetRightElbowX = -0.35;
    }

    // Exponential damping for fluid, weighty motion
    smoothJump = THREE.MathUtils.damp(smoothJump, targetJump, 10, dt);
    smoothHeadTiltZ = THREE.MathUtils.damp(smoothHeadTiltZ, targetHeadTiltZ, 8, dt);
    smoothHeadPitchX = THREE.MathUtils.damp(smoothHeadPitchX, targetHeadPitchX, 8, dt);
    smoothHeadYawY = THREE.MathUtils.damp(smoothHeadYawY, targetHeadYawY, 8, dt);
    smoothTorsoPitchX = THREE.MathUtils.damp(smoothTorsoPitchX, targetTorsoPitchX, 7, dt);

    smoothLeftArmZ = THREE.MathUtils.damp(smoothLeftArmZ, targetLeftArmZ, 9, dt);
    smoothLeftArmX = THREE.MathUtils.damp(smoothLeftArmX, targetLeftArmX, 9, dt);
    smoothLeftElbowX = THREE.MathUtils.damp(smoothLeftElbowX, targetLeftElbowX, 9, dt);
    smoothRightArmZ = THREE.MathUtils.damp(smoothRightArmZ, targetRightArmZ, 9, dt);
    smoothRightArmX = THREE.MathUtils.damp(smoothRightArmX, targetRightArmX, 9, dt);
    smoothRightElbowX = THREE.MathUtils.damp(smoothRightElbowX, targetRightElbowX, 9, dt);

    smoothStarScale = THREE.MathUtils.damp(smoothStarScale, targetStarScale, 8, dt);
    smoothThinkScale = THREE.MathUtils.damp(smoothThinkScale, targetThinkScale, 8, dt);

    bodyBounceGroup.position.y = smoothJump;
    torsoPivot.rotation.x = smoothTorsoPitchX;
    headPivot.rotation.set(smoothHeadPitchX, smoothHeadYawY, smoothHeadTiltZ);

    leftArm.shoulder.rotation.set(smoothLeftArmX, 0, smoothLeftArmZ);
    leftArm.elbow.rotation.set(smoothLeftElbowX, 0, 0);
    rightArm.shoulder.rotation.set(smoothRightArmX, 0, smoothRightArmZ);
    rightArm.elbow.rotation.set(smoothRightElbowX, 0, 0);

    // Leg subtle bounce symmetry when jumping
    leftLeg.rotation.x = currentMood === 'happy' ? Math.sin(t * 5.2) * 0.15 : 0;
    rightLeg.rotation.x = currentMood === 'happy' ? -Math.sin(t * 5.2) * 0.15 : 0;

    // Eyebrow & smile expression (anchored to lowered face coordinates)
    const browY =
      currentMood === 'happy'
        ? 0.318
        : currentMood === 'curious'
          ? 0.305
          : currentMood === 'encouraging'
            ? 0.292
            : 0.295;
    leftBrow.position.y = THREE.MathUtils.damp(leftBrow.position.y, browY, 10, dt);
    rightBrow.position.y = THREE.MathUtils.damp(
      rightBrow.position.y,
      currentMood === 'curious' ? browY + 0.014 : browY,
      10,
      dt,
    );

    const browTilt =
      currentMood === 'encouraging' ? 0.16 : currentMood === 'happy' ? -0.14 : 0;
    leftBrow.rotation.z = Math.PI / 2 - browTilt;
    rightBrow.rotation.z = Math.PI / 2 + browTilt;

    const smileScale = currentMood === 'happy' ? 1.32 : currentMood === 'curious' ? 0.78 : 1.0;
    smileMesh.scale.set(
      THREE.MathUtils.damp(smileMesh.scale.x, smileScale, 10, dt),
      THREE.MathUtils.damp(smileMesh.scale.y, smileScale, 10, dt),
      1,
    );

    // Orbiting celebration stars
    for (const s of starMeshes) {
      const a = s.angle + t * s.speed;
      s.mesh.position.set(
        Math.cos(a) * s.radius,
        s.yOff + Math.sin(t * 3 + s.angle) * 0.14,
        Math.sin(a) * s.radius,
      );
      s.mesh.rotation.y = t * 2.5;
      s.mesh.rotation.x = t * 1.7;
      s.mesh.scale.setScalar(smoothStarScale);
    }

    // Thinking dots animation
    thinkDots.forEach((d, idx) => {
      const bob = Math.sin(t * 4.5 + idx * 0.9) * 0.045;
      d.position.y = bob;
      d.scale.setScalar(smoothThinkScale);
    });

    // Subtle pedestal shadow pulse on jump
    const shadowScale = 1 - smoothJump * 0.65;
    shadowDisc.scale.setScalar(shadowScale);

    renderer.render(scene, camera);

    if (!readyNotified) {
      readyNotified = true;
      onReady?.();
    }

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  };

  tick();

  return {
    setMood: (mood: CharacterMood) => {
      currentMood = mood;
      if (mood === 'happy') {
        happyBoost = 1.5;
      }
    },
    triggerWave: () => {
      waveTimer = 1.6;
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
