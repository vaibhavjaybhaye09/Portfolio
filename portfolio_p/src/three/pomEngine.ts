import * as THREE from "three";

export type PomStateName =
  | "Hello"
  | "Think"
  | "Idea"
  | "Walk"
  | "Sit"
  | "Dance"
  | "Shy"
  | "Yawn";

export interface PomStateMeta {
  id: number;
  key: string;
  label: PomStateName;
  duration: number;
}

export const POM_STATES: PomStateMeta[] = [
  { id: 1, key: "hello", label: "Hello", duration: 2.2 },
  { id: 2, key: "think", label: "Think", duration: 2.4 },
  { id: 3, key: "idea", label: "Idea", duration: 2.0 },
  { id: 4, key: "walk", label: "Walk", duration: 1.4 },
  { id: 5, key: "sit", label: "Sit", duration: 2.6 },
  { id: 6, key: "dance", label: "Dance", duration: 2.2 },
  { id: 7, key: "shy", label: "Shy", duration: 2.4 },
  { id: 8, key: "yawn", label: "Yawn", duration: 2.6 },
];

export interface PomTintMeta {
  id: number;
  name: string;
  body: string;
  soft: string;
  track: string;
  ball: string;
}

export const POM_TINTS: PomTintMeta[] = [
  { id: 0, name: "violet", body: "#8B5CF6", soft: "#EDE9FE", track: "#C4B5FD", ball: "#FFE01B" },
  { id: 1, name: "coral", body: "#FB7185", soft: "#FFE4E6", track: "#FDA4AF", ball: "#14B8A6" },
  { id: 2, name: "sky", body: "#38BDF8", soft: "#E0F2FE", track: "#7DD3FC", ball: "#F97316" },
  { id: 3, name: "butter", body: "#FACC15", soft: "#FEF9C3", track: "#FDE047", ball: "#7C3AED" },
  { id: 4, name: "teal", body: "#14B8A6", soft: "#CCFBF1", track: "#5EEAD4", ball: "#FB7185" },
];

export interface PomViewModel {
  clip: number;
  tint: number;
  xray: 0 | 1;
  speed: number;
  orbit: 0 | 1;
}

interface Pose {
  rootY: number;
  rootRotY: number;
  sx: number;
  sy: number;
  sz: number;
  pelvisY: number;
  torsoRx: number;
  torsoRy: number;
  torsoRz: number;
  headRx: number;
  headRy: number;
  headRz: number;
  lShX: number;
  lShZ: number;
  lElX: number;
  rShX: number;
  rShZ: number;
  rElX: number;
  lHipX: number;
  lHipZ: number;
  rHipX: number;
  rHipZ: number;
  happyEyes: number;
  blushBoost: number;
  mouthMode: number;
  showQ: number;
  showBang: number;
}

function makePose(): Pose {
  return {
    rootY: 0,
    rootRotY: 0,
    sx: 1,
    sy: 1,
    sz: 1,
    pelvisY: 0.72,
    torsoRx: 0,
    torsoRy: 0,
    torsoRz: 0,
    headRx: 0,
    headRy: 0,
    headRz: 0,
    lShX: 0,
    lShZ: -0.25,
    lElX: -0.2,
    rShX: 0,
    rShZ: 0.25,
    rElX: -0.2,
    lHipX: 0,
    lHipZ: 0,
    rHipX: 0,
    rHipZ: 0,
    happyEyes: 0,
    blushBoost: 0,
    mouthMode: 0,
    showQ: 0,
    showBang: 0,
  };
}

