// LingoCode 3D — Bright Sunlit Floating Sky-Island World & 3D Robot Arena
import * as THREE from '/vendor/three/three.module.js';
import { LEVELS, WORLD_VOCAB_OBJECTS, ROBOT_GRIDS } from './data.js';

function makeGrassTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#55d86e');
  grad.addColorStop(0.5, '#3fd16a');
  grad.addColorStop(1, '#4ade80');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  // Soft meadow patches
  for (let i = 0; i < 48; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(134,239,172,0.32)' : 'rgba(22,163,74,0.2)';
    ctx.beginPath();
    ctx.ellipse(Math.random() * 512, Math.random() * 512, 24 + Math.random() * 44, 18 + Math.random() * 32, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Crisp grass blades
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = i % 4 === 0 ? '#15803d' : i % 3 === 0 ? '#86efac' : '#22c55e';
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillRect(x, y, 2 + Math.random() * 3, 6 + Math.random() * 6);
  }
  // Tiny sunlit daisy & wildflower specks
  const flowerColors = ['#ffffff', '#fef08a', '#fda4af', '#bae6fd'];
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = flowerColors[i % flowerColors.length];
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.beginPath();
    ctx.arc(x, y, 2.2 + Math.random() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRockTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#92623a';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 22) {
    ctx.fillStyle = y % 44 === 0 ? '#7c4f2b' : '#a67449';
    ctx.fillRect(0, y, 256, 16 + Math.random() * 8);
  }
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(69,26,3,0.22)' : 'rgba(253,230,138,0.14)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 12 + Math.random() * 22, 4 + Math.random() * 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 4;
  for (let y = 0; y < 256; y += 42) {
    const off = (Math.floor(y / 42) % 2) * 24;
    for (let x = -24; x < 280; x += 48) {
      const shade = 232 + Math.floor(Math.random() * 20);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${Math.min(255, shade + 6)})`;
      ctx.beginPath();
      ctx.roundRect(x + off + 3, y + 3, 42, 36, 7);
      ctx.fill();
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTextSprite(text, bgColor = 'rgba(15,23,42,0.85)', textColor = '#ffffff', fontSize = 34) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 84, 24);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.font = `bold ${fontSize}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textColor;
  ctx.fillText(text, 256, 56);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(5.4, 1.18, 1);
  return sprite;
}

export class World3D {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.cb = callbacks;
    this.keys = {};
    this.virtualInput = { x: 0, z: 0 };
    this.time = 0;
    this.mode = 'title'; // 'title' | 'explore' | 'robot'
    this.camYaw = 0;
    this.camPitch = 0.34;
    this.dragging = false;
    this.lastPointer = { x: 0, y: 0 };

    this.playerPos = new THREE.Vector3(0, 0, 14);
    this.playerVelY = 0;
    this.playerYaw = Math.PI;
    this.grounded = true;

    this.portals = new Map();
    this.portalRoot = new THREE.Group();
    this.vocabMarkers = [];
    this.coins = [];
    this.clouds = [];
    this.particles = [];
    this.clickableMeshes = [];
    this.portalHits = [];
    this.nearbyTarget = null;
    this.trackLevels = [];

    this.robotStars = [];
    this.robotObstacles = [];
    this.activeRobotGrid = ROBOT_GRIDS.basic;
    this.robotPos = { x: 0, z: 4, dir: 0 };
    this.robotTargetWorld = new THREE.Vector3();
    this.robotAnimQueue = [];
    this.robotStepTimer = 0;
    this.robotOrigin = new THREE.Vector3(0, 0.25, -26);
    this.tileSize = 1.75;

    this.completedSet = new Set();
    this.equipped = { hat: 'hat_none', aura: 'aura_none', cape: false };

    this.initRenderer();
    this.initLightsAndSky();
    this.initIslands();
    this.initDecor();
    this.initPortals();
    this.initVocabObjects();
    this.initCoins();
    this.initRobotArena();
    this.initPlayer();
    this.initAriaBot();
    this.bindEvents();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xcbe9ff, 0.0095);

    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 260);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.smokePuffs = [];
    this.butterflies = [];
    this.lanternGlows = [];
  }

  initLightsAndSky() {
    // Daytime gradient sky dome
    const skyGeo = new THREE.SphereGeometry(150, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        topColor: { value: new THREE.Color(0x2563eb) },
        midColor: { value: new THREE.Color(0x7dd3fc) },
        bottomColor: { value: new THREE.Color(0xfef3c7) }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.15, 0.22, h));
          col = mix(col, topColor, smoothstep(0.18, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));

    // Glowing Sun disc
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(7, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff7b8 })
    );
    sun.position.set(55, 62, -70);
    this.scene.add(sun);

    const sunHalo = new THREE.Mesh(
      new THREE.SphereGeometry(12, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.28 })
    );
    sunHalo.position.copy(sun.position);
    this.scene.add(sunHalo);

    // Hemisphere + Sunlight with soft shadows
    const hemi = new THREE.HemisphereLight(0xbfe8ff, 0xfbbf24, 0.95);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xfff6dc, 2.0);
    dir.position.set(32, 48, 26);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    dir.shadow.camera.near = 5;
    dir.shadow.camera.far = 140;
    const d = 46;
    dir.shadow.camera.left = -d;
    dir.shadow.camera.right = d;
    dir.shadow.camera.top = d;
    dir.shadow.camera.bottom = -d;
    dir.shadow.bias = -0.0005;
    this.scene.add(dir);

    // Fluffy drifting clouds
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0 });
    for (let i = 0; i < 16; i++) {
      const g = new THREE.Group();
      const puffs = 3 + (i % 3);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(2.2 + Math.random() * 2.2, 10, 10), cloudMat);
        m.position.set((p - 1.2) * 2.8, Math.random() * 0.9, (Math.random() - 0.5) * 1.4);
        m.scale.set(1.2, 0.72, 1.0);
        g.add(m);
      }
      g.position.set((Math.random() - 0.5) * 130, 18 + Math.random() * 22, -65 + Math.random() * 110);
      g.userData.speed = 0.4 + Math.random() * 0.8;
      this.clouds.push(g);
      this.scene.add(g);
    }
  }

  initIslands() {
    const grassTex = makeGrassTexture();
    const rockTex = makeRockTexture();
    const stoneTex = makeStoneTexture();
    const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85, metalness: 0.02 });
    const earthMat = new THREE.MeshStandardMaterial({ map: rockTex, roughness: 0.94 });
    const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.62, metalness: 0.08 });

    // Main Sky Island with lush beveled rim
    const mainTop = new THREE.Mesh(new THREE.CylinderGeometry(28.5, 27.6, 1.8, 48), grassMat);
    mainTop.position.set(0, -0.9, 6);
    mainTop.receiveShadow = true;
    this.scene.add(mainTop);

    const rimTrim = new THREE.Mesh(
      new THREE.TorusGeometry(27.9, 0.55, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.9 })
    );
    rimTrim.rotation.x = Math.PI / 2;
    rimTrim.position.set(0, -0.15, 6);
    this.scene.add(rimTrim);

    const mainBase = new THREE.Mesh(new THREE.ConeGeometry(27.2, 18, 16), earthMat);
    mainBase.rotation.x = Math.PI;
    mainBase.position.set(0, -10.6, 6);
    this.scene.add(mainBase);

    // Sparkling Water Pond + Cascading Waterfall off the West Edge (clear of L1 portal!)
    this.pondMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.5, 28),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3, roughness: 0.08, metalness: 0.65, transparent: true, opacity: 0.86 })
    );
    this.pondMesh.rotation.x = -Math.PI / 2;
    this.pondMesh.position.set(-20.5, 0.08, 20.5);
    this.scene.add(this.pondMesh);

    const pondRim = new THREE.Mesh(
      new THREE.RingGeometry(3.35, 3.9, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75, side: THREE.DoubleSide })
    );
    pondRim.rotation.x = -Math.PI / 2;
    pondRim.position.set(-20.5, 0.09, 20.5);
    this.scene.add(pondRim);

    this.waterfall = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 14, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 0.35, transparent: true, opacity: 0.76, roughness: 0.1 })
    );
    this.waterfall.position.set(-24.8, -6.8, 20.5);
    this.waterfall.rotation.z = 0.08;
    this.scene.add(this.waterfall);

    // Central Stone Plaza
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.28, 28), stoneMat);
    plaza.position.set(0, 0.05, 8);
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    // Compass Star inlay on plaza
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 6.2, 36),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.21, 8);
    this.scene.add(ring);

    // Stone paths leading to portals
    const pathMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.78 });
    const createPath = (x1, z1, x2, z2, width = 3.2) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.18, len), pathMat);
      mesh.position.set((x1 + x2) / 2, 0.04, (z1 + z2) / 2);
      mesh.rotation.y = Math.atan2(dx, dz);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    };
    createPath(0, 8, -16, 12);
    createPath(0, 8, 16, 12);
    createPath(0, 8, -18, -8);
    createPath(0, 8, 18, -8);
    createPath(0, 8, 0, -22, 4.2);

    // Temple Sky Island (North, Level 6)
    const templeTop = new THREE.Mesh(new THREE.CylinderGeometry(11, 10.5, 1.4, 24), stoneMat);
    templeTop.position.set(0, -0.7, -36);
    templeTop.receiveShadow = true;
    this.scene.add(templeTop);

    const templeBase = new THREE.Mesh(new THREE.ConeGeometry(10, 9, 10), earthMat);
    templeBase.rotation.x = Math.PI;
    templeBase.position.set(0, -5.8, -36);
    this.scene.add(templeBase);

    // Glowing Bridge connecting Robot Arena -> Temple
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.35, 11),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.3 })
    );
    bridge.position.set(0, -0.05, -28.5);
    bridge.receiveShadow = true;
    this.scene.add(bridge);

    // Decorative smaller floating mini-islets
    const islets = [
      { x: -38, y: -3, z: -14, r: 5.5 },
      { x: 38, y: -1, z: -10, r: 6 },
      { x: -32, y: 4, z: -32, r: 4.5 },
      { x: 32, y: 3, z: -30, r: 4.5 }
    ];
    islets.forEach(it => {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(it.r, it.r * 0.9, 1.1, 14), grassMat);
      top.position.set(it.x, it.y, it.z);
      this.scene.add(top);
      const bot = new THREE.Mesh(new THREE.ConeGeometry(it.r * 0.85, it.r * 1.4, 8), earthMat);
      bot.rotation.x = Math.PI;
      bot.position.set(it.x, it.y - it.r * 0.7 - 0.5, it.z);
      this.scene.add(bot);
      this.addTree(it.x, it.y + 0.55, it.z, 0.95);
    });
  }

  addTree(x, y, z, scale = 1, blossom = false) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.42, 2.5, 10),
      new THREE.MeshStandardMaterial({ color: 0x7c4a26, roughness: 0.92 })
    );
    trunk.position.y = 1.25;
    trunk.castShadow = true;
    g.add(trunk);

    // Lush Studio-Ghibli style rounded multi-puff canopy!
    const palette = blossom
      ? [0xf9a8d4, 0xfbcfe8, 0xf472b6]
      : [0x16a34a, 0x22c55e, 0x4ade80];
    const puffs = [
      { p: [0, 3.2, 0], r: 1.55, c: palette[0] },
      { p: [0.95, 2.75, 0.35], r: 1.05, c: palette[1] },
      { p: [-0.9, 2.85, -0.25], r: 1.0, c: palette[1] },
      { p: [0.1, 4.1, -0.15], r: 1.15, c: palette[2] },
      { p: [-0.45, 2.75, 0.75], r: 0.9, c: palette[0] }
    ];
    puffs.forEach(pf => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(pf.r, 12, 10),
        new THREE.MeshStandardMaterial({ color: pf.c, roughness: 0.82 })
      );
      m.position.set(pf.p[0], pf.p[1], pf.p[2]);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    });

    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    this.scene.add(g);
  }

  addLantern(x, z) {
    const g = new THREE.Group();
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 2.6, 8),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 })
    );
    post.position.y = 1.3;
    post.castShadow = true;
    g.add(post);

    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 1),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    orb.position.y = 2.75;
    g.add(orb);
    this.lanternGlows.push(orb);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.25, 6),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    cap.position.y = 3.05;
    g.add(cap);
    g.position.set(x, 0, z);
    this.scene.add(g);
  }

  buildSupercar() {
    const g = new THREE.Group();
    const paint = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.9, roughness: 0.14 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.12 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.08, transparent: true, opacity: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.18 });

    // Lower chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.62, 4.7), paint);
    body.position.y = 0.62;
    body.castShadow = true;
    g.add(body);

    // Aerodynamic cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.56, 2.35), glass);
    cabin.position.set(0, 1.15, -0.2);
    cabin.castShadow = true;
    g.add(cabin);

    // Roof cap
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.12, 1.8), paint);
    roof.position.set(0, 1.44, -0.28);
    g.add(roof);

    // Rear GT spoiler
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 0.36), paint);
    spoiler.position.set(0, 1.18, -2.18);
    g.add(spoiler);
    [-0.65, 0.65].forEach(sx => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.16), chrome);
      strut.position.set(sx, 1.02, -2.12);
      g.add(strut);
    });

    // Chrome front grille strip + glowing LED headlights + crimson taillights
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 0.06), chrome);
    grille.position.set(0, 0.55, 2.36);
    g.add(grille);

    const headMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    [-0.75, 0.75].forEach(x => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.08), headMat);
      hl.position.set(x, 0.72, 2.36);
      g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.12, 0.08), tailMat);
      tl.position.set(x, 0.76, -2.36);
      g.add(tl);
    });

    // 4 alloy wheels with gold rims
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 });
    [[-1.08, 1.42], [1.08, 1.42], [-1.08, -1.42], [1.08, -1.42]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 18), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.38, wz);
      wheel.castShadow = true;
      g.add(wheel);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 12), rimMat);
      rim.rotation.z = Math.PI / 2;
      rim.position.set(wx, 0.38, wz);
      g.add(rim);
    });
    return g;
  }

  buildLuxuryVilla() {
    const g = new THREE.Group();
    const whiteWall = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.08 });
    const darkMarble = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.35 });
    const glassRail = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45, roughness: 0.1, metalness: 0.6, side: THREE.DoubleSide });
    const warmGlow = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    // Ground floor luxury hall
    const lower = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.9, 4.4), whiteWall);
    lower.position.y = 1.45;
    lower.castShadow = true;
    lower.receiveShadow = true;
    g.add(lower);

    // Panoramic dark glass wall
    const winWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.2, 0.14), darkMarble);
    winWall.position.set(0, 1.35, 2.22);
    g.add(winWall);

    // Warm recessed doorway
    const doorGlow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.18), warmGlow);
    doorGlow.position.set(0, 1.0, 2.24);
    g.add(doorGlow);

    // Floating cantilevered 2nd floor terrace + roof
    const midSlab = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.32, 5.2), whiteWall);
    midSlab.position.set(0, 3.0, 0.3);
    midSlab.castShadow = true;
    g.add(midSlab);

    const upper = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.4, 3.6), whiteWall);
    upper.position.set(-0.9, 4.3, -0.2);
    upper.castShadow = true;
    g.add(upper);

    const upperGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.8, 0.14), darkMarble);
    upperGlass.position.set(-0.9, 4.2, 1.62);
    g.add(upperGlass);

    const topRoof = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.28, 4.4), darkMarble);
    topRoof.position.set(-0.9, 5.6, -0.1);
    g.add(topRoof);

    // Glass balcony railing
    const rail = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.9, 0.08), glassRail);
    rail.position.set(0, 3.6, 2.82);
    g.add(rail);

    // Warm gold LED balcony strip
    const led = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.08, 0.1), warmGlow);
    led.position.set(0, 3.16, 2.86);
    g.add(led);
    return g;
  }

  buildLuxuryYacht() {
    const g = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.35, roughness: 0.2 });
    const teakMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
    const darkGlass = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.12 });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.6, 13), hullMat);
    hull.position.y = 0.8;
    g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(3.68, 5.0, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1, 1, 0.44);
    bow.position.set(0, 0.8, 9.0);
    g.add(bow);

    // Orange teak sun-deck cushion (just like the reference reel!)
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 3.8), teakMat);
    cushion.position.set(0, 1.72, 4.0);
    g.add(cushion);

    // Sleek cabin bridge
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.9, 5.2), hullMat);
    cabin.position.set(0, 2.5, -1.6);
    g.add(cabin);
    const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.8, 3.2), darkGlass);
    bridgeWin.position.set(0, 2.75, -0.8);
    g.add(bridgeWin);
    return g;
  }

  addCrystalCluster(x, z, color = 0x38bdf8) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, roughness: 0.15, metalness: 0.35 });
    for (let i = 0; i < 4; i++) {
      const h = 0.7 + Math.random() * 0.85;
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), mat);
      m.scale.set(0.65, h * 1.4, 0.65);
      m.position.set((Math.random() - 0.5) * 0.7, h * 0.55, (Math.random() - 0.5) * 0.7);
      m.rotation.set((Math.random() - 0.5) * 0.35, Math.random() * 2, (Math.random() - 0.5) * 0.35);
      g.add(m);
    }
    g.position.set(x, 0, z);
    this.scene.add(g);
  }

  initDecor() {
    // Lush green & cherry-blossom sakura trees framing the sky island!
    const treeCoords = [
      [-9, 20, true], [-22, 16, false], [-23, 2, true], [-14, -17, false],
      [22, 18, true], [23, 3, false], [14, -17, true], [-6, -24, false], [6, -24, true],
      [-18, 22, false], [18, 24, false]
    ];
    treeCoords.forEach(([x, z, blossom], i) => this.addTree(x, 0, z, 0.92 + (i % 3) * 0.18, blossom));

    // Glowing pathway lanterns & crystal clusters
    [[-4.5, 4], [4.5, 4], [-3.2, -11], [3.2, -11], [-3.2, -26], [3.2, -26]].forEach(([x, z]) => this.addLantern(x, z));
    this.addCrystalCluster(-11, 14, 0x38bdf8);
    this.addCrystalCluster(13, 15, 0xa855f7);
    this.addCrystalCluster(-13, -12, 0xfacc15);
    this.addCrystalCluster(13, -12, 0x22d3ee);

    // Distant floating sky archipelago silhouettes for vast cinematic depth!
    const archMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.95, transparent: true, opacity: 0.72 });
    const archTopMat = new THREE.MeshStandardMaterial({ color: 0x86efac, roughness: 0.9, transparent: true, opacity: 0.72 });
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + 0.3;
      const dist = 76 + (i % 3) * 14;
      const rx = Math.cos(ang) * dist;
      const rz = Math.sin(ang) * dist - 6;
      const ry = -12 + (i % 4) * 6;
      const rad = 6 + (i % 3) * 3.5;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(rad, rad * 2.1, 7), archMat);
      peak.rotation.x = Math.PI;
      peak.position.set(rx, ry, rz);
      this.scene.add(peak);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 0.92, 1.2, 8), archTopMat);
      cap.position.set(rx, ry + rad * 1.05, rz);
      this.scene.add(cap);
    }

    // Animated drifting butterflies / fireflies!
    const bColors = [0xfef08a, 0xf472b6, 0x7dd3fc, 0xffffff];
    for (let i = 0; i < 12; i++) {
      const bm = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16, 0),
        new THREE.MeshBasicMaterial({ color: bColors[i % bColors.length] })
      );
      bm.scale.set(1.8, 0.4, 1.1);
      const ang = Math.random() * Math.PI * 2;
      const rad = 6 + Math.random() * 14;
      bm.position.set(Math.cos(ang) * rad, 2.2 + Math.random() * 3.2, 4 + Math.sin(ang) * rad);
      bm.userData = { baseAngle: ang, rad, speed: 0.25 + Math.random() * 0.35, phase: Math.random() * 6, baseY: bm.position.y };
      this.butterflies.push(bm);
      this.scene.add(bm);
    }

    // Rotating Sky Windmill on East Floating Islet!
    const millTower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 1.1, 5.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 })
    );
    millTower.position.set(38, 1.6, -10);
    this.scene.add(millTower);
    this.windmillBlades = new THREE.Group();
    this.windmillBlades.position.set(38, 3.6, -9.1);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.4, 0.08), bladeMat);
      b.position.y = 1.7;
      const pivot = new THREE.Group();
      pivot.rotation.z = (i * Math.PI) / 2;
      pivot.add(b);
      this.windmillBlades.add(pivot);
    }
    this.scene.add(this.windmillBlades);

    // Sparkling Mediterranean Ocean horizon far below the luxury sky resort!
    const oceanGeo = new THREE.CircleGeometry(140, 48);
    this.oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.28,
      metalness: 0.72,
      roughness: 0.14
    });
    this.oceanPlane = new THREE.Mesh(oceanGeo, this.oceanMat);
    this.oceanPlane.rotation.x = -Math.PI / 2;
    this.oceanPlane.position.y = -11.5;
    this.scene.add(this.oceanPlane);

    // Luxury White & Orange Teak Yacht cruising gently near the island!
    this.luxuryYacht = this.buildLuxuryYacht();
    this.luxuryYacht.position.set(-38, -10.8, 28);
    this.luxuryYacht.rotation.y = 0.65;
    this.scene.add(this.luxuryYacht);

    // Sleek Matte-Black & Chrome 3D Supercar parked by the Marble Plaza!
    this.supercar = this.buildSupercar();
    this.supercar.position.set(11.5, 0.12, 12.5);
    this.supercar.rotation.y = -0.62;
    this.scene.add(this.supercar);

    // Modern White Glass-Balcony Luxury Villa (replaces old basic box house!)
    const house = this.buildLuxuryVilla();
    house.position.set(14, 0, 21);
    house.rotation.y = -0.45;
    this.scene.add(house);

    // Sun Statue Monument near (0, 22)
    const sunPed = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.5, 1.4, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    sunPed.position.set(0, 0.7, 22);
    sunPed.castShadow = true;
    this.scene.add(sunPed);

    this.sunStatueOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 1),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.2 })
    );
    this.sunStatueOrb.position.set(0, 2.75, 22);
    this.scene.add(this.sunStatueOrb);

    // Floating Magic Book Pedestal near (-8, 4)
    const bookPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.9, 1.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.5 })
    );
    bookPed.position.set(-8, 0.6, 4);
    this.scene.add(bookPed);
    this.magicBook = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.22, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x4c1d95, emissiveIntensity: 0.35 })
    );
    this.magicBook.position.set(-8, 1.9, 4);
    this.scene.add(this.magicBook);

    // Friendly Helper Bot decor near (10, -2)
    this.decorBot = this.buildRobotMesh(0x06b6d4);
    this.decorBot.position.set(10, 0, -2);
    this.decorBot.rotation.y = -0.8;
    this.scene.add(this.decorBot);

    // Golden Temple of Mastery at (0, 0, -36)
    const temple = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.28 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 6.2, 12), whiteMat);
      col.position.set(Math.cos(a) * 4.2, 3.1, Math.sin(a) * 4.2);
      col.castShadow = true;
      temple.add(col);
    }
    const templeRoof = new THREE.Mesh(new THREE.ConeGeometry(6.8, 3.4, 4), goldMat);
    templeRoof.rotation.y = Math.PI / 4;
    templeRoof.position.y = 7.7;
    templeRoof.castShadow = true;
    temple.add(templeRoof);
    temple.position.set(0, 0, -39);
    this.scene.add(temple);

    // Ambient floating sparkles
    const spGeo = new THREE.BufferGeometry();
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = 1 + Math.random() * 14;
      pos[i * 3 + 2] = -40 + Math.random() * 68;
    }
    spGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.sparkles = new THREE.Points(
      spGeo,
      new THREE.PointsMaterial({ color: 0xfef08a, size: 0.35, transparent: true, opacity: 0.8 })
    );
    this.scene.add(this.sparkles);
  }

  initPortals() {
    this.scene.add(this.portalRoot);
    this.setTrackPortals(LEVELS, [], 1);
  }

  getPortalPosition(idx, total) {
    // Final boss/graduation level always crowns the Golden Temple at North!
    if (idx === total - 1) return { x: 0, z: -36 };
    // Smooth double-ring spiral/arc so even 30 portals sit cleanly on the sky island!
    const side = idx % 2 === 0 ? -1 : 1;
    const pairIdx = Math.floor(idx / 2);
    const totalPairs = Math.max(1, Math.ceil((total - 1) / 2));
    if (total > 20 && pairIdx >= 10) {
      const innerIdx = pairIdx - 10;
      const z = 14 - innerIdx * 6.4;
      const x = side * 9.5;
      return { x, z };
    }
    const maxOuter = Math.min(totalPairs, 10);
    const z = 17 - (pairIdx / Math.max(1, maxOuter - 1)) * 34;
    const x = side * (17.5 - (pairIdx / Math.max(1, maxOuter - 1)) * 5.2);
    return { x, z };
  }

  setTrackPortals(levels, completedIds = [], unlockedMax = 1) {
    // Clean old portal objects & hit targets
    while (this.portalRoot.children.length > 0) {
      this.portalRoot.remove(this.portalRoot.children[0]);
    }
    this.clickableMeshes = this.clickableMeshes.filter(m => m.userData?.type !== 'portal');
    this.portals.clear();
    this.completedSet = new Set(completedIds);

    this.trackLevels = levels.map((lvl, idx) => {
      const pos = lvl.position || this.getPortalPosition(idx, levels.length);
      return { ...lvl, _pos: pos, _num: lvl.num || (idx + 1) };
    });

    this.trackLevels.forEach(lvl => {
      const pos = lvl._pos;
      const done = this.completedSet.has(lvl.id);
      const locked = lvl._num > unlockedMax && !done;
      const visualColor = done ? 0xfacc15 : locked ? 0x64748b : lvl.color;

      const group = new THREE.Group();
      group.position.set(pos.x, 0, pos.z);

      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.05, 0.4, 24),
        new THREE.MeshStandardMaterial({ color: done ? 0xfef9c3 : 0xf8fafc, roughness: 0.5 })
      );
      ped.position.y = 0.2;
      ped.receiveShadow = true;
      group.add(ped);

      const ringMat = new THREE.MeshStandardMaterial({
        color: visualColor,
        emissive: visualColor,
        emissiveIntensity: locked ? 0.12 : done ? 0.8 : 0.65,
        metalness: 0.35,
        roughness: 0.25
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.18, 12, 32), ringMat);
      ring.position.y = 2.15;
      ring.castShadow = true;
      group.add(ring);

      const discMat = new THREE.MeshBasicMaterial({
        color: visualColor,
        transparent: true,
        opacity: locked ? 0.12 : 0.32,
        side: THREE.DoubleSide
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1.42, 24), discMat);
      disc.position.y = 2.15;
      group.add(disc);

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 1.0, 15, 10, 1, true),
        new THREE.MeshBasicMaterial({
          color: visualColor,
          transparent: true,
          opacity: locked ? 0.03 : done ? 0.24 : 0.14,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      beam.position.y = 8;
      group.add(beam);

      const prefix = done ? '✓ ' : locked ? '🔒 ' : '';
      const label = makeTextSprite(`${prefix}L${lvl._num}: ${lvl.title}`, locked ? 'rgba(30,41,59,0.72)' : 'rgba(15,23,42,0.9)', locked ? '#cbd5e1' : '#ffffff', 25);
      label.position.set(0, 4.6, 0);
      label.scale.set(4.8, 1.04, 1);
      group.add(label);

      const hit = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 2.1, 4.6, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.y = 2.3;
      hit.userData = { type: 'portal', levelId: lvl.id };
      group.add(hit);
      this.clickableMeshes.push(hit);

      this.portalRoot.add(group);
      this.portals.set(lvl.id, { group, ring, disc, beam, ringMat, discMat, label, lvl });
    });
  }

  initVocabObjects() {
    WORLD_VOCAB_OBJECTS.forEach(obj => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 1.7, 28),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(obj.x, 0.16, obj.z);
      this.scene.add(ring);

      const hit = new THREE.Mesh(
        new THREE.CylinderGeometry(1.9, 1.9, 3.6, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(obj.x, 1.8, obj.z);
      hit.userData = { type: 'vocab', vocabKey: obj.vocabKey, label: obj.label };
      this.scene.add(hit);
      this.clickableMeshes.push(hit);

      this.vocabMarkers.push({ ...obj, ring });
    });
  }

  initCoins() {
    const coinSpots = [
      [-5, 10], [-10, 11], [-13, 12],
      [5, 10], [10, 11], [13, 12],
      [-7, 1], [-12, -3], [-15, -6],
      [7, 1], [12, -3], [15, -6],
      [0, 2], [0, -3], [0, -8], [0, -14],
      [-3, 17], [3, 17], [0, 18], [0, -29]
    ];
    const geo = new THREE.CylinderGeometry(0.45, 0.45, 0.14, 16);
    const mat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.2 });

    coinSpots.forEach(([x, z], i) => {
      const m = new THREE.Mesh(geo, mat);
      m.rotation.z = Math.PI / 2;
      m.position.set(x, 1.15, z);
      m.castShadow = true;
      m.userData = { collected: false, baseY: 1.15, phase: i * 0.6 };
      this.scene.add(m);
      this.coins.push(m);
    });
  }

  buildRobotMesh(color = 0x38bdf8) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 1.1, 0.8),
      new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.3 })
    );
    body.position.y = 0.9;
    body.castShadow = true;
    g.add(body);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.68, 0.72),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
    );
    head.position.y = 1.82;
    head.castShadow = true;
    g.add(head);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
    const e1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.06), eyeMat);
    e1.position.set(-0.2, 1.85, -0.37);
    g.add(e1);
    const e2 = e1.clone();
    e2.position.x = 0.2;
    g.add(e2);

    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
    ant.position.y = 2.35;
    g.add(ant);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    tip.position.y = 2.58;
    g.add(tip);
    return g;
  }

  initRobotArena() {
    this.robotGroup = new THREE.Group();
    this.robotGroup.position.copy(this.robotOrigin);
    this.scene.add(this.robotGroup);
    this.buildRobotGrid('basic');
  }

  buildRobotGrid(gridId = 'basic') {
    const grid = ROBOT_GRIDS[gridId] || ROBOT_GRIDS.basic;
    this.activeRobotGrid = grid;
    while (this.robotGroup.children.length > 0) {
      this.robotGroup.remove(this.robotGroup.children[0]);
    }
    this.robotStars = [];
    this.robotObstacles = [];

    const size = grid.size;
    const t = this.tileSize;
    const half = ((size - 1) * t) / 2;

    for (let z = 0; z < size; z++) {
      for (let x = 0; x < size; x++) {
        const isObs = grid.obstacles.some(o => o.x === x && o.z === z);
        const tileMat = new THREE.MeshStandardMaterial({
          color: (x + z) % 2 === 0 ? 0x0f172a : 0x1e293b,
          emissive: isObs ? 0x7f1d1d : 0x0c4a6e,
          emissiveIntensity: 0.25,
          roughness: 0.4
        });
        const tile = new THREE.Mesh(new THREE.BoxGeometry(t - 0.1, 0.25, t - 0.1), tileMat);
        tile.position.set(x * t - half, 0, z * t - half);
        tile.receiveShadow = true;
        this.robotGroup.add(tile);

        if (isObs) {
          const rock = new THREE.Mesh(
            new THREE.BoxGeometry(1.0, 1.0, 1.0),
            new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45, emissive: 0x991b1b, emissiveIntensity: 0.25 })
          );
          rock.position.set(x * t - half, 0.62, z * t - half);
          rock.castShadow = true;
          this.robotGroup.add(rock);
          this.robotObstacles.push(rock);
        }
      }
    }

    grid.stars.forEach(s => {
      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 0),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.65, metalness: 0.6, roughness: 0.2 })
      );
      star.position.set(s.x * t - half, 0.8, s.z * t - half);
      star.userData = { gx: s.x, gz: s.z, collected: false };
      this.robotGroup.add(star);
      this.robotStars.push(star);
    });

    this.gridRobot = this.buildRobotMesh(gridId === 'advanced' ? 0xf97316 : 0x22d3ee);
    this.gridRobot.scale.setScalar(0.7);
    this.robotGroup.add(this.gridRobot);
    this.resetGridRobot();
  }

  gridToLocal(gx, gz) {
    const half = ((this.activeRobotGrid.size - 1) * this.tileSize) / 2;
    return { x: gx * this.tileSize - half, z: gz * this.tileSize - half };
  }

  resetGridRobot() {
    const st = this.activeRobotGrid.start;
    this.robotPos = { x: st.x, z: st.z, dir: st.dir };
    const p = this.gridToLocal(st.x, st.z);
    this.gridRobot.position.set(p.x, 0.14, p.z);
    this.robotTargetWorld.copy(this.gridRobot.position);
    this.gridRobot.rotation.y = -st.dir * (Math.PI / 2);
    this.robotAnimQueue = [];
    this.robotStars.forEach(s => {
      s.visible = true;
      s.userData.collected = false;
    });
  }

  runRobotSteps(steps, onDone) {
    this.resetGridRobot();
    this.robotAnimQueue = [...steps];
    this.robotOnDone = onDone;
    this.robotStepTimer = 0.05;
  }

  initPlayer() {
    this.player = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.45 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.6 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });

    // Torso
    this.torso = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.0, 0.56), bodyMat);
    this.torso.position.y = 1.25;
    this.torso.castShadow = true;
    this.player.add(this.torso);

    // Backpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.3), new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55 }));
    pack.position.set(0, 1.28, -0.4);
    this.player.add(pack);

    // Head
    this.head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.7), skinMat);
    this.head.position.y = 2.15;
    this.head.castShadow = true;
    this.player.add(this.head);

    // Eyes (facing +Z locally) — animated blinking!
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    this.leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.05), eyeMat);
    this.leftEye.position.set(-0.18, 2.18, 0.36);
    this.player.add(this.leftEye);
    this.rightEye = this.leftEye.clone();
    this.rightEye.position.x = 0.18;
    this.player.add(this.rightEye);
    this.bodyMat = bodyMat;
    this.packMesh = pack;

    // Limbs
    const legGeo = new THREE.BoxGeometry(0.3, 0.78, 0.32);
    this.leftLeg = new THREE.Mesh(legGeo, darkMat);
    this.leftLeg.position.set(-0.22, 0.39, 0);
    this.leftLeg.castShadow = true;
    this.player.add(this.leftLeg);
    this.rightLeg = this.leftLeg.clone();
    this.rightLeg.position.x = 0.22;
    this.player.add(this.rightLeg);

    const armGeo = new THREE.BoxGeometry(0.24, 0.78, 0.26);
    this.leftArm = new THREE.Mesh(armGeo, bodyMat);
    this.leftArm.position.set(-0.56, 1.28, 0);
    this.leftArm.castShadow = true;
    this.player.add(this.leftArm);
    this.rightArm = this.leftArm.clone();
    this.rightArm.position.x = 0.56;
    this.player.add(this.rightArm);

    // Cosmetic Slots (Hats / Wings / Jetpack / Auras / Pets!)
    this.hatCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 0.32, 6),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.18, emissive: 0xd97706, emissiveIntensity: 0.32 })
    );
    this.hatCrown.position.y = 2.72;
    this.hatCrown.visible = false;
    this.player.add(this.hatCrown);

    this.hatWizard = new THREE.Group();
    const wizCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.52, 0.92, 12),
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x4c1d95, emissiveIntensity: 0.3 })
    );
    wizCone.position.y = 0.42;
    this.hatWizard.add(wizCone);
    const wizBrim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x6d28d9 })
    );
    this.hatWizard.add(wizBrim);
    const wizBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.05, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    wizBand.rotation.x = Math.PI / 2;
    wizBand.position.y = 0.08;
    this.hatWizard.add(wizBand);
    this.hatWizard.position.y = 2.55;
    this.hatWizard.visible = false;
    this.player.add(this.hatWizard);

    this.hatVisor = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.2, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.92 })
    );
    this.hatVisor.position.set(0, 2.2, 0.32);
    this.hatVisor.visible = false;
    this.player.add(this.hatVisor);

    this.hatHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.055, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    this.hatHalo.rotation.x = Math.PI / 2;
    this.hatHalo.position.y = 2.95;
    this.hatHalo.visible = false;
    this.player.add(this.hatHalo);

    this.hatHeadphones = new THREE.Group();
    const hpBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.06, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
    );
    hpBand.position.y = 2.18;
    this.hatHeadphones.add(hpBand);
    this.hpCupMat = new THREE.MeshBasicMaterial({ color: 0xec4899 });
    const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 14), this.hpCupMat);
    cupL.rotation.z = Math.PI / 2;
    cupL.position.set(-0.45, 2.18, 0);
    this.hatHeadphones.add(cupL);
    const cupR = cupL.clone();
    cupR.position.x = 0.45;
    this.hatHeadphones.add(cupR);
    this.hatHeadphones.visible = false;
    this.player.add(this.hatHeadphones);

    this.hatViking = new THREE.Group();
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35 });
    const tipMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    [-1, 1].forEach(side => {
      const h = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.62, 10), hornMat);
      h.position.set(side * 0.44, 2.66, 0);
      h.rotation.z = -side * 0.65;
      this.hatViking.add(h);
      const t = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), tipMat);
      t.position.set(side * 0.62, 2.9, 0);
      this.hatViking.add(t);
    });
    this.hatViking.visible = false;
    this.player.add(this.hatViking);

    // Back Slot: Cape / Angel Wings / Cyber Wings / Turbo Jetpack!
    this.capeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 1.18, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.25, roughness: 0.55 })
    );
    this.capeMesh.position.set(0, 1.05, -0.58);
    this.capeMesh.rotation.x = 0.22;
    this.capeMesh.visible = false;
    this.player.add(this.capeMesh);

    const makeWingPair = (color, emissive, opacity = 1) => {
      const group = new THREE.Group();
      group.position.set(0, 1.5, -0.45);
      const mat = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.45, roughness: 0.3, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
      const leftPivot = new THREE.Group();
      const rightPivot = new THREE.Group();
      const wGeo = new THREE.BoxGeometry(1.15, 0.68, 0.08);
      const wL = new THREE.Mesh(wGeo, mat);
      wL.position.set(-0.62, 0.16, 0);
      wL.rotation.z = 0.2;
      leftPivot.add(wL);
      const wL2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.06), mat);
      wL2.position.set(-1.12, -0.05, 0);
      leftPivot.add(wL2);
      const wR = wL.clone();
      wR.position.x = 0.62;
      wR.rotation.z = -0.2;
      rightPivot.add(wR);
      const wR2 = wL2.clone();
      wR2.position.x = 1.12;
      rightPivot.add(wR2);
      group.add(leftPivot, rightPivot);
      group.visible = false;
      this.player.add(group);
      return { group, leftPivot, rightPivot, mat };
    };
    this.angelWings = makeWingPair(0xffffff, 0xfef08a, 0.96);
    this.cyberWings = makeWingPair(0x22d3ee, 0x06b6d4, 0.72);

    this.jetpackGroup = new THREE.Group();
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.28 });
    [-0.22, 0.22].forEach(x => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.72, 12), tankMat);
      tank.position.set(x, 1.32, -0.45);
      this.jetpackGroup.add(tank);
    });
    this.flameL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.6, 10), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    this.flameL.rotation.x = Math.PI;
    this.flameL.position.set(-0.22, 0.72, -0.45);
    this.flameR = this.flameL.clone();
    this.flameR.position.x = 0.22;
    this.jetpackGroup.add(this.flameL, this.flameR);
    this.jetpackGroup.visible = false;
    this.player.add(this.jetpackGroup);

    // Aura Slots: Double Ring / Galaxy Orbits / Sakura Petals / Lightning!
    this.auraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.06, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    this.auraRing.rotation.x = Math.PI / 2;
    this.auraRing.position.y = 0.18;
    this.auraRing.visible = false;
    this.player.add(this.auraRing);

    this.auraOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.22, 0.04, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.75 })
    );
    this.auraOuterRing.rotation.x = Math.PI / 2;
    this.auraOuterRing.position.y = 0.22;
    this.auraOuterRing.visible = false;
    this.player.add(this.auraOuterRing);

    this.galaxyGroup = new THREE.Group();
    this.galaxyGroup.position.y = 1.4;
    [0x38bdf8, 0xfacc15, 0xf472b6].forEach((col, i) => {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshBasicMaterial({ color: col }));
      const a = (i / 3) * Math.PI * 2;
      orb.position.set(Math.cos(a) * 1.25, (i - 1) * 0.28, Math.sin(a) * 1.25);
      this.galaxyGroup.add(orb);
    });
    this.galaxyGroup.visible = false;
    this.player.add(this.galaxyGroup);

    this.sakuraGroup = new THREE.Group();
    this.sakuraGroup.position.y = 0.45;
    for (let i = 0; i < 6; i++) {
      const petal = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.16), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf472b6 : 0xfbcfe8 }));
      const a = (i / 6) * Math.PI * 2;
      petal.position.set(Math.cos(a) * 1.15, (i % 2) * 0.35, Math.sin(a) * 1.15);
      this.sakuraGroup.add(petal);
    }
    this.sakuraGroup.visible = false;
    this.player.add(this.sakuraGroup);

    // Floating Pet Companion Slot (left side opposite ARIA!)
    this.petRoot = new THREE.Group();
    this.scene.add(this.petRoot);
    this.petStar = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.7, metalness: 0.8, roughness: 0.15 })
    );
    this.petStar.visible = false;
    this.petRoot.add(this.petStar);

    this.petCat = new THREE.Group();
    const catBody = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
    this.petCat.add(catBody);
    [-0.18, 0.18].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      ear.position.set(ex, 0.28, 0);
      this.petCat.add(ear);
    });
    this.petCat.visible = false;
    this.petRoot.add(this.petCat);

    this.petDragon = new THREE.Group();
    const drBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 14), new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xc2410c, emissiveIntensity: 0.45 }));
    this.petDragon.add(drBody);
    this.drWingL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.26), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    this.drWingL.position.set(-0.38, 0.1, 0);
    this.drWingR = this.drWingL.clone();
    this.drWingR.position.x = 0.38;
    this.petDragon.add(this.drWingL, this.drWingR);
    this.petDragon.visible = false;
    this.petRoot.add(this.petDragon);

    this.player.position.copy(this.playerPos);
    this.scene.add(this.player);

    // Crisp Unity-style soft ground contact shadow disc beneath player!
    this.contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.72, 24),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.28, depthWrite: false })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.set(this.playerPos.x, 0.09, this.playerPos.z);
    this.scene.add(this.contactShadow);
  }

  setVirtualInput(x, z) {
    this.virtualInput.x = Math.max(-1, Math.min(1, x));
    this.virtualInput.z = Math.max(-1, Math.min(1, z));
  }

  triggerJump() {
    if (this.mode === 'explore' && this.grounded) {
      this.playerVelY = 8.4;
      this.grounded = false;
      this.cb.onJump && this.cb.onJump();
    }
  }

  triggerInteract() {
    if (this.mode === 'explore' && this.nearbyTarget) {
      this.cb.onInteract && this.cb.onInteract(this.nearbyTarget);
    }
  }

  initAriaBot() {
    this.ariaBot = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55, roughness: 0.2 })
    );
    this.ariaBot.add(core);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.04, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    ring.rotation.x = Math.PI / 2.2;
    this.ariaBot.add(ring);
    this.ariaRing = ring;
    this.scene.add(this.ariaBot);
  }

  setCosmetics(equipped = {}) {
    this.equipped = { ...equipped };
    // Hats
    this.hatCrown.visible = equipped.hat === 'hat_crown';
    this.hatWizard.visible = equipped.hat === 'hat_wizard';
    this.hatVisor.visible = equipped.hat === 'hat_visor';
    this.hatHalo.visible = equipped.hat === 'hat_halo';
    this.hatHeadphones.visible = equipped.hat === 'hat_headphones';
    this.hatViking.visible = equipped.hat === 'hat_viking';

    // Back slot (backward-compatible with old cape: true save!)
    const back = equipped.back || (equipped.cape ? 'cape_royal' : 'back_none');
    this.capeMesh.visible = back === 'cape_royal';
    this.angelWings.group.visible = back === 'wings_angel';
    this.cyberWings.group.visible = back === 'wings_cyber';
    this.jetpackGroup.visible = back === 'jetpack';
    if (this.packMesh) this.packMesh.visible = back === 'back_none' || back === 'cape_royal';

    // Auras
    const aura = equipped.aura || 'aura_none';
    this.auraRing.visible = aura === 'aura_gold' || aura === 'aura_cyber' || aura === 'aura_lightning';
    this.auraOuterRing.visible = aura === 'aura_gold' || aura === 'aura_lightning';
    this.galaxyGroup.visible = aura === 'aura_galaxy';
    this.sakuraGroup.visible = aura === 'aura_sakura';
    if (aura === 'aura_gold') {
      this.auraRing.material.color.setHex(0xfbbf24);
      this.auraOuterRing.material.color.setHex(0xfef08a);
    } else if (aura === 'aura_cyber') {
      this.auraRing.material.color.setHex(0x22d3ee);
    } else if (aura === 'aura_lightning') {
      this.auraRing.material.color.setHex(0xa855f7);
      this.auraOuterRing.material.color.setHex(0x38bdf8);
    }

    // Suit Colors (including Midnight Tuxedo!)
    const suitColors = {
      suit_blue: { c: 0x3b82f6, m: 0.15, r: 0.45 },
      suit_emerald: { c: 0x10b981, m: 0.2, r: 0.4 },
      suit_crimson: { c: 0xef4444, m: 0.25, r: 0.38 },
      suit_tux: { c: 0x18181b, m: 0.45, r: 0.26 },
      suit_gold: { c: 0xfacc15, m: 0.85, r: 0.18 }
    };
    const sc = suitColors[equipped.suit] || suitColors.suit_blue;
    if (this.bodyMat) {
      this.bodyMat.color.setHex(sc.c);
      this.bodyMat.metalness = sc.m;
      this.bodyMat.roughness = sc.r;
    }

    // Pets
    const pet = equipped.pet || 'pet_none';
    this.petStar.visible = pet === 'pet_star';
    this.petCat.visible = pet === 'pet_cat';
    this.petDragon.visible = pet === 'pet_dragon';
  }

  setVocabVisible(visible) {
    this.vocabVisible = Boolean(visible);
    this.vocabMarkers.forEach(v => {
      v.ring.visible = this.vocabVisible;
    });
  }

  setCompletedLevels(ids) {
    this.completedSet = new Set(ids);
    this.portals.forEach((p, id) => {
      const done = this.completedSet.has(id);
      p.ringMat.color.set(done ? 0xfacc15 : p.lvl.color);
      p.ringMat.emissive.set(done ? 0xeab308 : p.lvl.color);
      p.beam.material.color.set(done ? 0xfacc15 : p.lvl.color);
      p.beam.material.opacity = done ? 0.26 : 0.14;
    });
  }

  setMode(mode) {
    this.mode = mode;
  }

  teleportToLevel(id) {
    const p = this.portals.get(id);
    if (!p) return;
    const pos = p.lvl._pos || p.lvl.position;
    if (!pos) return;
    this.playerPos.set(pos.x, 0, Math.min(24, pos.z + 4.4));
    this.playerYaw = Math.PI;
  }

  spawnBurst(pos, color = 0xfacc15, count = 20) {
    const geo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: Array.isArray(color) ? color[i % color.length] : color }));
      m.position.copy(pos);
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        3 + Math.random() * 6,
        (Math.random() - 0.5) * 8
      );
      this.scene.add(m);
      this.particles.push({ mesh: m, vel: v, life: 1.1 });
    }
  }

  celebrateConfetti() {
    const colors = [0xfacc15, 0x38bdf8, 0xf43f5e, 0x4ade80, 0xa855f7];
    this.spawnBurst(this.playerPos.clone().add(new THREE.Vector3(0, 3.2, 0)), colors, 45);
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', e => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      this.keys[e.code] = true;
      if (e.code === 'KeyE' && this.mode === 'explore' && this.nearbyTarget) {
        this.cb.onInteract && this.cb.onInteract(this.nearbyTarget);
      }
      if (e.code === 'Space' && this.mode === 'explore' && this.grounded) {
        this.playerVelY = 8.4;
        this.grounded = false;
        this.cb.onJump && this.cb.onJump();
      }
    });

    window.addEventListener('keyup', e => {
      this.keys[e.code] = false;
    });

    this.canvas.addEventListener('pointerdown', e => {
      this.dragging = true;
      this.dragMoved = false;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointermove', e => {
      if (!this.dragging || this.mode !== 'explore') return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
      this.camYaw -= dx * 0.0055;
      this.camPitch = Math.max(0.14, Math.min(0.95, this.camPitch + dy * 0.0045));
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointerup', e => {
      if (this.dragging && !this.dragMoved && this.mode === 'explore') {
        this.handleClick(e);
      }
      this.dragging = false;
    });
  }

  handleClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(mouse, this.camera);
    const hits = ray.intersectObjects(this.clickableMeshes, false);
    if (hits.length > 0) {
      const data = hits[0].object.userData;
      if (data.type === 'vocab' && this.vocabVisible === false) return;
      this.cb.onInteract && this.cb.onInteract(data);
    }
  }

  update(dt) {
    this.time += dt;

    // Clouds drift
    this.clouds.forEach(c => {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 75) c.position.x = -75;
    });

    // Decor animations
    if (this.sunStatueOrb) {
      this.sunStatueOrb.rotation.y += dt * 1.1;
      this.sunStatueOrb.position.y = 2.75 + Math.sin(this.time * 2) * 0.25;
    }
    if (this.magicBook) {
      this.magicBook.rotation.y += dt * 0.9;
      this.magicBook.position.y = 1.9 + Math.sin(this.time * 2.4) * 0.18;
    }
    if (this.decorBot) {
      this.decorBot.position.y = Math.sin(this.time * 2.5) * 0.12;
    }
    if (this.sparkles) {
      this.sparkles.rotation.y += dt * 0.05;
    }
    if (this.windmillBlades) {
      this.windmillBlades.rotation.z -= dt * 1.1;
    }
    if (this.pondMesh) {
      this.pondMesh.material.emissiveIntensity = 0.26 + Math.sin(this.time * 2.4) * 0.1;
    }
    if (this.waterfall) {
      this.waterfall.material.emissiveIntensity = 0.3 + Math.sin(this.time * 6) * 0.12;
    }
    if (this.luxuryYacht) {
      this.luxuryYacht.position.y = -10.8 + Math.sin(this.time * 1.4) * 0.32;
      this.luxuryYacht.rotation.z = Math.sin(this.time * 1.1) * 0.03;
      this.luxuryYacht.position.x = -38 + Math.sin(this.time * 0.12) * 8;
    }
    if (this.oceanMat) {
      this.oceanMat.emissiveIntensity = 0.24 + Math.sin(this.time * 1.8) * 0.08;
    }
    if (this.supercar) {
      this.supercar.position.y = 0.12 + Math.sin(this.time * 2.5) * 0.008;
    }
    this.lanternGlows.forEach((orb, i) => {
      const s = 1 + Math.sin(this.time * 4 + i * 1.3) * 0.12;
      orb.scale.setScalar(s);
    });
    this.butterflies.forEach(bm => {
      const u = bm.userData;
      const a = u.baseAngle + this.time * u.speed;
      bm.position.x = Math.cos(a) * u.rad;
      bm.position.z = 4 + Math.sin(a) * u.rad;
      bm.position.y = u.baseY + Math.sin(this.time * 3 + u.phase) * 0.55;
      bm.rotation.y = -a;
      bm.scale.y = 0.35 + Math.abs(Math.sin(this.time * 14 + u.phase)) * 0.85;
    });

    // Portals spin
    this.portals.forEach((p, id) => {
      p.ring.rotation.z += dt * (this.completedSet.has(id) ? 1.5 : 0.7);
      p.disc.material.opacity = 0.26 + Math.sin(this.time * 3 + id) * 0.09;
    });

    // Vocab rings pulse
    this.vocabMarkers.forEach((v, i) => {
      v.ring.visible = this.vocabVisible !== false;
      if (v.ring.visible) {
        const s = 1 + Math.sin(this.time * 3.2 + i) * 0.08;
        v.ring.scale.set(s, s, 1);
      }
    });

    // Coins spin & collect
    this.coins.forEach(c => {
      if (c.userData.collected) return;
      c.rotation.x += dt * 2.5;
      c.position.y = c.userData.baseY + Math.sin(this.time * 3 + c.userData.phase) * 0.22;
      if (this.mode === 'explore' && c.position.distanceTo(this.playerPos.clone().add(new THREE.Vector3(0, 1.0, 0))) < 1.85) {
        c.userData.collected = true;
        c.visible = false;
        this.spawnBurst(c.position.clone(), 0xfacc15, 14);
        this.cb.onCoinCollect && this.cb.onCoinCollect();
      }
    });

    // Grid robot animation queue (Level 5 live 3D simulation!)
    if (this.robotAnimQueue.length > 0) {
      this.robotStepTimer -= dt;
      if (this.robotStepTimer <= 0) {
        const cmd = this.robotAnimQueue.shift();
        this.stepGridRobot(cmd);
        this.robotStepTimer = 0.42;
        if (this.robotAnimQueue.length === 0 && this.robotOnDone) {
          const allStars = this.robotStars.every(s => s.userData.collected);
          const doneFn = this.robotOnDone;
          this.robotOnDone = null;
          setTimeout(() => doneFn(allStars), 380);
        }
      }
    }
    if (this.gridRobot) {
      this.gridRobot.position.lerp(this.robotTargetWorld, Math.min(1, dt * 10));
      const targetRotY = -this.robotPos.dir * (Math.PI / 2);
      this.gridRobot.rotation.y += (targetRotY - this.gridRobot.rotation.y) * Math.min(1, dt * 10);
    }
    this.robotStars.forEach((s, i) => {
      if (!s.visible) return;
      s.rotation.y += dt * 2.2;
      s.position.y = 0.85 + Math.sin(this.time * 3.5 + i) * 0.16;
    });

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vel.y -= 14 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += dt * 5;
      p.mesh.scale.setScalar(Math.max(0.01, p.life));
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }

    // Player movement
    let moving = false;
    if (this.mode === 'explore') {
      if (this.keys['KeyQ']) this.camYaw += dt * 1.8;
      if (this.keys['KeyR']) this.camYaw -= dt * 1.8;

      let mx = this.virtualInput.x;
      let mz = this.virtualInput.z;
      if (this.keys['KeyW'] || this.keys['ArrowUp']) mz += 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) mz -= 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) mx -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) mx += 1;

      if (Math.hypot(mx, mz) > 0.08) {
        moving = true;
        const speed = this.keys['ShiftLeft'] || this.keys['ShiftRight'] ? 13.5 : 9.2;
        const fwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
        const right = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
        const moveVec = new THREE.Vector3().addScaledVector(fwd, mz).addScaledVector(right, mx).normalize();
        this.playerPos.addScaledVector(moveVec, speed * dt);
        const targetYaw = Math.atan2(moveVec.x, moveVec.z);
        let diff = targetYaw - this.playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.playerYaw += diff * Math.min(1, dt * 12);

        // Soft island bounds keeping player safely on islands or bridge
        if (this.playerPos.z < -26) {
          this.playerPos.x = Math.max(-7.5, Math.min(7.5, this.playerPos.x));
          this.playerPos.z = Math.max(-42, this.playerPos.z);
        } else {
          const dist = Math.hypot(this.playerPos.x, this.playerPos.z - 6);
          if (dist > 26 && Math.abs(this.playerPos.x) > 4.2) {
            const ang = Math.atan2(this.playerPos.z - 6, this.playerPos.x);
            this.playerPos.x = Math.cos(ang) * 26;
            this.playerPos.z = 6 + Math.sin(ang) * 26;
          }
          if (this.playerPos.z < -26.5) this.playerPos.z = -26.5;
        }
      }

      // Gravity & jump
      if (!this.grounded) {
        this.playerVelY -= 22 * dt;
        this.playerPos.y += this.playerVelY * dt;
        if (this.playerPos.y <= 0) {
          this.playerPos.y = 0;
          this.playerVelY = 0;
          this.grounded = true;
        }
      }

      // Realistic explorer breathing, blinking, limbs, flapping wings & rocket flames!
      const swing = moving ? Math.sin(this.time * 12) * 0.62 : 0;
      const breath = Math.sin(this.time * 2.6) * 0.035;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
      this.leftArm.rotation.x = moving ? -swing * 0.85 : breath * 2.2;
      this.rightArm.rotation.x = moving ? swing * 0.85 : -breath * 2.2;
      this.torso.position.y = 1.25 + (moving ? Math.abs(Math.sin(this.time * 12)) * 0.08 : breath);
      this.head.position.y = 2.15 + (moving ? Math.abs(Math.sin(this.time * 12)) * 0.08 : breath * 1.2);

      // Natural eye blink every ~3.5s
      const blinkWave = (this.time % 3.6);
      const eyeScaleY = blinkWave > 3.46 ? 0.12 : 1.0;
      if (this.leftEye && this.rightEye) {
        this.leftEye.scale.y = eyeScaleY;
        this.rightEye.scale.y = eyeScaleY;
        this.leftEye.position.y = 2.18 + (moving ? Math.abs(Math.sin(this.time * 12)) * 0.08 : breath * 1.2);
        this.rightEye.position.y = this.leftEye.position.y;
      }

      // Hat animations
      if (this.hatCrown.visible) {
        this.hatCrown.position.y = 2.74 + Math.sin(this.time * 3.2) * 0.06;
        this.hatCrown.rotation.y += dt * 1.1;
      }
      if (this.hatHalo.visible) {
        this.hatHalo.position.y = 2.98 + Math.sin(this.time * 3.5) * 0.09;
      }
      if (this.hatHeadphones.visible && this.hpCupMat) {
        const hue = (this.time * 0.35) % 1;
        this.hpCupMat.color.setHSL(hue, 0.9, 0.6);
      }
      if (this.hatVisor.visible) {
        this.hatVisor.material.opacity = 0.72 + Math.sin(this.time * 5) * 0.22;
      }

      // Realistic wing flapping (faster when running or jumping!)
      const flapSpeed = !this.grounded ? 15 : moving ? 10 : 3.2;
      const flapAmp = !this.grounded ? 0.72 : moving ? 0.52 : 0.28;
      const flap = Math.sin(this.time * flapSpeed) * flapAmp;
      [this.angelWings, this.cyberWings].forEach(w => {
        if (!w.group.visible) return;
        w.leftPivot.rotation.y = 0.2 + flap;
        w.rightPivot.rotation.y = -0.2 - flap;
      });
      if (this.cyberWings.group.visible) {
        this.cyberWings.mat.emissiveIntensity = 0.45 + Math.sin(this.time * 6) * 0.28;
      }

      // Turbo Jetpack thruster flames!
      if (this.jetpackGroup.visible) {
        const thrust = !this.grounded ? 1.8 : moving ? 1.15 : 0.5;
        const flicker = thrust + Math.sin(this.time * 42) * 0.28;
        this.flameL.scale.set(1, flicker, 1);
        this.flameR.scale.set(1, flicker * 0.96, 1);
      }

      // Aura animations
      if (this.auraRing.visible) this.auraRing.rotation.z += dt * 2.4;
      if (this.auraOuterRing.visible) this.auraOuterRing.rotation.z -= dt * 1.7;
      if (this.galaxyGroup.visible) this.galaxyGroup.rotation.y += dt * 1.9;
      if (this.sakuraGroup.visible) {
        this.sakuraGroup.rotation.y += dt * 1.5;
        this.sakuraGroup.position.y = 0.45 + Math.sin(this.time * 2.5) * 0.14;
      }
      if (this.equipped.aura === 'aura_lightning' && this.auraRing.visible) {
        this.auraRing.material.color.setHex(Math.sin(this.time * 28) > 0 ? 0xc084fc : 0x38bdf8);
      }

      // Dynamic billowing cape
      this.capeMesh.rotation.x = 0.22 + (moving ? 0.38 + Math.sin(this.time * 12) * 0.12 : Math.sin(this.time * 2.2) * 0.05);

      // Pet Companion orbits left side smoothly!
      if (this.petRoot) {
        const petGoal = this.playerPos.clone().add(new THREE.Vector3(-1.65, 2.45 + Math.sin(this.time * 3.1) * 0.26, -0.35));
        this.petRoot.position.lerp(petGoal, Math.min(1, dt * 5));
        this.petRoot.rotation.y = this.playerYaw;
        if (this.petStar.visible) this.petStar.rotation.y += dt * 2.8;
        if (this.petCat.visible) this.petCat.rotation.z = Math.sin(this.time * 3) * 0.12;
        if (this.petDragon.visible) {
          const df = Math.sin(this.time * 12) * 0.6;
          this.drWingL.rotation.z = df;
          this.drWingR.rotation.z = -df;
        }
      }

      this.player.position.copy(this.playerPos);
      this.player.rotation.y = this.playerYaw;
      if (this.contactShadow) {
        this.contactShadow.position.set(this.playerPos.x, 0.09, this.playerPos.z);
        const s = Math.max(0.45, 1 - this.playerPos.y * 0.14);
        this.contactShadow.scale.setScalar(s);
        this.contactShadow.material.opacity = 0.28 * s;
      }

      // Nearby interaction check
      let best = null;
      let bestDist = 4.6;
      this.portals.forEach((p, id) => {
        const pos = p.lvl._pos || p.lvl.position;
        if (!pos) return;
        const d = Math.hypot(this.playerPos.x - pos.x, this.playerPos.z - pos.z);
        if (d < bestDist) {
          bestDist = d;
          best = { type: 'portal', levelId: id, text: `Press E or Tap — ${p.lvl.icon} ${p.lvl.title}` };
        }
      });
      if (this.vocabVisible !== false) {
        this.vocabMarkers.forEach(v => {
          const d = Math.hypot(this.playerPos.x - v.x, this.playerPos.z - v.z);
          if (d < 4.2 && d < bestDist) {
            bestDist = d;
            best = { type: 'vocab', vocabKey: v.vocabKey, label: v.label, text: `Press E or Tap — Learn "${v.label}"` };
          }
        });
      }
      if ((best?.text || '') !== (this.nearbyTarget?.text || '')) {
        this.nearbyTarget = best;
        this.cb.onNearbyChange && this.cb.onNearbyChange(best);
      }
    }

    // ARIA floating companion follows explorer
    const ariaGoal = this.playerPos.clone().add(new THREE.Vector3(1.55, 2.75 + Math.sin(this.time * 2.6) * 0.22, -0.4));
    this.ariaBot.position.lerp(ariaGoal, Math.min(1, dt * 4.5));
    this.ariaRing.rotation.z += dt * 2.5;

    // Camera modes
    if (this.mode === 'title') {
      const ang = this.time * 0.14;
      this.camera.position.set(Math.sin(ang) * 34, 16, 4 + Math.cos(ang) * 34);
      this.camera.lookAt(0, 2.5, -2);
    } else if (this.mode === 'robot') {
      const targetPos = new THREE.Vector3(this.robotOrigin.x + 8.5, 11.5, this.robotOrigin.z + 10.5);
      this.camera.position.lerp(targetPos, Math.min(1, dt * 4.5));
      this.camera.lookAt(this.robotOrigin.x, 0.5, this.robotOrigin.z);
    } else {
      const dist = 11.5;
      const goal = new THREE.Vector3(
        this.playerPos.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * dist,
        this.playerPos.y + 2.4 + Math.sin(this.camPitch) * dist,
        this.playerPos.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * dist
      );
      this.camera.position.lerp(goal, Math.min(1, dt * 7.5));
      this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.9, this.playerPos.z);
    }

    this.renderer.render(this.scene, this.camera);
  }

  stepGridRobot(cmd) {
    const grid = this.activeRobotGrid;
    const size = grid.size;
    if (cmd === 'RIGHT') {
      this.robotPos.dir = (this.robotPos.dir + 1) % 4;
      this.cb.onRobotSound && this.cb.onRobotSound('turn');
      return;
    }
    if (cmd === 'LEFT') {
      this.robotPos.dir = (this.robotPos.dir + 3) % 4;
      this.cb.onRobotSound && this.cb.onRobotSound('turn');
      return;
    }
    if (cmd === 'MOVE') {
      const dirs = [
        { dx: 0, dz: -1 },
        { dx: 1, dz: 0 },
        { dx: 0, dz: 1 },
        { dx: -1, dz: 0 }
      ];
      const d = dirs[this.robotPos.dir];
      const nx = this.robotPos.x + d.dx;
      const nz = this.robotPos.z + d.dz;
      const blocked =
        nx < 0 || nz < 0 || nx >= size || nz >= size ||
        grid.obstacles.some(o => o.x === nx && o.z === nz);
      if (blocked) {
        this.cb.onRobotSound && this.cb.onRobotSound('bump');
        return;
      }
      this.robotPos.x = nx;
      this.robotPos.z = nz;
      const lp = this.gridToLocal(nx, nz);
      this.robotTargetWorld.set(lp.x, 0.14, lp.z);
      this.cb.onRobotSound && this.cb.onRobotSound('step');

      this.robotStars.forEach(s => {
        if (!s.userData.collected && s.userData.gx === nx && s.userData.gz === nz) {
          s.userData.collected = true;
          s.visible = false;
          const worldStar = s.position.clone().add(this.robotOrigin);
          this.spawnBurst(worldStar, 0xfacc15, 16);
          this.cb.onRobotSound && this.cb.onRobotSound('star');
        }
      });
    }
  }
}
