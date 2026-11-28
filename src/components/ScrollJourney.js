const THREE_SCRIPTS = [
  "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/CopyShader.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/LuminosityHighPassShader.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/EffectComposer.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/MaskPass.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/RenderPass.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/ShaderPass.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/UnrealBloomPass.js",
];

let threeLoadPromise;

function loadThreeR128() {
  if (window.THREE?.EffectComposer) return Promise.resolve();

  if (!threeLoadPromise) {
    threeLoadPromise = THREE_SCRIPTS.reduce(
      (chain, src) =>
        chain.then(
          () =>
            new Promise((resolve, reject) => {
              const script = document.createElement("script");
              script.src = src;
              script.async = false;
              script.onload = resolve;
              script.onerror = () => {
                script.remove();
                reject(new Error(`Unable to load Three.js dependency: ${src}`));
              };
              document.head.appendChild(script);
            })
        ),
      Promise.resolve()
    ).catch((error) => {
      threeLoadPromise = undefined;
      throw error;
    });
  }

  return threeLoadPromise;
}

function clamp(value, lower, upper) {
  return Math.min(upper, Math.max(lower, value));
}

export async function init(canvas, options = {}) {
  await loadThreeR128();

  const THREE = window.THREE;
  if (!THREE?.EffectComposer) {
    throw new Error("Three.js r128 post-processing scripts did not initialize.");
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    options.onWebGLError?.(error);
    throw error;
  }

  const reduce = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(0x070605, 1);

  const FOG_COL = new THREE.Color(0x140c07);
  const FOG_D = 0.002;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(FOG_COL.getHex(), FOG_D);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 2400);
  scene.add(camera);

  function rng(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  const random = rng(20261126);

  scene.add(new THREE.HemisphereLight(0x3a2312, 0x050403, 0.75));
  const lamp = new THREE.PointLight(0xffb066, 1.3, 90, 2);
  lamp.position.set(0, 2, -4);
  camera.add(lamp);

  const plaza = new THREE.PointLight(0xff9a40, 1.6, 140, 2);
  plaza.position.set(0, 14, 42);
  scene.add(plaza);

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1800, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uHor: { value: new THREE.Color(0x2a1608) },
        uMid: { value: new THREE.Color(0x0b0705) },
        uTop: { value: new THREE.Color(0x020203) },
      },
      vertexShader:
        "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader:
        "varying vec3 vP; uniform vec3 uHor,uMid,uTop; void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(uHor,uMid,smoothstep(0.,.18,h)); c = mix(c,uTop,smoothstep(.12,.7,h)); gl_FragColor = vec4(c,1.); }",
    })
  );
  scene.add(sky);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(2400, 2400),
    new THREE.MeshStandardMaterial({
      color: 0x0b0908,
      roughness: 0.55,
      metalness: 0.35,
    })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  function dotTexture() {
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = textureCanvas.height = 64;
    const context = textureCanvas.getContext("2d");
    if (!context) throw new Error("Unable to create the particle texture.");
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,.55)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(textureCanvas);
  }

  const DOT = dotTexture();
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshBasicMaterial({
      map: DOT,
      color: 0xff8a2a,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.25;
  scene.add(pool);

  const windows = { matrices: [], colors: [], seeds: [] };
  const temp = new THREE.Object3D();

  function addWindow(x, y, z, rotation, scaleX, scaleY, red, green, blue) {
    temp.position.set(x, y, z);
    temp.rotation.set(0, rotation, 0);
    temp.scale.set(scaleX, scaleY, 1);
    temp.updateMatrix();
    windows.matrices.push(temp.matrix.clone());
    windows.colors.push(red, green, blue);
    windows.seeds.push(random());
  }

  const FACES = {
    pz: { rotation: 0, nx: 0, nz: 1 },
    nz: { rotation: Math.PI, nx: 0, nz: -1 },
    px: { rotation: Math.PI / 2, nx: 1, nz: 0 },
    nx: { rotation: -Math.PI / 2, nx: -1, nz: 0 },
  };

  function faceXZ(cx, cz, width, depth, face, localX, offset) {
    const side = FACES[face];
    const half =
      face === "pz" || face === "nz" ? depth / 2 : width / 2;
    const cosine = Math.cos(side.rotation);
    const sine = Math.sin(side.rotation);
    const faceX =
      cx +
      side.nx *
        (face === "pz" || face === "nz" ? 0 : width / 2);
    const faceZ =
      cz +
      side.nz *
        (face === "pz" || face === "nz" ? depth / 2 : 0);
    void half;
    return [
      faceX + localX * cosine + offset * sine,
      faceZ - localX * sine + offset * cosine,
    ];
  }

  function addWindows(cx, cz, width, depth, lower, upper, options) {
    const faces = options.faces || ["pz", "nz", "px", "nx"];
    const floors = Math.floor((upper - lower) / options.pitchY);
    const floorSeeds = [];
    for (let floor = 0; floor < floors; floor++) floorSeeds.push(random());

    for (const face of faces) {
      const faceWidth =
        face === "pz" || face === "nz" ? width : depth;
      const columns = Math.floor((faceWidth - 1) / options.pitchX);
      const start = -((columns - 1) / 2) * options.pitchX;

      for (let column = 0; column < columns; column++) {
        for (let floor = 0; floor < floors; floor++) {
          const chance = Math.min(0.97, options.lit * (0.3 + floorSeeds[floor]));
          let red;
          let green;
          let blue;

          if (random() < chance) {
            const tone = random() ** 2;
            const brightness = options.bright * (0.55 + 0.7 * random());
            if (random() < 0.05) {
              red = 0.72 * brightness;
              green = 0.86 * brightness;
              blue = brightness;
            } else {
              red = brightness;
              green = (0.52 + 0.34 * tone) * brightness;
              blue = (0.14 + 0.42 * tone) * brightness;
            }
          } else {
            const shade = 1 + random();
            red = 0.035 * shade;
            green = 0.04 * shade;
            blue = 0.05 * shade;
          }

          const position = faceXZ(
            cx,
            cz,
            width,
            depth,
            face,
            start + column * options.pitchX,
            0.06
          );
          addWindow(
            position[0],
            lower + (floor + 0.5) * options.pitchY,
            position[1],
            FACES[face].rotation,
            options.windowWidth,
            options.windowHeight,
            red,
            green,
            blue
          );
        }
      }
    }
  }

  const bodies = [];
  function addCityBuilding(x, z, width, depth, height, options) {
    bodies.push({
      x,
      z,
      width,
      depth,
      height,
      crown: random() < 0.28,
    });
    addWindows(x, z, width, depth, 3, height - 1, options);
  }

  for (let z = -330; z <= 400; z += 36) {
    for (const side of [-1, 1]) {
      for (let index = 0; index < 6; index++) {
        const x = side * (48 + index * 33 + (random() - 0.5) * 8);
        const buildingZ = z + (random() - 0.5) * 10;
        if (Math.abs(x) < 80 && Math.abs(buildingZ) < 52) continue;
        if (random() < 0.08) continue;

        const distance = Math.hypot(x, buildingZ);
        const baseHeight = 150 * Math.exp(-distance / 240) + 24;
        const width = 18 + random() * 14;
        const depth = 18 + random() * 14;
        const inwardFace = side > 0 ? "nx" : "px";
        addCityBuilding(
          x,
          buildingZ,
          width,
          depth,
          baseHeight * (0.5 + random() * 0.95),
          {
            pitchX: 3.4,
            pitchY: 4.2,
            windowWidth: 1.9,
            windowHeight: 2.6,
            lit: 0.45 + random() * 0.25,
            bright: 0.9 + 0.5 * random(),
            faces: ["pz", "nz", inwardFace],
          }
        );
      }
    }
  }

  [
    [-30, -110, 22, 24, 130],
    [34, -120, 24, 22, 150],
    [0, -190, 30, 26, 170],
    [-70, -170, 24, 24, 120],
    [76, -180, 26, 24, 135],
  ].forEach((building) => {
    addCityBuilding(building[0], building[1], building[2], building[3], building[4], {
      pitchX: 3.4,
      pitchY: 4.2,
      windowWidth: 1.9,
      windowHeight: 2.6,
      lit: 0.55,
      bright: 1.1,
      faces: ["pz", "nx", "px"],
    });
  });

  const darkGlass = new THREE.MeshStandardMaterial({
    color: 0x0b0a09,
    roughness: 0.28,
    metalness: 0.7,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: 0x1a1612,
    roughness: 0.5,
    metalness: 0.75,
  });

  function addTowerBox(width, height, depth, x, y, z, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );
    mesh.position.set(x, y + height / 2, z);
    scene.add(mesh);
    return mesh;
  }

  addTowerBox(46, 10, 46, 0, 0, 0, darkGlass);
  addTowerBox(30, 92, 30, 0, 0, 0, darkGlass);
  addTowerBox(22, 34, 22, 0, 92, 0, darkGlass);
  addTowerBox(14, 9, 14, 0, 126, 0, darkGlass);
  addWindows(0, 0, 46, 46, 1, 10, {
    pitchX: 3.2,
    pitchY: 3.3,
    windowWidth: 2,
    windowHeight: 2.2,
    lit: 0.7,
    bright: 1.5,
    faces: ["pz", "nz", "px", "nx"],
  });
  addWindows(0, 0, 30, 30, 10, 92, {
    pitchX: 2.5,
    pitchY: 3.4,
    windowWidth: 1.5,
    windowHeight: 2.3,
    lit: 0.78,
    bright: 1.7,
  });
  addWindows(0, 0, 22, 22, 92, 126, {
    pitchX: 2.5,
    pitchY: 3.4,
    windowWidth: 1.5,
    windowHeight: 2.3,
    lit: 0.8,
    bright: 1.8,
  });

  const fins = [];
  const ledges = [];
  function addTowerFrame(cx, cz, width, depth, lower, upper, pitchX, pitchY) {
    for (const face of ["pz", "nz", "px", "nx"]) {
      const faceWidth = face === "pz" || face === "nz" ? width : depth;
      const columns = Math.floor((faceWidth - 1) / pitchX);
      const start = (-columns / 2) * pitchX;
      for (let index = 0; index <= columns; index++) {
        const position = faceXZ(
          cx,
          cz,
          width,
          depth,
          face,
          start + index * pitchX,
          0.3
        );
        temp.position.set(position[0], (lower + upper) / 2, position[1]);
        temp.rotation.set(0, FACES[face].rotation, 0);
        temp.scale.set(0.45, upper - lower, 0.6);
        temp.updateMatrix();
        fins.push(temp.matrix.clone());
      }
      const levels = Math.floor((upper - lower) / pitchY);
      for (let index = 0; index <= levels; index++) {
        const position = faceXZ(cx, cz, width, depth, face, 0, 0.25);
        temp.position.set(position[0], lower + index * pitchY, position[1]);
        temp.rotation.set(0, FACES[face].rotation, 0);
        temp.scale.set(faceWidth + 0.5, 0.32, 0.5);
        temp.updateMatrix();
        ledges.push(temp.matrix.clone());
      }
    }
  }

  addTowerFrame(0, 0, 30, 30, 10, 92, 2.5, 3.4);
  addTowerFrame(0, 0, 22, 22, 92, 126, 2.5, 3.4);
  const frameMeshes = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    metal,
    fins.length + ledges.length
  );
  fins.concat(ledges).forEach((matrix, index) => {
    frameMeshes.setMatrixAt(index, matrix);
  });
  scene.add(frameMeshes);

  const crownMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.4, 1.3, 0.45),
    toneMapped: false,
    fog: false,
  });
  addTowerBox(14.6, 0.5, 14.6, 0, 134.5, 0, crownMaterial);
  addTowerBox(14.6, 0.35, 14.6, 0, 126.2, 0, crownMaterial);

  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.7, 26, 8),
    metal
  );
  spire.position.set(0, 148, 0);
  scene.add(spire);

  const beaconMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3, 0.2, 0.1),
    toneMapped: false,
    fog: false,
  });
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 12, 8),
    beaconMaterial
  );
  beacon.position.set(0, 161.5, 0);
  scene.add(beacon);

  const bodyGeometry = new THREE.BoxGeometry(1, 1, 1);
  bodyGeometry.translate(0, 0.5, 0);
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.35,
    metalness: 0.65,
  });
  const cityBodies = new THREE.InstancedMesh(
    bodyGeometry,
    bodyMaterial,
    bodies.length
  );
  const crownMatrices = [];
  const color = new THREE.Color();

  bodies.forEach((building, index) => {
    temp.position.set(building.x, 0, building.z);
    temp.rotation.set(0, 0, 0);
    temp.scale.set(building.width, building.height, building.depth);
    temp.updateMatrix();
    cityBodies.setMatrixAt(index, temp.matrix);
    const shade = 0.035 + 0.03 * random();
    color.setRGB(shade * 1.1, shade, shade * 0.9);
    cityBodies.setColorAt(index, color);

    if (building.crown) {
      temp.position.set(building.x, building.height + 0.2, building.z);
      temp.scale.set(building.width + 0.4, 0.45, building.depth + 0.4);
      temp.updateMatrix();
      crownMatrices.push(temp.matrix.clone());
    }
  });
  scene.add(cityBodies);

  const crowns = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.8, 0.95, 0.35),
      toneMapped: false,
    }),
    crownMatrices.length
  );
  crownMatrices.forEach((matrix, index) => crowns.setMatrixAt(index, matrix));
  scene.add(crowns);

  const windowUniforms = {
    uTime: { value: 0 },
    uFogD: { value: FOG_D },
    uFog: { value: FOG_COL },
  };
  const windowCount = windows.matrices.length;
  const windowGeometry = new THREE.PlaneGeometry(1, 1);
  windowGeometry.setAttribute(
    "aColor",
    new THREE.InstancedBufferAttribute(new Float32Array(windows.colors), 3)
  );
  windowGeometry.setAttribute(
    "aSeed",
    new THREE.InstancedBufferAttribute(new Float32Array(windows.seeds), 1)
  );
  const windowShader = new THREE.ShaderMaterial({
    uniforms: windowUniforms,
    side: THREE.DoubleSide,
    vertexShader: [
      "attribute vec3 aColor; attribute float aSeed; uniform float uFogD; varying vec2 vUv; varying vec3 vCol; varying float vSeed; varying float vFog;",
      "void main(){ vUv = uv; vCol = aColor; vSeed = aSeed; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position,1.);",
      " float d = length(mv.xyz); vFog = 1. - exp(-pow(uFogD*d, 2.)); gl_Position = projectionMatrix * mv; }",
    ].join("\n"),
    fragmentShader: [
      "varying vec2 vUv; varying vec3 vCol; varying float vSeed; varying float vFog; uniform float uTime; uniform vec3 uFog;",
      "void main(){ vec2 p = vUv;",
      " float e = smoothstep(0., .09, min(min(p.x,1.-p.x), min(p.y,1.-p.y)));",
      " float grad = mix(.5, 1.1, p.y);",
      " float strip = smoothstep(.04,0.,abs(p.y-.86)) * .5;",
      " float fx = fract(vSeed*7.13)*.5, fw = .18 + .3*fract(vSeed*3.7);",
      " float furn = step(p.y, .16 + .14*fract(vSeed*5.1)) * step(fx,p.x) * step(p.x,fx+fw);",
      " float mull = step(abs(p.x-.5), .012) * step(.6, fract(vSeed*9.3));",
      " vec3 c = vCol * (grad + strip) * e * (1. - .78*furn) * (1. - .6*mull);",
      " float fl = step(.965, fract(vSeed*13.7)); c *= 1. - fl*.45*(.5+.5*sin(uTime*2.5+vSeed*60.));",
      " c = mix(c, uFog, vFog); gl_FragColor = vec4(c, 1.); }",
    ].join("\n"),
  });
  const windowInstances = new THREE.InstancedMesh(
    windowGeometry,
    windowShader,
    windowCount
  );
  windows.matrices.forEach((matrix, index) => {
    windowInstances.setMatrixAt(index, matrix);
  });
  windowInstances.frustumCulled = false;
  scene.add(windowInstances);

  function createPoints(positions, size, pointColor, opacity) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const material = new THREE.PointsMaterial({
      size,
      map: DOT,
      color: pointColor,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);
    return points;
  }

  const lampPositions = new Float32Array(3 * 2 * 60);
  let lampIndex = 0;
  for (const side of [-1, 1]) {
    for (let index = 0; index < 60; index++) {
      lampPositions[lampIndex++] = side * 26;
      lampPositions[lampIndex++] = 7;
      lampPositions[lampIndex++] = 380 - index * 11;
    }
  }
  createPoints(lampPositions, 5, 0xffa347, 1);

  const carCount = 130;
  function createTrafficLane(x, laneColor, direction) {
    const positions = new Float32Array(carCount * 3);
    for (let index = 0; index < carCount; index++) {
      positions[index * 3] = x + (random() - 0.5) * 6;
      positions[index * 3 + 1] = 0.8;
      positions[index * 3 + 2] = -60 + random() * 460;
    }
    const points = createPoints(positions, 3.2, laneColor, 0.95);
    points.userData = { direction, speed: 14 + random() * 8 };
    return points;
  }

  const lanes = [
    createTrafficLane(-9, 0xffe0a8, -1),
    createTrafficLane(9, 0xff3a22, 1),
  ];

  const dustCount = 1600;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustVelocity = new Float32Array(dustCount);
  for (let index = 0; index < dustCount; index++) {
    dustPositions[index * 3] = (random() - 0.5) * 260;
    dustPositions[index * 3 + 1] = 2 + random() * 170;
    dustPositions[index * 3 + 2] = -80 + random() * 440;
    dustVelocity[index] = 0.4 + random() * 0.9;
  }
  const dustPoints = createPoints(dustPositions, 1.4, 0xffc27a, 0.5);

  const cameraCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, 66, 380),
      new THREE.Vector3(0, 52, 250),
      new THREE.Vector3(-5, 42, 140),
      new THREE.Vector3(3, 39, 80),
      new THREE.Vector3(2, 41, 44),
      new THREE.Vector3(0, 42, 28),
    ],
    false,
    "centripetal"
  );
  const targetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 62, 0),
    new THREE.Vector3(0, 56, 0),
    new THREE.Vector3(0, 50, 0),
    new THREE.Vector3(0, 46, 0),
    new THREE.Vector3(0, 44.5, 0),
    new THREE.Vector3(0, 44, 0),
  ]);
  const facadeZ = 15;

  let composer;
  let bloom;
  let grade;
  if (
    THREE.EffectComposer &&
    THREE.RenderPass &&
    THREE.UnrealBloomPass &&
    THREE.ShaderPass
  ) {
    composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene, camera));
    bloom = new THREE.UnrealBloomPass(
      new THREE.Vector2(512, 512),
      0.8,
      0.75,
      0.5
    );
    composer.addPass(bloom);
    grade = new THREE.ShaderPass({
      uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
      vertexShader:
        "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: [
        "uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;",
        "float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }",
        "void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;",
        " c = c / (1. + c*.35);",
        " c *= vec3(1.04, 1.0, .94);",
        " vec2 q = vUv - .5; float v = smoothstep(.95, .25, length(q*vec2(1.1,1.)));",
        " c *= mix(.45, 1., v);",
        " c += (h(vUv*1000.) - .5) * .028;",
        " gl_FragColor = vec4(c, 1.); }",
      ].join("\n"),
    });
    grade.renderToScreen = true;
    composer.addPass(grade);
  }

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1 ? 62 : 42;
    camera.updateProjectionMatrix();
    if (composer) {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(width, height);
    }
  }

  window.addEventListener("resize", resize);
  resize();

  let target = clamp(options.progress || 0, 0, 1);
  let progress = target;
  let lastTime = performance.now();
  let time = 0;
  let animationFrame = 0;
  let visible = false;
  let active = options.active !== false;
  let destroyed = false;
  const cameraPoint = new THREE.Vector3();
  const targetPoint = new THREE.Vector3();

  function renderFrame(now) {
    animationFrame = 0;
    if (destroyed || !visible) return;

    const delta = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;
    time += delta;
    progress += (target - progress) * (reduce ? 1 : 1 - Math.exp(-delta * 4.5));
    const eased = progress + (smooth(progress) - progress) * 0.35;
    cameraCurve.getPoint(eased, cameraPoint);
    targetCurve.getPoint(eased, targetPoint);
    const sway = reduce ? 0 : 1 - progress * 0.8;
    camera.position.set(
      cameraPoint.x + Math.sin(time * 0.22) * 1.2 * sway,
      cameraPoint.y + Math.sin(time * 0.31) * 0.5 * sway,
      cameraPoint.z
    );
    camera.up.set(Math.sin(time * 0.17) * 0.012 * sway, 1, 0);
    camera.lookAt(targetPoint);
    sky.position.copy(camera.position);

    windowUniforms.uTime.value = time;
    beaconMaterial.color.setRGB(
      3 * (0.35 + 0.65 * (Math.sin(time * 2.2) > 0 ? 1 : 0.15)),
      0.2,
      0.1
    );

    if (!reduce) {
      for (const lane of lanes) {
        const positions = lane.geometry.attributes.position;
        const { direction, speed } = lane.userData;
        for (let index = 0; index < carCount; index++) {
          let z =
            positions.getZ(index) +
            direction * speed * delta * (0.6 + (index % 5) * 0.2);
          if (z < -60) z = 400;
          if (z > 400) z = -60;
          positions.setZ(index, z);
        }
        positions.needsUpdate = true;
      }

      const positions = dustPoints.geometry.attributes.position;
      for (let index = 0; index < dustCount; index++) {
        let y = positions.getY(index) + dustVelocity[index] * delta;
        if (y > 175) y = 2;
        positions.setY(index, y);
        positions.setX(
          index,
          positions.getX(index) + Math.sin(time * 0.3 + index) * 0.02
        );
      }
      positions.needsUpdate = true;
    }

    if (composer) {
      grade.uniforms.uTime.value = time % 10;
      composer.render(delta);
    } else {
      renderer.render(scene, camera);
    }

    animationFrame = requestAnimationFrame(renderFrame);
  }

  function startRendering() {
    if (!destroyed && active && visible && !animationFrame) {
      lastTime = performance.now();
      animationFrame = requestAnimationFrame(renderFrame);
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      startRendering();
    } else {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  });
  observer.observe(canvas);

  return {
    setProgress(value) {
      target = clamp(value, 0, 1);
    },
    setActive(value) {
      active = value;
      if (active) {
        startRendering();
      } else {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });
      DOT.dispose();
      composer?.renderTarget1?.dispose();
      composer?.renderTarget2?.dispose();
      bloom?.dispose?.();
      renderer.dispose();
    },
  };
}

function smooth(value) {
  return value * value * (3 - 2 * value);
}