function evalStatePose(clipId: number, t: number): Pose {
  const p = makePose();
  const s = Math.sin;
  const c = Math.cos;

  if (clipId === 1) {
    // Hello: one arm up waving
    const a = t * Math.PI * 2;
    p.rootY = 0.03 * Math.abs(s(a));
    p.sy = 1 + 0.035 * s(a * 2);
    p.sx = p.sz = 1 - 0.018 * s(a * 2);
    p.torsoRz = -0.06;
    p.headRz = 0.1 * s(a);
    p.lShZ = -0.28 + 0.05 * s(a);
    p.rShZ = 2.25 + 0.38 * s(a * 2);
    p.rElX = -0.3 + 0.25 * c(a * 2);
    p.happyEyes = 1;
    p.mouthMode = 1;
  } else if (clipId === 2) {
    // Think: hand scratches head, other on belly, floating "?"
    const a = t * Math.PI * 2;
    p.torsoRx = 0.05;
    p.headRz = -0.14 + 0.04 * s(a);
    p.headRy = 0.14;
    p.rShX = -0.75;
    p.rShZ = 2.05 + 0.14 * s(a * 3);
    p.rElX = -1.15 + 0.18 * c(a * 3);
    p.lShX = -0.55;
    p.lShZ = 0.45;
    p.lElX = -0.85;
    p.showQ = 1;
  } else if (clipId === 3) {
    // Idea: arm shoots up, red "!" pops above head
    const a = Math.min(1, t * 2.2);
    const pop = Math.sin(Math.min(1, t * 3.0) * Math.PI);
    p.rootY = 0.12 * pop;
    p.sy = 1 + 0.11 * pop - 0.04 * (1 - pop);
    p.sx = p.sz = 1 / Math.sqrt(p.sy);
    p.rShZ = 2.75 * a;
    p.rElX = -0.08;
    p.lShZ = -0.45 * a;
    p.headRx = -0.08 * pop;
    p.mouthMode = 1;
    p.showBang = 1;
  } else if (clipId === 4) {
    // Walk: walk in place, arms swinging
    const a = t * Math.PI * 2;
    const step = s(a);
    p.rootY = 0.055 * Math.abs(step);
    p.sy = 1 - 0.04 * Math.abs(step);
    p.sx = p.sz = 1 + 0.02 * Math.abs(step);
    p.torsoRy = 0.14 * step;
    p.torsoRx = 0.06;
    p.lHipX = -0.68 * step;
    p.rHipX = 0.68 * step;
    p.lShX = 0.72 * step;
    p.rShX = -0.72 * step;
    p.lElX = -0.35;
    p.rElX = -0.35;
  } else if (clipId === 5) {
    // Sit: cross-legged, hands on knees, calm smile
    const a = t * Math.PI * 2;
    p.pelvisY = 0.48;
    p.sy = 0.96 + 0.02 * s(a);
    p.sx = p.sz = 1.04 - 0.01 * s(a);
    p.lHipX = -1.25;
    p.lHipZ = -0.45;
    p.rHipX = -1.25;
    p.rHipZ = 0.45;
    p.lShX = -0.62;
    p.lShZ = -0.15;
    p.lElX = -0.45;
    p.rShX = -0.62;
    p.rShZ = 0.15;
    p.rElX = -0.45;
    p.headRx = 0.04 * s(a);
    p.happyEyes = 1;
    p.mouthMode = 1;
  } else if (clipId === 6) {
    // Dance: arms up, hip sway, bounce, quick twirl
    const a = t * Math.PI * 2;
    const twirlProgress = t > 0.6 ? Math.min(1, (t - 0.6) / 0.35) : 0;
    const easeTwirl = twirlProgress * twirlProgress * (3 - 2 * twirlProgress);
    p.rootY = 0.09 * Math.abs(s(a * 2));
    p.rootRotY = easeTwirl * Math.PI * 2;
    p.sy = 1 + 0.06 * s(a * 2);
    p.sx = p.sz = 1 - 0.03 * s(a * 2);
    p.torsoRz = 0.18 * s(a);
    p.headRz = -0.12 * s(a);
    p.lShZ = -2.2 + 0.3 * s(a * 2);
    p.rShZ = 2.2 + 0.3 * c(a * 2);
    p.lHipZ = -0.16 * s(a);
    p.rHipZ = -0.16 * s(a);
    p.happyEyes = 1;
    p.mouthMode = 1;
  } else if (clipId === 7) {
    // Shy: hands cover face, cheeks deepen
    const a = t * Math.PI * 2;
    p.torsoRx = 0.08;
    p.headRx = 0.12;
    p.headRy = 0.15 * s(a);
    p.lShX = -1.35;
    p.lShZ = 0.55;
    p.lElX = -1.25;
    p.rShX = -1.35;
    p.rShZ = -0.55;
    p.rElX = -1.25;
    p.blushBoost = 1;
  } else if (clipId === 8) {
    // Yawn: big open mouth, arms stretch up
    const a = s(t * Math.PI);
    p.sy = 1 + 0.08 * a;
    p.sx = p.sz = 1 - 0.04 * a;
    p.headRx = -0.22 * a;
    p.lShZ = -2.55 * a - 0.25 * (1 - a);
    p.rShZ = 2.55 * a + 0.25 * (1 - a);
    p.lElX = -0.1;
    p.rElX = -0.1;
    p.mouthMode = a > 0.2 ? 2 : 0;
  }
  return p;
}

function lerpPose(a: Pose, b: Pose, t: number): Pose {
  const out = { ...a };
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    out[k] = a[k] + (b[k] - a[k]) * t;
  }
  return out;
}

export interface PomRig {
  root: THREE.Group;
  xrayGroup: THREE.Group;
  setTint: (tintId: number) => void;
  setClip: (clipId: number) => void;
  update: (
    rawDt: number,
    vm: PomViewModel,
    camera: THREE.Camera,
    extraYaw?: number,
    offsetX?: number
  ) => number;
  dispose: () => void;
}

export function createPomRig(): PomRig {
  const root = new THREE.Group();
  const xrayGroup = new THREE.Group();

  const disposables: { dispose: () => void }[] = [];

  const furUniforms = {
    uColor: { value: new THREE.Color(POM_TINTS[0].body) },
    uPrevColor: { value: new THREE.Color(POM_TINTS[0].body) },
    uSweep: { value: 1.0 },
    uXray: { value: 0.0 },
    uTime: { value: 0.0 },
    uKeyDir: { value: new THREE.Vector3(2.8, 4.6, 3.4).normalize() },
  };

  const wireMaterials: THREE.MeshBasicMaterial[] = [];

  function createFurMaterial(shellLayer: number, totalShells: number) {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: furUniforms.uColor,
        uPrevColor: furUniforms.uPrevColor,
        uSweep: furUniforms.uSweep,
        uXray: furUniforms.uXray,
        uTime: furUniforms.uTime,
        uKeyDir: furUniforms.uKeyDir,
        uLayer: { value: shellLayer },
        uLayers: { value: totalShells },
      },
      transparent: shellLayer > 0,
      depthWrite: shellLayer === 0,
      vertexShader: /* glsl */ `
        uniform float uLayer;
        uniform float uLayers;
        uniform float uTime;
        varying vec3 vNormalW;
        varying vec3 vPosLocal;
        varying vec3 vPosW;
        varying vec3 vViewDir;

        void main() {
          float h = uLayer / uLayers;
          float offset = h * 0.036;
          vec3 displaced = position + normal * offset;
          displaced.y -= h * h * 0.008;
          displaced.x += sin(uTime * 2.2 + position.y * 6.0) * h * 0.0035;

          vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
          vPosW = worldPos.xyz;
          vPosLocal = position;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform vec3 uPrevColor;
        uniform float uSweep;
        uniform float uXray;
        uniform float uLayer;
        uniform float uLayers;
        uniform vec3 uKeyDir;

        varying vec3 vNormalW;
        varying vec3 vPosLocal;
        varying vec3 vPosW;
        varying vec3 vViewDir;

        float hash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          float h = uLayer / uLayers;
          float sweepHeight = mix(-0.9, 1.4, uSweep);
          float mixMask = smoothstep(sweepHeight - 0.24, sweepHeight + 0.04, vPosW.y);
          vec3 baseTint = mix(uColor, uPrevColor, mixMask);

          float alpha = 1.0;
          if (uLayer > 0.0) {
            vec3 cell = floor(vPosLocal * 78.0);
            float strand = hash3(cell);
            if (strand < h * 0.78) discard;
            alpha = (1.0 - h * 0.72) * 0.68;
          }

          float ndl = max(dot(normalize(vNormalW), uKeyDir), 0.0);
          float wrap = clamp((dot(normalize(vNormalW), uKeyDir) + 0.55) / 1.55, 0.0, 1.0);
          float rim = pow(1.0 - max(dot(normalize(vNormalW), normalize(vViewDir)), 0.0), 2.4);
          float shadowAO = mix(0.62, 1.0, h);

          vec3 lit = baseTint * (0.48 + 0.54 * wrap) * shadowAO;
          lit += baseTint * 0.2 * ndl;
          lit += mix(baseTint, vec3(1.0), 0.65) * rim * 0.34;

          float finalAlpha = alpha * (1.0 - uXray * 0.96);
          if (finalAlpha < 0.02) discard;
          gl_FragColor = vec4(lit, finalAlpha);
        }
      `,
    });
    disposables.push(mat);
    return mat;
  }

  function addFuzzyPart(parent: THREE.Object3D, geometry: THREE.BufferGeometry) {
    disposables.push(geometry);
    const grp = new THREE.Group();
    const totalShells = 4;
    for (let i = 0; i <= totalShells; i++) {
      const m = new THREE.Mesh(geometry, createFurMaterial(i, totalShells));
      grp.add(m);
    }
    const wireMat = new THREE.MeshBasicMaterial({
      color: "#A78BFA",
      wireframe: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    wireMaterials.push(wireMat);
    disposables.push(wireMat);
    const wireMesh = new THREE.Mesh(geometry, wireMat);
    wireMesh.scale.setScalar(1.005);
    grp.add(wireMesh);
    parent.add(grp);
    return grp;
  }

  // Bone hierarchy
  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.72, 0);
  root.add(pelvis);

  const torso = new THREE.Group();
  pelvis.add(torso);

  // Chubby egg body
  const eggGeo = new THREE.SphereGeometry(0.56, 26, 20);
  const eggPos = eggGeo.attributes.position;
  for (let i = 0; i < eggPos.count; i++) {
    const x = eggPos.getX(i);
    const y = eggPos.getY(i);
    const z = eggPos.getZ(i);
    const normY = y / 0.56;
    const chubby = 1.0 + 0.14 * (1.0 - normY) * 0.5 - 0.08 * Math.max(0, normY);
    eggPos.setXYZ(i, x * chubby * 1.03, y * 1.24 + 0.16, z * chubby * 0.96);
  }
  eggGeo.computeVertexNormals();
  addFuzzyPart(torso, eggGeo);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.56, 0);
  torso.add(headGroup);

  const earGeo = new THREE.SphereGeometry(0.145, 16, 12);
  const leftEar = new THREE.Group();
  leftEar.position.set(-0.34, 0.19, -0.02);
  addFuzzyPart(leftEar, earGeo);
  headGroup.add(leftEar);

  const rightEar = new THREE.Group();
  rightEar.position.set(0.34, 0.19, -0.02);
  addFuzzyPart(rightEar, earGeo);
  headGroup.add(rightEar);

  // Antenna + glossy contrasting ball
  const antennaRoot = new THREE.Group();
  antennaRoot.position.set(0, 0.28, -0.01);
  headGroup.add(antennaRoot);

  const stalkGeo = new THREE.CylinderGeometry(0.018, 0.024, 0.26, 10);
  const stalkMat = new THREE.MeshStandardMaterial({ color: "#374151", roughness: 0.4 });
  disposables.push(stalkGeo, stalkMat);
  const stalk = new THREE.Mesh(stalkGeo, stalkMat);
  stalk.position.y = 0.13;
  antennaRoot.add(stalk);

  const antennaTip = new THREE.Group();
  antennaTip.position.set(0, 0.28, 0);
  antennaRoot.add(antennaTip);

  const ballGeo = new THREE.SphereGeometry(0.085, 18, 14);
  const ballMat = new THREE.MeshPhysicalMaterial({
    color: POM_TINTS[0].ball,
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  disposables.push(ballGeo, ballMat);
  antennaTip.add(new THREE.Mesh(ballGeo, ballMat));

  // Face features
  const faceGroup = new THREE.Group();
  faceGroup.position.set(0, -0.06, 0.5);
  headGroup.add(faceGroup);

  const eyeDotGeo = new THREE.SphereGeometry(0.036, 12, 10);
  const darkFeatureMat = new THREE.MeshStandardMaterial({ color: "#241C15", roughness: 0.25 });
  disposables.push(eyeDotGeo, darkFeatureMat);

  const leftEyeDot = new THREE.Mesh(eyeDotGeo, darkFeatureMat);
  leftEyeDot.position.set(-0.145, 0.04, 0.01);
  const rightEyeDot = new THREE.Mesh(eyeDotGeo, darkFeatureMat);
  rightEyeDot.position.set(0.145, 0.04, 0.01);
  faceGroup.add(leftEyeDot, rightEyeDot);

  const happyArcGeo = new THREE.TorusGeometry(0.044, 0.012, 8, 16, Math.PI);
  disposables.push(happyArcGeo);
  const leftEyeHappy = new THREE.Mesh(happyArcGeo, darkFeatureMat);
  leftEyeHappy.position.set(-0.145, 0.02, 0.015);
  const rightEyeHappy = new THREE.Mesh(happyArcGeo, darkFeatureMat);
  rightEyeHappy.position.set(0.145, 0.02, 0.015);
  leftEyeHappy.visible = false;
  rightEyeHappy.visible = false;
  faceGroup.add(leftEyeHappy, rightEyeHappy);

  const blushGeo = new THREE.SphereGeometry(0.072, 14, 10);
  const blushMat = new THREE.MeshStandardMaterial({
    color: "#FB7185",
    roughness: 0.85,
    transparent: true,
    opacity: 0.65,
  });
  disposables.push(blushGeo, blushMat);
  const leftCheek = new THREE.Mesh(blushGeo, blushMat);
  leftCheek.scale.set(1.25, 0.72, 0.38);
  leftCheek.position.set(-0.23, -0.055, -0.01);
  const rightCheek = new THREE.Mesh(blushGeo, blushMat);
  rightCheek.scale.set(1.25, 0.72, 0.38);
  rightCheek.position.set(0.23, -0.055, -0.01);
  faceGroup.add(leftCheek, rightCheek);

  const mouthDotGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const mouthSmileGeo = new THREE.TorusGeometry(0.048, 0.011, 8, 16, Math.PI);
  const mouthYawnGeo = new THREE.SphereGeometry(0.068, 14, 10);
  const mouthYawnMat = new THREE.MeshStandardMaterial({ color: "#991B1B", roughness: 0.5 });
  disposables.push(mouthDotGeo, mouthSmileGeo, mouthYawnGeo, mouthYawnMat);

  const mouthDot = new THREE.Mesh(mouthDotGeo, darkFeatureMat);
  mouthDot.scale.set(1.4, 0.75, 0.6);
  mouthDot.position.set(0, -0.075, 0.022);

  const mouthSmile = new THREE.Mesh(mouthSmileGeo, darkFeatureMat);
  mouthSmile.rotation.z = Math.PI;
  mouthSmile.position.set(0, -0.055, 0.02);
  mouthSmile.visible = false;

  const mouthYawn = new THREE.Mesh(mouthYawnGeo, mouthYawnMat);
  mouthYawn.scale.set(0.85, 1.25, 0.5);
  mouthYawn.position.set(0, -0.085, 0.018);
  mouthYawn.visible = false;

  faceGroup.add(mouthDot, mouthSmile, mouthYawn);

  // Noodle arms
  function makeLimbSegment(r: number, len: number) {
    const geo = new THREE.CapsuleGeometry(r, len, 6, 14);
    geo.translate(0, -len * 0.5, 0);
    return geo;
  }

  const leftShoulder = new THREE.Group();
  leftShoulder.position.set(-0.52, 0.22, 0.04);
  torso.add(leftShoulder);
  addFuzzyPart(leftShoulder, makeLimbSegment(0.095, 0.24));
  const leftElbow = new THREE.Group();
  leftElbow.position.set(0, -0.24, 0);
  leftShoulder.add(leftElbow);
  addFuzzyPart(leftElbow, makeLimbSegment(0.09, 0.22));
  const leftHand = new THREE.Group();
  leftHand.position.set(0, -0.23, 0);
  leftElbow.add(leftHand);

  const rightShoulder = new THREE.Group();
  rightShoulder.position.set(0.52, 0.22, 0.04);
  torso.add(rightShoulder);
  addFuzzyPart(rightShoulder, makeLimbSegment(0.095, 0.24));
  const rightElbow = new THREE.Group();
  rightElbow.position.set(0, -0.24, 0);
  rightShoulder.add(rightElbow);
  addFuzzyPart(rightElbow, makeLimbSegment(0.09, 0.22));
  const rightHand = new THREE.Group();
  rightHand.position.set(0, -0.23, 0);
  rightElbow.add(rightHand);

  // Stubby legs
  const legGeo = new THREE.CapsuleGeometry(0.125, 0.16, 6, 14);
  legGeo.translate(0, -0.14, 0);

  const leftHip = new THREE.Group();
  leftHip.position.set(-0.22, -0.34, 0.02);
  pelvis.add(leftHip);
  addFuzzyPart(leftHip, legGeo);
  const leftFoot = new THREE.Group();
  leftFoot.position.set(0, -0.26, 0.04);
  leftHip.add(leftFoot);

  const rightHip = new THREE.Group();
  rightHip.position.set(0.22, -0.34, 0.02);
  pelvis.add(rightHip);
  addFuzzyPart(rightHip, legGeo);
  const rightFoot = new THREE.Group();
  rightFoot.position.set(0, -0.26, 0.04);
  rightHip.add(rightFoot);

  // Floating "?" & Red "!" Sprites
  function makeSymbolSprite(text: string, color: string) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.font = "900 92px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#FFFFFF";
      ctx.strokeText(text, 64, 68);
      ctx.fillStyle = color;
      ctx.fillText(text, 64, 68);
    }
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0 });
    disposables.push(tex, mat);
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.38, 0.38, 1);
    return sp;
  }

  const spriteQ = makeSymbolSprite("?", "#7C3AED");
  spriteQ.position.set(0.36, 0.62, 0.15);
  headGroup.add(spriteQ);

  const spriteBang = makeSymbolSprite("!", "#EF4444");
  spriteBang.position.set(0, 0.72, 0.12);
  headGroup.add(spriteBang);

  // X-ray skeleton overlay
  const spineNodes = [pelvis, torso, headGroup, antennaRoot, antennaTip];
  const spineGeo = new THREE.BufferGeometry().setFromPoints(
    spineNodes.map(() => new THREE.Vector3())
  );
  const spineMat = new THREE.LineBasicMaterial({
    color: "#F97316",
    transparent: true,
    opacity: 0,
    depthTest: false,
  });
  disposables.push(spineGeo, spineMat);
  const spineLine = new THREE.Line(spineGeo, spineMat);
  spineLine.renderOrder = 20;
  xrayGroup.add(spineLine);

  const boneChains = [
    [torso, leftShoulder, leftElbow, leftHand],
    [torso, rightShoulder, rightElbow, rightHand],
    [pelvis, leftHip, leftFoot],
    [pelvis, rightHip, rightFoot],
    [headGroup, leftEar],
    [headGroup, rightEar],
  ];

  const chainLines = boneChains.map((chain) => {
    const geo = new THREE.BufferGeometry().setFromPoints(
      chain.map(() => new THREE.Vector3())
    );
    const mat = new THREE.LineDashedMaterial({
      color: "#3B82F6",
      dashSize: 0.06,
      gapSize: 0.04,
      transparent: true,
      opacity: 0,
      depthTest: false,
    });
    disposables.push(geo, mat);
    const line = new THREE.Line(geo, mat);
    line.renderOrder = 21;
    xrayGroup.add(line);
    return { chain, line, mat };
  });

  const allJointNodes = [
    pelvis,
    torso,
    headGroup,
    antennaRoot,
    antennaTip,
    leftEar,
    rightEar,
    leftShoulder,
    leftElbow,
    leftHand,
    rightShoulder,
    rightElbow,
    rightHand,
    leftHip,
    leftFoot,
    rightHip,
    rightFoot,
  ];
  const jointSqGeo = new THREE.PlaneGeometry(0.055, 0.055);
  const jointSqMat = new THREE.MeshBasicMaterial({
    color: "#2563EB",
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthTest: false,
  });
  disposables.push(jointSqGeo, jointSqMat);
  const jointSquares = allJointNodes.map((node) => {
    const mesh = new THREE.Mesh(jointSqGeo, jointSqMat);
    mesh.renderOrder = 22;
    xrayGroup.add(mesh);
    return { node, mesh };
  });

  // Playback state
  let currentClip = 1;
  let prevClip = 1;
  let clipTime = 0;
  let prevClipTime = 0;
  let blendAlpha = 1.0;

  let currentTint = 0;
  let sweepProgress = 1.0;
  let currentXrayMix = 0.0;

  let antVelX = 0;
  let antVelZ = 0;
  let antAngX = 0;
  let antAngZ = 0;
  const tmpVec = new THREE.Vector3();

  function setClip(clipId: number) {
    if (clipId === currentClip) return;
    prevClip = currentClip;
    prevClipTime = clipTime;
    currentClip = clipId;
    clipTime = 0;
    blendAlpha = 0;
  }

  function setTint(tintId: number) {
    if (tintId === currentTint) return;
    currentTint = tintId;
    furUniforms.uPrevColor.value.copy(furUniforms.uColor.value);
    const tn = POM_TINTS[tintId] ?? POM_TINTS[0];
    furUniforms.uColor.value.set(tn.body);
    ballMat.color.set(tn.ball);
    sweepProgress = 0;
  }

  function update(
    rawDt: number,
    vm: PomViewModel,
    camera: THREE.Camera,
    extraYaw = 0,
    offsetX = 0
  ): number {
    const dt = rawDt * vm.speed;
    furUniforms.uTime.value += dt;

    if (vm.clip !== currentClip) setClip(vm.clip);
    if (vm.tint !== currentTint) setTint(vm.tint);

    if (sweepProgress < 1) {
      sweepProgress = Math.min(1, sweepProgress + rawDt * 1.55);
    }
    furUniforms.uSweep.value = sweepProgress;

    currentXrayMix += (vm.xray - currentXrayMix) * Math.min(1, rawDt * 8.5);
    furUniforms.uXray.value = currentXrayMix;
    wireMaterials.forEach((m) => {
      m.opacity = currentXrayMix * 0.42;
    });
    spineMat.opacity = currentXrayMix * 0.95;
    chainLines.forEach(({ mat }) => {
      mat.opacity = currentXrayMix * 0.92;
    });
    jointSqMat.opacity = currentXrayMix * 0.95;

    const currMeta = POM_STATES.find((s) => s.id === currentClip) ?? POM_STATES[0];
    const prevMeta = POM_STATES.find((s) => s.id === prevClip) ?? POM_STATES[0];
    clipTime += dt / currMeta.duration;
    prevClipTime += dt / prevMeta.duration;
    const loopedCurr = clipTime % 1;
    const loopedPrev = prevClipTime % 1;

    if (blendAlpha < 1) {
      blendAlpha = Math.min(1, blendAlpha + rawDt / 0.4);
    }
    const smoothBlend = blendAlpha * blendAlpha * (3 - 2 * blendAlpha);
    const poseA = evalStatePose(prevClip, loopedPrev);
    const poseB = evalStatePose(currentClip, loopedCurr);
    const p = lerpPose(poseA, poseB, smoothBlend);

    root.position.x = THREE.MathUtils.lerp(root.position.x, offsetX, Math.min(1, rawDt * 5.2));
    root.position.y = p.rootY;
    root.rotation.y = p.rootRotY + extraYaw;
    root.scale.set(p.sx, p.sy, p.sz);

    pelvis.position.y = p.pelvisY;
    torso.rotation.set(p.torsoRx, p.torsoRy, p.torsoRz);
    headGroup.rotation.set(p.headRx, p.headRy, p.headRz);

    // Spring follow-through for antenna
    const targetAntX = -p.torsoRx * 1.4 - p.headRx * 1.1;
    const targetAntZ = -p.torsoRz * 1.5 - p.headRz * 1.1;
    antVelX = (antVelX + (targetAntX - antAngX) * 65 * rawDt) * Math.exp(-8 * rawDt);
    antVelZ = (antVelZ + (targetAntZ - antAngZ) * 65 * rawDt) * Math.exp(-8 * rawDt);
    antAngX += antVelX * rawDt;
    antAngZ += antVelZ * rawDt;
    antennaRoot.rotation.set(antAngX, 0, antAngZ);

    leftShoulder.rotation.set(p.lShX, 0, p.lShZ);
    leftElbow.rotation.set(p.lElX, 0, 0);
    rightShoulder.rotation.set(p.rShX, 0, p.rShZ);
    rightElbow.rotation.set(p.rElX, 0, 0);
    leftHip.rotation.set(p.lHipX, 0, p.lHipZ);
    rightHip.rotation.set(p.rHipX, 0, p.rHipZ);

    const showHappy = p.happyEyes > 0.5;
    leftEyeDot.visible = !showHappy;
    rightEyeDot.visible = !showHappy;
    leftEyeHappy.visible = showHappy;
    rightEyeHappy.visible = showHappy;

    mouthDot.visible = p.mouthMode < 0.5;
    mouthSmile.visible = p.mouthMode >= 0.5 && p.mouthMode < 1.5;
    mouthYawn.visible = p.mouthMode >= 1.5;

    const cheekScale = 1 + p.blushBoost * 0.45;
    leftCheek.scale.set(1.25 * cheekScale, 0.72 * cheekScale, 0.38);
    rightCheek.scale.set(1.25 * cheekScale, 0.72 * cheekScale, 0.38);
    blushMat.opacity = 0.62 + p.blushBoost * 0.33;

    spriteQ.material.opacity = p.showQ;
    spriteQ.position.y = 0.62 + Math.sin(furUniforms.uTime.value * 3.6) * 0.04;
    spriteBang.material.opacity = p.showBang;
    spriteBang.scale.setScalar(
      0.36 + p.showBang * 0.06 * Math.sin(furUniforms.uTime.value * 8.0)
    );

    if (currentXrayMix > 0.01) {
      root.updateMatrixWorld(true);
      const sArr = spineGeo.attributes.position as THREE.BufferAttribute;
      spineNodes.forEach((n, i) => {
        n.getWorldPosition(tmpVec);
        sArr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
      });
      sArr.needsUpdate = true;

      chainLines.forEach(({ chain, line }) => {
        const posAttr = line.geometry.attributes.position as THREE.BufferAttribute;
        chain.forEach((n, i) => {
          n.getWorldPosition(tmpVec);
          posAttr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
        });
        posAttr.needsUpdate = true;
        line.computeLineDistances();
      });

      jointSquares.forEach(({ node, mesh }) => {
        node.getWorldPosition(tmpVec);
        mesh.position.copy(tmpVec);
        mesh.quaternion.copy(camera.quaternion);
      });
    }

    return loopedCurr;
  }

  function dispose() {
    disposables.forEach((d) => d.dispose());
  }

  return { root, xrayGroup, setTint, setClip, update, dispose };
}
