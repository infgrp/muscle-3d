// ═════════════════════════ 근육 실험실 ═════════════════════════
const INFO = {
  bone: "<b>뼈</b> — 골격근은 힘줄로 뼈에 붙어 있다. 근육이 수축하면 힘줄이 뼈를 당겨 관절이 움직인다.",
  biceps: "<b>위팔두갈래근(이두근)</b> — 수축하면 팔꿈치 관절이 굽혀진다. 이때 반대쪽의 위팔세갈래근은 이완한다(<b>길항 작용</b>).",
  triceps: "<b>위팔세갈래근(삼두근)</b> — 수축하면 팔이 펴진다. 위팔두갈래근과 서로 반대로 작용한다.",
  tendon: "<b>힘줄</b> — 근육을 뼈에 붙이는 질긴 결합 조직.",
  fascicle: "<b>근육 섬유 다발</b> — 근육 섬유(근육 세포) 여러 개가 막으로 싸여 다발을 이룬 것. 근육은 이 다발 여러 개로 되어 있다.",
  fiber: "<b>근육 섬유(근육 세포)</b> — 여러 세포가 합쳐져 만들어진 길고 굵은 세포. 그래서 <b>핵이 여러 개</b>이다. 안에 근육 원섬유가 가득 차 있다.",
  sheath: "<b>막(결합 조직)</b> — 근육 섬유 다발을 감싼다.",
  cap: "<b>모세 혈관</b> — 근육 섬유에 산소와 포도당을 공급하고 이산화 탄소를 가져간다.",
  motor: "<b>운동 뉴런의 축삭 돌기</b> — 근육 섬유에 흥분을 전달한다. 운동 뉴런 하나가 근육 섬유 여러 개를 맡는다.",
  nuc: "<b>핵</b> — 근육 섬유 한 개에 핵이 여러 개 있다. 세포막 바로 아래 가장자리에 있다.",
  mf: "<b>근육 원섬유</b> — 근육 섬유 안에 가득한 가는 섬유. 액틴 필라멘트와 마이오신 필라멘트가 규칙적으로 배열되어 <b>가로무늬</b>가 보인다.",
  mito: "<b>미토콘드리아</b> — 근육 원섬유 사이에 많다. 세포 호흡으로 수축에 필요한 ATP를 만든다.",
  Z: "<b>Z선</b> — 근육 원섬유 마디(근절)의 경계. 액틴 필라멘트가 Z선에 붙어 있다. Z선에서 다음 Z선까지가 근절 하나이다.",
  A: "<b>A대(암대)</b> — 마이오신 필라멘트가 있는 부분으로 어둡게 보인다. 길이는 마이오신 필라멘트 길이와 같아 <b>수축해도 변하지 않는다</b>.",
  I: "<b>I대(명대)</b> — 액틴 필라멘트만 있는 부분으로 밝게 보인다. 수축하면 <b>짧아진다</b>.",
  H: "<b>H대</b> — A대 가운데에서 마이오신 필라멘트만 있는 부분. 수축하면 <b>짧아진다</b>.",
  M: "<b>M선</b> — A대(근절)의 한가운데. 마이오신 필라멘트를 붙잡아 준다.",
  actin: "<b>액틴 필라멘트</b>(가는 필라멘트) — 액틴 단백질 구슬이 두 줄로 꼬인 모양. Z선에 붙어 있고, 수축할 때 M선 쪽으로 미끄러져 들어간다.",
  myosin: "<b>마이오신 필라멘트</b>(굵은 필라멘트) — 마이오신 머리가 옆으로 튀어나와 있다. 머리가 액틴에 붙었다 떨어지기를 되풀이하며 액틴을 당긴다.",
  head: "<b>마이오신 머리</b> — ATP를 분해하는 효소 부위가 있다. 액틴에 붙어(교차 다리) 고개를 젖히듯 움직여 액틴 필라멘트를 M선 쪽으로 당긴다.",
  tropo: "<b>트로포마이오신</b> — 액틴 필라멘트를 따라 길게 감긴 단백질. 이완 상태에서는 액틴의 마이오신 결합 부위를 가린다.",
  tropn: "<b>트로포닌</b> — 트로포마이오신에 붙은 단백질. Ca²⁺이 결합하면 모양이 바뀌어 트로포마이오신을 옆으로 밀어낸다.",
  site: "<b>마이오신 결합 부위</b> — 액틴 위의 자리. 트로포마이오신이 비켜나야 마이오신 머리가 붙을 수 있다.",
  ca: "<b>Ca²⁺</b> — 근소포체에서 나와 트로포닌에 결합하면 수축이 시작된다. 근소포체로 다시 들어가면(능동 수송) 근육이 이완한다.",
  atp: "<b>ATP</b> — 마이오신 머리에 결합하면 머리가 액틴에서 떨어진다. ATP가 ADP와 무기 인산(Pi)으로 분해될 때 나온 에너지로 머리가 다시 젖혀진다(장전).",
  adp: "<b>ADP + Pi</b> — ATP가 분해된 산물. 교차 다리가 힘을 낼 때(액틴을 당길 때) 머리에서 떨어져 나간다.",
  nmj: "<b>신경근 접합부</b> — 운동 뉴런의 축삭 돌기 말단과 근육 섬유가 만나는 시냅스. 아세틸콜린이 분비되어 근육 섬유막을 탈분극시킨다.",
  ach: "<b>아세틸콜린</b> — 신경근 접합부에서 분비되는 신경 전달 물질. 근육 섬유막의 수용체에 결합한다.",
  sarco: "<b>근육 섬유막</b> — 근육 섬유의 세포막. 흥분(활동 전위)이 막을 따라 전도된다.",
  ttub: "<b>T관(가로 세관)</b> — 근육 섬유막이 안으로 깊이 들어간 관. 막의 흥분을 근육 섬유 깊숙이까지 빠르게 전달한다.",
  sr: "<b>근소포체</b> — 근육 원섬유를 그물처럼 감싼 소포체. Ca²⁺을 저장하고 있다가 흥분이 오면 내보내고, 이완할 때 ATP를 써서 다시 거두어들인다.",
};
const XQ = B.Quaternion.RotationAxis(new V(0, 0, 1), -Math.PI / 2);   // 원기둥의 y축 → x축
const XQn = () => XQ.clone();
function instStatic(mesh, list) {   // 정적인 얇은 인스턴스(p, s, q)
  const buf = new Float32Array(16 * list.length), Mx = new B.Matrix(), sc = new V();
  list.forEach((o, i) => { sc.set(o.s[0], o.s[1], o.s[2]); B.Matrix.ComposeToRef(sc, o.q || XQ, o.p, Mx); Mx.copyToArray(buf, i * 16); });
  mesh.thinInstanceSetBuffer("matrix", buf, 16, true); mesh.alwaysSelectAsActiveMesh = true; return mesh;
}
// 가로무늬(근절) 색
const BC = { I: "#f4c3cb", A: "#b8344a", H: "#d9687c", Z: "#4a2a78", M: "#ffd27a" };
const AF = 1.6 / 3.0, HF = 1.0 / 3.0;   // 이완 상태 근절 3.0 µm 에서 A대 1.6, H대 1.0 µm
function bandAcc() { return { I: [], A: [], H: [], Z: [] }; }
function bandRod(acc, x0, nS, S, p, r) {   // x0부터 근절 nS개, 축의 y·z = p
  const A = AF * S, H = HF * S;
  for (let k = 0; k < nS; k++) {
    const xs = x0 + k * S, a0 = xs + (S - A) / 2, h0 = xs + (S - H) / 2, h1 = h0 + H, a1 = a0 + A;
    const seg = (key, u0, u1, rr0 = r) => acc[key].push({ p: new V((u0 + u1) / 2, p.y, p.z), s: [2 * rr0, u1 - u0, 2 * rr0] });
    seg("I", xs, a0); seg("A", a0, h0); seg("H", h0, h1); seg("A", h1, a1); seg("I", a1, xs + S);
    seg("Z", xs - 0.04 * S, xs + 0.04 * S, r * 1.03);
  }
  acc.Z.push({ p: new V(x0 + nS * S, p.y, p.z), s: [2.06 * r, 0.08 * S, 2.06 * r] });
}
function bandFlush(acc, parent, alpha = 1) {
  const out = [];
  for (const k of ["I", "A", "H", "Z"]) {
    if (!acc[k].length) continue;
    const m = instStatic(cylM(18), acc[k]); m.material = M(BC[k], { e: 0.25, a: alpha }); m.metadata = { info: INFO[k === "I" ? "I" : k === "A" ? "A" : k === "H" ? "H" : "Z"] };
    if (parent) m.parent = parent; out.push(m);
  }
  return out;
}
function stripeMat(name, reps, alpha = 1) {   // 근육 섬유 겉의 가로무늬
  const dt = new B.DynamicTexture(name, { width: 8, height: 256 }, scene, true), g = dt.getContext();
  const band = (y0, y1, c) => { g.fillStyle = c; g.fillRect(0, y0 * 256, 8, (y1 - y0) * 256 + 1); };
  const a0 = (1 - AF) / 2, h0 = (1 - HF) / 2;
  band(0, 1, BC.I); band(a0, 1 - a0, BC.A); band(h0, 1 - h0, BC.H); band(0, 0.03, BC.Z); band(0.97, 1, BC.Z);
  dt.update(); dt.wrapV = B.Texture.WRAP_ADDRESSMODE; dt.vScale = reps;
  const m = new B.StandardMaterial(name, scene); m.diffuseTexture = dt; m.emissiveColor = new C3(0.22, 0.12, 0.14); m.specularColor = new C3(0.25, 0.25, 0.25);
  if (alpha < 1) { m.alpha = alpha; } return m;
}
function mitoM(p, rot, len, rad, parent) {
  const nd = new B.TransformNode("mito", scene); nd.position = p; nd.rotation = rot; if (parent) nd.parent = parent;
  const o = B.MeshBuilder.CreateCapsule("mo", { radius: rad, height: len, tessellation: 16, subdivisions: 2 }, scene);
  o.parent = nd; o.material = M("#ff9a5a", { a: 0.55, e: 0.3 }); o.metadata = { info: INFO.mito };
  const n = Math.max(3, Math.round(len / 0.26));
  for (let k = 1; k < n; k++) { const c = B.MeshBuilder.CreateBox("cr", { width: rad * 1.2, height: 0.04, depth: rad * 1.05 }, scene); c.parent = nd; c.position.set((k % 2 ? 1 : -1) * rad * 0.3, -len / 2 + rad * 0.7 + ((len - rad * 1.4) * k) / n, 0); c.material = M("#ffcf96", { e: 0.4 }); c.isPickable = false; }
  return nd;
}
function hexPts(rMax, a) {   // 원 안의 육각 격자점
  const out = [];
  for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) { const y = a * (i + j / 2), z = a * j * Math.sqrt(3) / 2; if (y * y + z * z <= rMax * rMax) out.push([y, z]); }
  return out;
}
function groupMeshes(nd) { return nd.getChildMeshes(false); }
function fade(list, nd, a) { nd.setEnabled(a > 0.01); if (a > 0.01) list.forEach((m) => (m.visibility = a)); }

// ───────── 근절(활주설) 3D 격자: ①의 마지막 단계와 ②에서 같이 쓴다 ─────────
const SU = 6;   // 1 µm = 6 단위
const THICK = 1.6 * SU, THIN = 1.0 * SU;
function buildSarc(parent, la = 1.55) {
  const S = { la };
  const root = new B.TransformNode("sarc", scene); if (parent) root.parent = parent; S.root = root;
  const thick = []; for (const [y, z] of [[0, 0], ...[0, 1, 2, 3, 4, 5].map((k) => [la * Math.cos((k * Math.PI) / 3), la * Math.sin((k * Math.PI) / 3)])]) thick.push([y, z]);
  const thin = [];
  for (const [y, z] of thick) for (let k = 0; k < 6; k++) {
    const a = Math.PI / 6 + (k * Math.PI) / 3, q = [y + (la / Math.sqrt(3)) * Math.cos(a), z + (la / Math.sqrt(3)) * Math.sin(a)];
    if (!thin.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 0.05)) thin.push(q);
  }
  S.thick = thick; S.thin = thin;
  // 마이오신 필라멘트(굵은)와 M선
  const tl = thick.map(([y, z]) => ({ p: new V(0, y, z), s: [0.26, THICK, 0.26] }));
  const tm = instStatic(cylM(14), tl); tm.parent = root; tm.material = M("#9c2a44", { e: 0.25 }); tm.metadata = { info: INFO.myosin };
  const mline = B.MeshBuilder.CreateCylinder("ml", { height: 0.1, diameter: 2 * la + 0.4, tessellation: 6 }, scene); mline.rotationQuaternion = XQn(); mline.parent = root;
  mline.material = M(BC.M, { a: 0.3, e: 0.4 }); mline.metadata = { info: INFO.M };
  // 마이오신 머리(가운데 맨 부분 제외)
  const heads = [];
  thick.forEach(([y, z], ti) => {
    for (let x = 0.7; x <= THICK / 2 - 0.2; x += 0.36) for (const sx of [-1, 1]) {
      const k = Math.round(x / 0.36) + ti, a = Math.PI / 6 + ((k % 6) * Math.PI) / 3;
      heads.push({ b: new V(sx * x, y, z), rad: new V(0, Math.cos(a), Math.sin(a)), sx, ph: rr(0, 1), x });
    }
  });
  S.heads = heads; S.hD = new Dyn(sphereM(10), heads.length, "#e0526f", INFO.head, M("#ffffff", { e: 0.3 }));
  S.hD.m.parent = root;
  // 액틴 필라멘트: Z선에 붙은 두 묶음(왼쪽·오른쪽 노드를 움직인다)
  S.side = [-1, 1].map((sx) => {
    const nd = new B.TransformNode("zs", scene); nd.parent = root;
    const beads = [];
    for (const [y, z] of thin) for (let k = 0; k < 30; k++) for (let s = 0; s < 2; s++) {
      const x = -sx * (0.12 + k * 0.2), a = k * 0.55 + s * Math.PI;
      beads.push({ p: new V(x, y + 0.055 * Math.cos(a), z + 0.055 * Math.sin(a)), s: [0.13, 0.13, 0.13], q: B.Quaternion.Identity() });
    }
    const bm = instStatic(sphereM(6), beads); bm.parent = nd; bm.material = M("#f08aa6", { e: 0.3 }); bm.metadata = { info: INFO.actin };
    const zd = B.MeshBuilder.CreateCylinder("zd", { height: 0.16, diameter: 2 * la + 1.4, tessellation: 6 }, scene); zd.rotationQuaternion = XQn(); zd.parent = nd;
    zd.material = M(BC.Z, { a: 0.6, e: 0.35 }); zd.metadata = { info: INFO.Z };
    return nd;
  });
  // 아래쪽 띠(A·I·H대 길이 표시)
  const yb = -la - 1.2;
  S.bar = {};
  for (const [k, col, dy] of [["A", BC.A, 0], ["H", "#ffd27a", -0.55], ["I0", BC.I, 0], ["I1", BC.I, 0]]) {
    const b = B.MeshBuilder.CreateBox("bar", { width: 1, height: 0.3, depth: 0.3 }, scene); b.parent = root; b.position.set(0, yb + dy, 0);
    b.material = M(col, { e: 0.45 }); b.metadata = { info: INFO[k[0]] }; S.bar[k] = b;
  }
  S.yb = yb;
  S.set = (L, cyc, act) => {   // L: 근절 길이(단위), cyc: 교차 다리 순환 위상, act: 활성(0~1)
    S.L = L; S.side[0].position.x = -L / 2; S.side[1].position.x = L / 2;
    const tip = L / 2 - THIN;   // 액틴 끝의 |x|
    const dir = new V();
    heads.forEach((h, i) => {
      const over = h.x >= tip - 0.05;   // 이 머리 앞에 액틴이 있다
      let phi = 0.75;
      if (over && act > 0) { const u = (cyc + h.ph) % 1; phi = lerp(0.75, u < 0.6 ? lerp(0.75, -0.35, u / 0.6) : lerp(-0.35, 0.75, (u - 0.6) / 0.4), act); }
      dir.copyFrom(h.rad).scaleInPlace(Math.cos(phi)); dir.x += -h.sx * Math.sin(phi);
      const p = h.b.add(h.rad.scale(0.2)).add(dir.scale(0.2));
      S.hD.set(i, p, dir, 0.16, 0.42, 0.16);
    });
    S.hD.flush();
    const A = THICK, H = Math.max(0, 2 * tip), I = L / 2 - THICK / 2;
    S.bar.A.scaling.x = A; S.bar.H.scaling.x = Math.max(0.001, H); S.bar.H.setEnabled(H > 0.02);
    S.bar.I0.scaling.x = I; S.bar.I0.position.x = -(THICK / 2 + I / 2); S.bar.I1.scaling.x = I; S.bar.I1.position.x = THICK / 2 + I / 2;
  };
  return S;
}

// ═════════════════════════ ① 골격근의 구조 ═════════════════════════
const N1 = {};
const ST1 = [
  { n: "골격근", t0: 0, t1: 6, d: "골격근은 <b>힘줄</b>로 뼈에 붙어 있다. 위팔두갈래근이 수축하면 팔이 굽혀지고, 이때 위팔세갈래근은 이완한다." },
  { n: "근육 섬유 다발", t0: 6, t1: 11, d: "근육을 잘라 보면 <b>근육 섬유 다발</b>이 여러 개 있고, 다발은 <b>근육 섬유(근육 세포)</b> 여러 개로 되어 있다." },
  { n: "근육 섬유(근육 세포)", t0: 11, t1: 16, d: "근육 섬유는 길고 굵은 세포로 <b>핵이 여러 개</b>이다. 안에 <b>근육 원섬유</b>가 가득 차 있고 겉에 가로무늬가 보인다." },
  { n: "근육 원섬유", t0: 16, t1: 21, d: "근육 원섬유에는 밝은 <b>I대</b>와 어두운 <b>A대</b>가 번갈아 있다. Z선에서 Z선까지가 <b>근육 원섬유 마디(근절)</b>이다." },
  { n: "근절의 필라멘트", t0: 21, t1: 27, d: "근절은 <b>액틴 필라멘트</b>(가는)와 <b>마이오신 필라멘트</b>(굵은)가 겹쳐 배열된 것이다. 아래 띠는 A대·I대·H대의 길이를 나타낸다." }];
const CAM1 = [[new V(-0.5, 0.6, 0), 21, -Math.PI / 2 - 0.25, 1.32], [new V(-0.5, 0, 0), 20, -Math.PI / 2 - 0.55, 1.25], [new V(-1, 0, 0), 19, -Math.PI / 2 - 0.6, 1.2],
  [new V(0, -1.4, 0), 21, -Math.PI / 2 - 0.12, 1.35], [new V(0, -0.6, 0), 22, -Math.PI / 2 - 0.42, 1.28]];
function buildStruct() {
  seed = 5; N1.G = []; N1.L = []; N1.vis = null;
  const grp = () => { const g = new B.TransformNode("lv", scene); N1.G.push(g); return g; };
  // ── 1. 팔: 뼈, 위팔두갈래근, 위팔세갈래근 ──
  const g1 = grp(), bone = M("#efe6d2", { e: 0.2 });
  const hum = []; for (let i = 0; i <= 20; i++) hum.push(new V(lerp(-7.6, 4.9, i / 20), 0.08 * Math.sin(i * 0.4), 0));
  tube(hum, (u) => 0.42 + 0.4 * (smooth(0.12, 0, u) + smooth(0.9, 1, u)), bone, INFO.bone, 20).parent = g1;
  const sh = lumpy(2.0, 1.1, 0.06); sh.position.set(-8.2, 0.2, 0); sh.material = bone; sh.metadata = { info: INFO.bone }; sh.parent = g1;
  const E = new B.TransformNode("elbow", scene); E.parent = g1; E.position.set(5.05, 0, 0); N1.E = E;
  for (const [z, r] of [[0.3, 0.3], [-0.3, 0.25]]) { const c = B.MeshBuilder.CreateCylinder("fa", { height: 6.6, diameter: 2 * r, tessellation: 18 }, scene); c.rotationQuaternion = XQn(); c.position.set(3.3, 0, z); c.material = bone; c.metadata = { info: INFO.bone }; c.parent = E; }
  const fist = lumpy(1.7, 2.3, 0.1); fist.parent = E; fist.position.set(7.2, 0, 0); fist.scaling.set(1.1, 0.9, 0.8); fist.material = M("#e9b79a", { a: 0.85, e: 0.2 }); fist.isPickable = false;
  const tri = []; for (let i = 0; i <= 20; i++) { const x = lerp(-7.2, 5.6, i / 20); tri.push(new V(x, -0.75 - 0.15 * Math.sin((i / 20) * Math.PI), 0)); }
  tube(tri, (u) => 0.15 + 0.85 * Math.sin(Math.PI * u) ** 0.9, M("#c9506a", { a: 0.75, e: 0.2 }), INFO.triceps, 24).parent = g1;
  const NP = 25;
  const mk = (n, mat, info, tess) => { const path = []; for (let i = 0; i < n; i++) path.push(new V(i, 0, 0)); const m = B.MeshBuilder.CreateTube("bt", { path, radius: 0.1, tessellation: tess, updatable: true, cap: B.Mesh.CAP_ALL }, scene); m.material = mat; m.metadata = { info }; m.parent = g1; return m; };
  N1.bel = mk(NP, M("#e0566e", { a: 0.5, e: 0.2 }), INFO.biceps, 28);
  N1.fas = []; for (let k = 0; k < 7; k++) N1.fas.push({ m: mk(NP, M("#a8243c", { e: 0.25 }), INFO.fascicle, 12), a: (k / 7) * 2 * Math.PI, rr: k === 6 ? 0 : 0.52 });
  N1.tdn = [mk(8, M("#f3ecdc", { e: 0.3 }), INFO.tendon, 10), mk(8, M("#f3ecdc", { e: 0.3 }), INFO.tendon, 10)];
  // ── 2. 근육 섬유 다발 ──
  const g2 = grp();
  const shp = B.MeshBuilder.CreateCylinder("shp", { height: 10, diameter: 6.6, tessellation: 48, cap: B.Mesh.NO_CAP }, scene); shp.rotationQuaternion = XQn(); shp.position.x = -4;
  shp.material = memMat("#e28a9a", 0.2, "#a03050"); shp.metadata = { info: INFO.sheath }; shp.parent = g2;
  const fl = hexPts(2.8, 0.66).map(([y, z]) => { const L = 14 + rr(0.2, 3.2); return { p: new V(-9 + L / 2, y, z), s: [0.58, L, 0.58] }; });
  const fm = instStatic(cylM(14), fl); fm.material = stripeMat("st2", 40); fm.metadata = { info: INFO.fiber }; fm.parent = g2;
  const cp = []; for (let i = 0; i <= 60; i++) { const x = lerp(-9, 5, i / 60); cp.push(new V(x, 3.0 * Math.cos(x * 0.7), 3.0 * Math.sin(x * 0.7))); }
  tube(cp, () => 0.13, M("#ff4a4a", { e: 0.35 }), INFO.cap, 10).parent = g2;
  const nv = [new V(-6, 6, -1), new V(-3.5, 4.2, -0.8), new V(-1.5, 3.4, -0.5)];
  tube(nv, () => 0.2, M("#ffd24a", { e: 0.4 }), INFO.motor, 12).parent = g2;
  for (const q of [new V(1.2, 2.6, -0.9), new V(-0.8, 2.5, 1.1), new V(0.4, 2.3, 0.2)]) { tube([nv[2], q], () => 0.11, M("#ffd24a", { e: 0.4 }), INFO.motor, 8).parent = g2; const pl = B.MeshBuilder.CreateSphere("np", { diameter: 0.45, segments: 8 }, scene); pl.scaling.y = 0.5; pl.position = q; pl.material = M("#ffd24a", { e: 0.5 }); pl.metadata = { info: INFO.nmj }; pl.parent = g2; }
  // ── 3. 근육 섬유 한 개 ──
  const g3 = grp();
  const fb = B.MeshBuilder.CreateCylinder("fb", { height: 13, diameter: 4.8, tessellation: 64, subdivisions: 4 }, scene); fb.rotationQuaternion = XQn(); fb.position.set(-2.5, 0, 0);
  fb.material = stripeMat("st3", 13 / 1.3, 0.9); fb.metadata = { info: INFO.fiber }; fb.parent = g3;
  const acc3 = bandAcc(); hexPts(1.95, 0.82).forEach(([y, z]) => { const ext = rr(0.6, 3.4); bandRod(acc3, 4.0 - 1.3, 1 + Math.ceil(ext / 1.3), 1.3, new V(0, y, z), 0.34); });
  bandFlush(acc3, g3).forEach((m) => (m.metadata = { info: INFO.mf }));
  for (let k = 0; k < 5; k++) { const a = rr(0, Math.PI * 2) * 0 + k * 1.3 - 0.4, x = -8 + k * 2.6; const n = lumpy(0.9, k, 0.08); n.scaling.set(2.0, 0.45, 0.9); n.position.set(x, 2.28 * Math.cos(a), 2.28 * Math.sin(a)); n.rotation.x = a - Math.PI / 2; n.material = M("#7a5cd6", { e: 0.3 }); n.metadata = { info: INFO.nuc }; n.parent = g3; }
  for (const [y, z] of [[0.4, 0.42], [-0.8, -0.4], [0.8, -1.0], [-0.4, 1.2]]) mitoM(new V(4.6, y, z), new V(0, 0, Math.PI / 2), 1.0, 0.16, g3);
  // ── 4. 근육 원섬유(근절 3개) + 아래쪽 필라멘트 배열 ──
  const g4 = grp(), S4 = 6, acc4 = bandAcc(); bandRod(acc4, -9, 3, S4, new V(0, 1.6, 0), 1.15); bandFlush(acc4, g4);
  const fl4 = [], tn4 = [];
  for (let j = 0; j < 5; j++) { const y = -2.0 - j * 0.42;
    for (let k = 0; k < 3; k++) { const xc = -9 + S4 * (k + 0.5); if (j % 2 === 0) fl4.push({ p: new V(xc, y, 0), s: [0.2, AF * S4, 0.2] }); }
    if (j % 2 === 1) for (let k = 0; k <= 3; k++) { const xz = -9 + S4 * k; for (const sx of [-1, 1]) { const x0 = xz, x1 = xz + sx * (S4 * (1 - HF) / 2); if (x1 < -9.01 || x1 > 9.01) continue; tn4.push({ p: new V((x0 + x1) / 2, y, 0), s: [0.08, Math.abs(x1 - x0), 0.08] }); } }
  }
  const m4a = instStatic(cylM(10), fl4); m4a.material = M("#9c2a44", { e: 0.3 }); m4a.metadata = { info: INFO.myosin }; m4a.parent = g4;
  const m4b = instStatic(cylM(8), tn4); m4b.material = M("#ffb3c6", { e: 0.4 }); m4b.metadata = { info: INFO.actin }; m4b.parent = g4;
  const z4 = []; for (let k = 0; k <= 3; k++) z4.push({ p: new V(-9 + S4 * k, -2.84, 0), s: [0.12, 2.3, 0.6], q: B.Quaternion.Identity() });
  const m4z = instStatic(B.MeshBuilder.CreateBox("zb", { size: 1 }, scene), z4); m4z.material = M(BC.Z, { e: 0.4 }); m4z.metadata = { info: INFO.Z }; m4z.parent = g4;
  const brk = B.MeshBuilder.CreateBox("brk", { width: S4, height: 0.08, depth: 0.08 }, scene); brk.position.set(-9 + S4 * 1.5, 3.25, 0); brk.material = M("#ffffff", { e: 0.6 }); brk.parent = g4; brk.isPickable = false;
  for (const sx of [-1, 1]) { const e = B.MeshBuilder.CreateBox("bk", { width: 0.08, height: 0.4, depth: 0.08 }, scene); e.position.set(-9 + S4 * 1.5 + sx * S4 / 2, 3.25, 0); e.material = brk.material; e.parent = g4; e.isPickable = false; }
  // ── 5. 근절 3D ──
  const g5 = grp(); N1.S = buildSarc(g5); N1.S.set(3.0 * SU, 0, 0);
  N1.L = N1.G.map(groupMeshes);
  N1.G.forEach((g, i) => g.setEnabled(i === 0));
  // 이름표(단계마다)
  const T = (i, txt, pos, cls) => tag(txt, () => (stageIdx(TL.t) === i ? (typeof pos === "function" ? pos() : pos) : null), cls);
  T(0, "위팔두갈래근 (이두근)", () => N1.bt, "big"); T(0, "위팔세갈래근 (삼두근)", new V(-1.2, -2.0, 0), "dim"); T(0, "힘줄", () => N1.tp, ""); T(0, "뼈", new V(-4.5, -0.1, -0.5), "dim"); T(0, "근육 섬유 다발", () => N1.fp, "dim");
  T(1, "근육 섬유 다발을 싼 막", new V(-6, 3.4, -1.2), "dim"); T(1, "근육 섬유 (근육 세포)", new V(7.2, 1.4, 0), "big"); T(1, "모세 혈관", new V(-7.3, 2.0, -2.2), ""); T(1, "운동 뉴런", new V(-5.6, 5.6, -1), "");
  T(2, "근육 섬유 (근육 세포)", new V(-6, 3.2, 0), "big"); T(2, "핵 (여러 개)", new V(-5.4, -2.7, -1.2), ""); T(2, "근육 원섬유", new V(6.6, 1.6, 0), "hot"); T(2, "미토콘드리아", new V(5.2, -1.5, -0.6), "dim"); T(2, "가로무늬", new V(-1.5, -3.1, -0.8), "dim");
  T(3, "근육 원섬유", new V(-11.6, 1.6, 0), "big"); T(3, "근절 (Z선 ~ Z선)", new V(0, 3.75, 0), "hot");
  T(3, "I대", new V(-9 + 0.233 * S4 + S4, 0.15, -0.6), ""); T(3, "A대", new V(-9 + 1.5 * S4 + 1.15, 0.15, -0.6), ""); T(3, "H대", new V(-9 + 1.5 * S4, 0.15, -0.6), "dim"); T(3, "Z선", new V(-9 + S4 * 2, 3.05, 0), "");
  T(3, "마이오신 필라멘트", new V(-9 + S4 * 2.5, -1.55, 0), ""); T(3, "액틴 필라멘트", new V(-9 + S4 * 2.0 + 1.3, -3.85, 0), "");
  T(4, "Z선", new V(-9.6, 2.9, 0), ""); T(4, "Z선", new V(9.6, 2.9, 0), ""); T(4, "M선", new V(0, 2.9, 0), "dim"); T(4, "마이오신 필라멘트", new V(2.6, 2.1, -1.4), ""); T(4, "액틴 필라멘트", new V(-6.8, 2.2, -1.4), "");
  T(4, "A대", () => new V(0, N1.S.yb - 0.5, 0), "hot"); T(4, "I대", () => new V(-7.0, N1.S.yb - 0.5, 0), ""); T(4, "H대", () => new V(0, N1.S.yb - 1.1, 0), "na");
}
function bez(a, c, b, u) { return a.scale((1 - u) ** 2).add(c.scale(2 * u * (1 - u))).add(b.scale(u * u)); }
function updStruct(t, dt = 0.016) {
  const si = stageIdx(t);
  if (!N1.vis) N1.vis = N1.G.map((_, i) => (i === si ? 1 : 0));
  N1.G.forEach((g, i) => { const tg = i === si ? 1 : 0; N1.vis[i] += clamp(tg - N1.vis[i], -dt * 2.2, dt * 2.2); fade(N1.L[i], g, N1.vis[i]); });
  if (si === 0) {   // 팔 굽히기
    const f = 0.5 - 0.5 * Math.cos((Math.max(0, t - 0.6) / 2.6) * 2 * Math.PI);
    N1.E.rotation.z = lerp(-0.12, 1.45, f); N1.E.computeWorldMatrix(true); N1.G[0].computeWorldMatrix(true);
    const ins = V.TransformCoordinates(new V(1.25, 0.32, 0), N1.E.getWorldMatrix());
    const O = new V(-7.6, 0.7, 0), S0 = new V(-4.9, 1.0, 0), Eb = V.Lerp(S0, ins, 0.8).add(new V(0, 0.15, 0));
    const C = V.Center(S0, Eb).add(new V(0, 1.0 + 0.9 * f, 0)), R = 1.15 + 0.45 * f, NP = 25;
    const path = [], rad = [];
    for (let i = 0; i < NP; i++) { const u = i / (NP - 1); path.push(bez(S0, C, Eb, u)); rad.push(0.22 + R * Math.sin(Math.PI * u) ** 0.85); }
    B.MeshBuilder.CreateTube("bt", { path, radiusFunction: (i) => rad[i], instance: N1.bel });
    N1.fas.forEach((o) => {
      const p2 = path.map((p, i) => { const tg = path[Math.min(i + 1, NP - 1)].subtract(path[Math.max(i - 1, 0)]).normalize(), nn = V.Cross(tg, new V(0, 0, 1)).normalize();
        return p.add(nn.scale(Math.cos(o.a) * o.rr * rad[i])).add(new V(0, 0, Math.sin(o.a) * o.rr * rad[i])); });
      B.MeshBuilder.CreateTube("bt", { path: p2, radiusFunction: (i) => 0.05 + 0.3 * (rad[i] - 0.22), instance: o.m });
    });
    const t1 = [], t2 = []; for (let i = 0; i < 8; i++) { t1.push(V.Lerp(O, S0.add(new V(0.3, 0, 0)), i / 7)); t2.push(V.Lerp(Eb.subtract(Eb.subtract(S0).normalize().scale(0.3)), ins, i / 7)); }
    B.MeshBuilder.CreateTube("bt", { path: t1, radius: 0.17, instance: N1.tdn[0] }); B.MeshBuilder.CreateTube("bt", { path: t2, radius: 0.15, instance: N1.tdn[1] });
    N1.bt = C.add(new V(0, 0.6 + R * 0.5, -0.8)); N1.tp = V.Lerp(Eb, ins, 0.5).add(new V(0.4, 0.5, 0)); N1.fp = path[8].add(new V(-0.6, 0.0, -1.6));
  }
}

// ═════════════════════════ ② 활주설 (근절의 길이 변화) ═════════════════════════
const N2 = {};
const L2 = (t) => 3.0 - 0.8 * smooth(2, 8, t) + 0.8 * smooth(10, 14, t);   // 근절 길이(µm)
const ACT2 = (t) => smooth(1.6, 2.2, t) * (1 - smooth(9.8, 10.6, t));
function lens(L) { const A = 1.6, I = L - 1.6, H = Math.max(0, L - 2.0); return { X: L, A, I, H, a: I / 2, b: (A - H) / 2, c: H }; }
function buildSlide() { seed = 9; N2.S = buildSarc(null); N2.S.set(18, 0, 0);
  tag("Z선", () => new V(-N2.S.L / 2, 2.9, 0), ""); tag("Z선", () => new V(N2.S.L / 2, 2.9, 0), ""); tag("M선", new V(0, 2.9, 0), "dim");
  tag("A대", () => new V(0, N2.S.yb - 0.5, 0), "hot"); tag("I대", () => new V(-(THICK / 2 + (N2.S.L / 2 - THICK / 2) / 2), N2.S.yb - 0.5, 0), ""); tag("I대", () => new V(THICK / 2 + (N2.S.L / 2 - THICK / 2) / 2, N2.S.yb - 0.5, 0), "");
  tag("H대", () => (N2.S.L / 2 - THIN > 0.2 ? new V(0, N2.S.yb - 1.1, 0) : null), "na");
  tag("액틴 필라멘트", () => new V(-N2.S.L / 2 + 2.2, 2.25, -1.4), ""); tag("마이오신 필라멘트 (머리)", new V(3.4, 2.4, -1.6), "");
}
function updSlide(t) { N2.S.set(L2(t) * SU, t * 0.9, ACT2(t)); }
function graphSlide(t) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height);
  const a = axes(g, cv.width, cv.height, 64, cv.width - 14, 14, 250, 0, 15, 0, 3.2, [0, 2, 8, 10, 14], [0, 1, 1.6, 2, 3], "시간 (s)");
  for (const [k, col] of [["X", "#ffffff"], ["A", "#e0566e"], ["I", "#f4c3cb"], ["H", "#ffd27a"]]) curve(g, (x) => lens(L2(x))[k], 0, 15, a.X, a.Y, col, 3.5);
  nowLine(g, a, t, 14, 250); g.fillStyle = "#7c8ea4"; g.font = "18px 'Noto Sans KR'"; g.fillText("µm", 8, 24);
}
function uiSlide(t) {
  const L = lens(L2(t)), f = (v) => v.toFixed(2);
  const el = $("lens"); if (!el) return;
  el.innerHTML = `<tr><th>근절(X)</th><th>A대</th><th>I대</th><th>H대</th></tr><tr><td>${f(L.X)}</td><td>${f(L.A)}</td><td>${f(L.I)}</td><td>${f(L.H)}</td></tr>
    <tr><th>㉠ 액틴만</th><th>㉡ 겹친 부분</th><th>㉢ 마이오신만</th><th>단위</th></tr><tr><td>${f(L.a)}</td><td>${f(L.b)}</td><td>${f(L.c)}</td><td>µm</td></tr>`;
}

// ═════════════════════════ ③ 교차 다리 회로 ═════════════════════════
const N3 = {};
const ST3 = [
  { n: "이완 상태", t0: 0, t1: 3, d: "Ca²⁺이 없으면 <b>트로포마이오신</b>이 액틴의 마이오신 결합 부위를 가린다. 마이오신 머리는 ADP와 Pi를 붙잡고 젖혀진(장전된) 상태이다." },
  { n: "Ca²⁺ 결합", t0: 3, t1: 6, d: "근소포체에서 나온 <b>Ca²⁺</b>이 트로포닌에 결합하면 트로포마이오신이 옆으로 밀려나 <b>결합 부위가 드러난다</b>." },
  { n: "교차 다리 형성", t0: 6, t1: 8.5, d: "마이오신 머리가 액틴의 결합 부위에 붙는다(<b>교차 다리</b>)." },
  { n: "액틴을 당김", t0: 8.5, t1: 11.5, d: "Pi와 ADP가 떨어지며 머리가 고개를 숙이듯 움직여 <b>액틴 필라멘트를 M선 쪽으로 당긴다</b>." },
  { n: "ATP 결합 → 분리", t0: 11.5, t1: 14, d: "새 <b>ATP</b>가 마이오신 머리에 결합하면 머리가 액틴에서 <b>떨어진다</b>." },
  { n: "ATP 분해 → 다시 장전", t0: 14, t1: 17, d: "ATP가 <b>ADP + Pi</b>로 분해되며 나온 에너지로 머리가 다시 젖혀진다. Ca²⁺이 있으면 이 과정이 되풀이된다." },
  { n: "Ca²⁺ 회수 → 이완", t0: 17, t1: 21, d: "Ca²⁺이 근소포체로 다시 들어가면(능동 수송, ATP 사용) 트로포마이오신이 결합 부위를 가려 근육이 <b>이완</b>한다." }];
const HX = [-3.6, 0, 3.6], LH = 1.9, HB = -2.6;   // 머리 위치, 팔 길이, 굵은 필라멘트 높이
function buildXB() {
  seed = 13;
  const thin = new B.TransformNode("thin", scene); N3.thin = thin;
  const beads = [];
  for (let k = -36; k <= 36; k++) for (let s = 0; s < 2; s++) { const x = k * 0.27 + s * 0.135, a = k * 0.27 * 0.55 + s * Math.PI; beads.push({ p: new V(x, 0.26 * Math.cos(a), 0.26 * Math.sin(a)), s: [0.5, 0.5, 0.5], q: B.Quaternion.Identity() }); }
  const bm = instStatic(sphereM(14), beads); bm.parent = thin; bm.material = M("#ffb3c6", { e: 0.3 }); bm.metadata = { info: INFO.actin };
  N3.sites = HX.map((x) => { const s = B.MeshBuilder.CreateSphere("site", { diameter: 0.34, segments: 10 }, scene); s.position.set(x - LH * Math.cos(2.0) * -1 * 0 - 1.1, -0.47, 0); s.material = own("sm" + x, "#ff4a6a", 0.4); s.metadata = { info: INFO.site }; s.parent = thin; return s; });
  // 트로포마이오신(결합 부위를 가리는 위치에서 옆으로 비켜난다)
  const trp = new B.TransformNode("trp", scene); trp.parent = thin; N3.trp = trp;
  const tp = []; for (let i = 0; i <= 80; i++) { const x = lerp(-10, 10, i / 80); tp.push(new V(x, -0.5 + 0.04 * Math.sin(x * 2), -0.04)); }
  tube(tp, () => 0.11, M("#7cc4ff", { e: 0.35 }), INFO.tropo, 10).parent = trp;
  N3.tn = [-7.2, -3.6 - 1.1 + 0.55, -0.55, 3.6 - 1.1 + 2.0, 7.2].map((x) => { const l = lumpy(0.55, x, 0.15); l.position.set(x, -0.58, -0.25); l.scaling.set(1.2, 0.8, 0.9); l.material = M("#3fd0b0", { e: 0.35 }); l.metadata = { info: INFO.tropn }; l.parent = trp; return l; });
  // 굵은 필라멘트와 마이오신 머리
  const th = B.MeshBuilder.CreateCylinder("thk", { height: 22, diameter: 0.9, tessellation: 24 }, scene); th.rotationQuaternion = XQn(); th.position.set(0, HB, 0); th.material = M("#9c2a44", { e: 0.25 }); th.metadata = { info: INFO.myosin };
  const bg = []; for (let x = -10; x <= 10; x += 0.9) if (!HX.some((h) => Math.abs(h - x) < 0.8)) for (const a of [2.3, 4.0]) bg.push({ p: new V(x, HB + 0.55 * Math.cos(a), 0.55 * Math.sin(a)), s: [0.34, 0.6, 0.34], q: B.Quaternion.RotationAxis(new V(1, 0, 0), a - 0.3) });
  const bgm = instStatic(sphereM(8), bg); bgm.material = M("#c94a66", { e: 0.2, a: 0.55 }); bgm.metadata = { info: INFO.head };
  N3.h = HX.map((x) => {
    const arm = B.MeshBuilder.CreateCylinder("arm", { height: 1, diameter: 0.2, tessellation: 10 }, scene); arm.material = M("#c94a66", { e: 0.3 }); arm.metadata = { info: INFO.head };
    const hd = lumpy(1.0, x, 0.1); hd.scaling.set(0.8, 1.25, 0.8); hd.material = M("#e0566e", { e: 0.3 }); hd.metadata = { info: INFO.head };
    const adp = B.MeshBuilder.CreateSphere("adp", { diameter: 0.34, segments: 10 }, scene); adp.material = M("#7cc4ff", { e: 0.5 }); adp.metadata = { info: INFO.adp };
    const pi = B.MeshBuilder.CreateSphere("pi", { diameter: 0.24, segments: 10 }, scene); pi.material = M("#ffb35c", { e: 0.5 }); pi.metadata = { info: INFO.adp };
    const atp = B.MeshBuilder.CreateCapsule("atp", { radius: 0.17, height: 0.8, tessellation: 10 }, scene); atp.material = M("#ffd24a", { e: 0.55 }); atp.metadata = { info: INFO.atp };
    return { x, arm, hd, adp, pi, atp, ph: rr(-0.15, 0.15) };
  });
  // Ca²⁺
  N3.ca = []; for (let i = 0; i < 5; i++) N3.ca.push({ h0: new V(rr(-9, 9), rr(2.5, 4.2), rr(-2.4, -0.8)), tn: N3.tn[i] });
  N3.caD = new Dyn(sphereM(10), 5, "#66e09a", INFO.ca, M("#66e09a", { e: 0.55 }));
  tag("액틴 필라멘트", new V(-8.2, 1.0, 0), ""); tag("트로포마이오신", () => N3.tn[0].getAbsolutePosition().add(new V(-1.0, -0.5, -0.5)), "");
  tag("트로포닌", () => N3.tn[4].getAbsolutePosition().add(new V(0.5, -0.6, -0.5)), "dim"); tag("마이오신 결합 부위", win(3.8, 7.5, () => N3.sites[2].getAbsolutePosition().add(new V(1.6, -0.15, -0.6))), "hot");
  tag("마이오신 필라멘트", new V(-7.6, HB - 1.0, 0), ""); tag("마이오신 머리", () => N3.h[0].hd.position.add(new V(-1.3, 0, -0.4)), "");
  tag("Ca²⁺", win(3, 18.5, () => N3.caPos), "k"); tag("ATP", win(11.4, 15.2, () => N3.h[2].atp.position.add(new V(0.7, 0.25, -0.3))), "na");
  tag("ADP + Pi", win(14.8, 17.2, () => N3.h[2].hd.position.add(new V(1.0, 0.2, -0.4))), ""); tag("ADP · Pi 떨어짐", win(8.6, 11, () => N3.h[2].hd.position.add(new V(1.3, 0.6, -0.4))), "");
  tag("M선 쪽으로 →", win(8.5, 12, () => new V(6.8, 1.2, 0)), "hot");
}
function updXB(t) {
  const shift = 2.15 * smooth(8.7, 11.2, t);   // 액틴이 끌려간 거리
  N3.thin.position.x = shift;
  const caOn = smooth(3.2, 5.2, t) * (1 - smooth(17.5, 19.5, t));
  N3.trp.rotation.x = 0.85 * caOn;
  N3.sites.forEach((s) => flash(s.material, 0.6 * caOn));
  N3.caPos = null;
  N3.ca.forEach((c, i) => {
    const tp = c.tn.getAbsolutePosition().add(new V(0, -0.15, -0.45));
    const a = smooth(3.0 + i * 0.25, 4.6 + i * 0.25, t), b = smooth(17.4 + i * 0.2, 19.4 + i * 0.2, t);
    const j = new V(Math.sin(t * 1.3 + i), Math.cos(t * 1.1 + 2 * i), 0).scale(0.15);
    const p = b > 0 ? V.Lerp(tp, c.h0.add(new V(0, 1.5, 0)), b) : V.Lerp(c.h0.add(j), tp, a);
    const vis = t < 2.6 ? 0 : 1 - smooth(19.6, 20.4, t);
    if (vis < 0.02) N3.caD.hide(i); else N3.caD.set(i, p, null, 0.38 * Math.max(0.2, vis));
    if (i === 2) N3.caPos = p.add(new V(0.55, 0.35, -0.3));
  });
  N3.caD.flush();
  const COCK = Math.PI - 1.0, POST = 1.0;   // 장전(왼쪽으로 젖힘)과 당긴 뒤
  N3.h.forEach((h, k) => {
    const base = new V(h.x, HB + 0.45, 0);
    const site = new V(h.x - 1.1 + shift, -0.6, 0);
    const free = (a) => base.add(new V(Math.cos(a), Math.sin(a), 0).scale(LH)), attP = site.add(new V(0, -0.25, 0));
    let tip;
    if (t < 6.2) tip = free(COCK);
    else if (t < 8.7) tip = V.Lerp(free(COCK), attP, smooth(6.2, 7.4, t));
    else if (t < 12.6) tip = attP;
    else if (t < 14.6) tip = V.Lerp(attP, free(POST - 0.15), smooth(12.6, 13.6, t));
    else tip = free(lerp(POST - 0.15, COCK, smooth(14.6, 16.4, t)));
    const d = tip.subtract(base);
    h.arm.position = V.Lerp(base, tip, 0.42); h.arm.scaling.y = d.length() * 0.84; h.arm.rotationQuaternion = upTo(d, new B.Quaternion());
    h.hd.position = tip.subtract(d.normalizeToNew().scale(0.3)); h.hd.rotationQuaternion = upTo(d, new B.Quaternion());
    // ADP·Pi: 처음부터 머리에 → 당길 때 떨어짐 / ATP: 11.5에 다가와 결합 → 14.6~ 분해되어 ADP+Pi
    const side = new V(0.45, -0.1, -0.5);
    const off1 = smooth(8.6, 10.6, t), back = smooth(14.6, 15.4, t);
    const away = h.hd.position.add(new V(1.2 + k * 0.1, -2.0, -1.8));
    if (t < 14.6) {
      h.adp.position = V.Lerp(h.hd.position.add(side), away, off1); h.pi.position = V.Lerp(h.hd.position.add(side).add(new V(0.3, 0.25, 0)), away.add(new V(0.9, 0.6, 0)), off1);
      const vis = 1 - smooth(10.0, 11.0, t); h.adp.setEnabled(vis > 0.02); h.pi.setEnabled(vis > 0.02); h.adp.visibility = vis; h.pi.visibility = vis;
    } else { h.adp.setEnabled(true); h.pi.setEnabled(true); h.adp.visibility = back; h.pi.visibility = back; h.adp.position = h.hd.position.add(side); h.pi.position = h.hd.position.add(side).add(new V(0.3, 0.25, 0)); }
    const atIn = smooth(11.4, 12.6, t), atOn = t < 14.6;
    h.atp.setEnabled(t > 11.2 && atOn); h.atp.position = V.Lerp(h.hd.position.add(new V(1.6, -1.8, -1.6)), h.hd.position.add(side), atIn); h.atp.rotation.z = 0.8;
  });
}

// ═════════════════════════ ④ 흥분–수축 연결 ═════════════════════════
const N4 = {};
const ST4 = [
  { n: "운동 뉴런의 흥분", t0: 0, t1: 2.5, d: "운동 뉴런의 흥분이 축삭 돌기를 따라 <b>신경근 접합부</b>로 온다." },
  { n: "아세틸콜린 분비", t0: 2.5, t1: 5, d: "축삭 돌기 말단에서 <b>아세틸콜린</b>이 분비되어 근육 섬유막의 수용체에 결합하면 근육 섬유막이 <b>탈분극</b>된다." },
  { n: "근육 섬유막과 T관을 따라 흥분 전도", t0: 5, t1: 8, d: "활동 전위가 근육 섬유막을 따라 양쪽으로 퍼지고, <b>T관</b>을 따라 근육 섬유 안쪽 깊이 전달된다." },
  { n: "근소포체에서 Ca²⁺ 방출", t0: 8, t1: 10.5, d: "T관 옆의 <b>근소포체</b>가 저장했던 <b>Ca²⁺</b>을 근육 원섬유 주변으로 내보낸다." },
  { n: "근육 원섬유 수축", t0: 10.5, t1: 15, d: "Ca²⁺이 트로포닌에 결합 → 교차 다리 형성 → 액틴 필라멘트가 미끄러져 들어가 <b>근절이 짧아진다</b>(I대·H대가 짧아지고 A대는 그대로)." },
  { n: "Ca²⁺ 회수 → 이완", t0: 15, t1: 20, d: "흥분이 멈추면 근소포체가 ATP를 써서 Ca²⁺을 다시 거두어들이고(<b>능동 수송</b>), 근육이 <b>이완</b>한다." }];
const VM4 = mono([[0, -90], [5.0, -90], [5.6, 30], [6.4, -90], [20, -90]]);
const CA4 = (t) => smooth(8.0, 9.6, t) * (1 - smooth(15.2, 17.8, t));
const TEN4 = (t) => smooth(9.6, 12.5, t) * (1 - smooth(15.8, 18.8, t));
function buildEC() {
  seed = 17;
  const fr = 5.0, X0 = -12, X1 = 12, Sx = 2.4;
  N4.root = new B.TransformNode("ec", scene);
  // 근육 섬유막(앞쪽 반을 잘라 속을 보인다)
  const memM = memOwn("sl", "#e28a9a", "#b03050", 0.35); N4.mem = memM;
  const sl = B.MeshBuilder.CreateCylinder("sl", { height: X1 - X0, diameter: 2 * fr, tessellation: 64, arc: 0.62, sideOrientation: B.Mesh.DOUBLESIDE }, scene);
  sl.rotationQuaternion = XQn(); sl.material = memM; sl.metadata = { info: INFO.sarco }; sl.parent = N4.root;
  sl.rotate(new V(1, 0, 0), (2 * Math.PI) / 3, B.Space.WORLD);
  // 근육 원섬유(근절 단위, 수축하면 근절 길이가 줄어든다 → 인스턴스를 매 프레임 갱신)
  N4.mfp = hexPts(3.7, 1.7).map(([y, z]) => new V(0, y, z));
  N4.nS = Math.round((X1 - X0) / Sx); N4.Sx = Sx; N4.X0 = X0;
  const per = N4.mfp.length * N4.nS;
  N4.bd = {}; for (const k of ["I", "A", "H", "Z"]) N4.bd[k] = new Dyn(cylM(16), per * (k === "I" || k === "A" ? 2 : 1) + (k === "Z" ? N4.mfp.length : 0), BC[k], INFO[k === "I" ? "I" : k], M(BC[k], { e: 0.28 }));
  // T관(근육 섬유를 가로지르는 고리)과 근소포체(원섬유를 감싼 그물)
  N4.tt = []; N4.sr = [];
  N4.ttM = own("ttm", "#e28a9a", 0.3); N4.srM = own("srm", "#66e09a", 0.12);
  for (let k = 0; k < N4.nS; k++) for (const f of [(1 - AF) / 2, (1 + AF) / 2]) {
    const r = B.MeshBuilder.CreateTorus("tt", { diameter: 2 * fr - 0.3, thickness: 0.14, tessellation: 64 }, scene); r.rotation.z = Math.PI / 2; r.material = N4.ttM; r.metadata = { info: INFO.ttub }; r.parent = N4.root;
    N4.tt.push({ m: r, k, f });
  }
  N4.ttb = []; N4.mfp.forEach((p, j) => { if (j % 2) return; for (let k = 0; k < N4.nS; k++) for (const f of [(1 - AF) / 2, (1 + AF) / 2]) N4.ttb.push({ k, f, p }); });
  N4.ttD = new Dyn(B.MeshBuilder.CreateTorus("ttb", { diameter: 1.0, thickness: 0.05, tessellation: 20 }, scene), N4.ttb.length, "#ffffff", INFO.ttub, N4.ttM);
  N4.mfp.forEach((p, j) => { for (let k = 0; k < N4.nS; k++) if (!((j + k) % 2)) N4.sr.push({ k, p }); });
  N4.srD = new Dyn(B.MeshBuilder.CreateCylinder("sr", { height: 1, diameter: 1.0, tessellation: 18, sideOrientation: B.Mesh.DOUBLESIDE }, scene), N4.sr.length, "#ffffff", INFO.sr, N4.srM);
  N4.srM.alpha = 0.32; N4.srM.backFaceCulling = false;
  // 핵·미토콘드리아
  for (let k = 0; k < 4; k++) { const a = 1.9 + k * 0.35, n = lumpy(1.0, k, 0.08); n.scaling.set(2.0, 0.45, 0.9); n.position.set(-9 + k * 6, fr * 0.93 * Math.cos(a), fr * 0.93 * Math.sin(a)); n.rotation.x = a - Math.PI / 2; n.material = M("#7a5cd6", { e: 0.3 }); n.metadata = { info: INFO.nuc }; n.parent = N4.root; }
  // 운동 뉴런과 신경근 접합부
  const ap = []; for (let i = 0; i <= 16; i++) { const u = i / 16; ap.push(new V(lerp(-6, 0, u), lerp(11, fr + 0.75, u) + 0.8 * Math.sin(u * 3), lerp(-2, 0, u))); }
  N4.ax = ap; tube(ap, () => 0.5, memOwn("axm", "#ffd24a", "#c09020", 0.6), INFO.motor, 18);
  const bt = lumpy(2.6, 3.1, 0.07); bt.scaling.set(1.5, 0.55, 1.0); bt.position.set(0, fr + 0.55, 0); bt.material = memOwn("btm", "#ffd24a", "#c09020", 0.55); bt.metadata = { info: INFO.nmj };
  N4.ring = B.MeshBuilder.CreateTorus("ar", { diameter: 1.25, thickness: 0.16, tessellation: 28 }, scene);
  const rm = new B.StandardMaterial("rm", scene); rm.disableLighting = true; rm.emissiveColor = C3.FromHexString("#a8fbff"); N4.ring.material = rm; N4.ring.isPickable = false; glowMesh(N4.ring); N4.rm = rm;
  N4.wave = [-1, 1].map(() => { const r = B.MeshBuilder.CreateTorus("wv", { diameter: 2 * fr + 0.15, thickness: 0.2, tessellation: 64 }, scene); r.rotation.z = Math.PI / 2; r.material = rm; r.isPickable = false; glowMesh(r); return r; });
  N4.ach = []; for (let i = 0; i < 26; i++) N4.ach.push({ d: new V(rr(-1.6, 1.6), 0, rr(-0.9, 0.9)), ph: rr(0, 6) });
  N4.achD = new Dyn(sphereM(8), 26, "#ffd24a", INFO.ach, M("#fff2a8", { e: 0.6 }));
  N4.ca = []; for (let i = 0; i < 160; i++) { const sr = N4.sr[(i * 7) % N4.sr.length]; N4.ca.push({ sr, o: randDir().scale(rr(0.5, 1.0)), j: rr(0, 6), u: rr(0.2, 0.8) }); }
  N4.caD = new Dyn(sphereM(6), 160, "#66e09a", INFO.ca, M("#66e09a", { e: 0.6 }));
  tag("운동 뉴런", new V(-5.4, 9.6, -2), ""); tag("신경근 접합부", new V(2.6, fr + 1.5, 0), "hot"); tag("근육 섬유막", new V(-10.6, fr + 0.3, 0), "");
  tag("T관", () => N4.tt[6].m.position.add(new V(0, -fr - 0.5, -0.8)), ""); tag("근소포체", () => N4.srPos, "dim");
  tag("근육 원섬유", new V(11.6, -1.0, -2.2), ""); tag("핵", new V(-9, 2.7, 4.0), "dim");
  tag("아세틸콜린", win(2.6, 5.4, () => new V(1.6, fr + 0.15, -1.3)), "na"); tag("Ca²⁺", win(8.2, 17, () => N4.caPos), "k");
  tag("흥분 전도 →", win(5.2, 7.8, () => N4.wave[1].position.add(new V(0, fr + 0.8, 0))), "hot");
}
function updEC(t) {
  const ten = TEN4(t), Sx = N4.Sx * (1 - 0.2 * ten), X0 = -N4.nS * Sx / 2, fr = 5.0;
  // 운동 뉴런 흥분
  const u = smooth(0.2, 2.6, t), ap = N4.ax, f = u * (ap.length - 1), i0 = Math.min(ap.length - 2, Math.floor(f));
  N4.ring.setEnabled(t < 2.8); N4.ring.position = V.Lerp(ap[i0], ap[i0 + 1], f - i0); N4.ring.rotationQuaternion = upTo(ap[i0 + 1].subtract(ap[i0]), new B.Quaternion());
  N4.ach.forEach((a, i) => { const s = smooth(2.6 + (i % 6) * 0.08, 3.6, t), gone = smooth(5.6, 6.6, t); const p = new V(a.d.x * (0.4 + s), fr + 0.15 - 0.55 * s + 0.08 * Math.sin(t * 3 + a.ph), a.d.z * (0.4 + s));
    if (t < 2.6 || gone > 0.98) N4.achD.hide(i); else N4.achD.set(i, p, null, 0.2 * (1 - gone)); });
  N4.achD.flush();
  flash(N4.mem, 0.8 * bump(t, 5.4, 0.7), "#a8fbff");
  N4.wave.forEach((r, k) => { const d = (N4.nS * Sx) / 2 * smooth(5.0, 7.2, t); r.position.x = (k ? 1 : -1) * d; r.setEnabled(t > 5.0 && t < 7.6); r.visibility = 1 - smooth(7.0, 7.6, t); });
  // 근육 원섬유
  const Aw = AF * N4.Sx;
  let n = { I: 0, A: 0, H: 0, Z: 0 };
  const put = (k, x0, x1, p, r) => N4.bd[k].set(n[k]++, new V((x0 + x1) / 2, p.y, p.z), XD, 2 * r, Math.max(0.001, x1 - x0), 2 * r);
  const thin = (N4.Sx * (1 - HF)) / 2;   // 액틴 길이(한쪽)
  N4.mfp.forEach((p) => {
    for (let k = 0; k < N4.nS; k++) {
      const xs = X0 + k * Sx, c = xs + Sx / 2, a0 = c - Aw / 2, a1 = c + Aw / 2, H = Math.max(0, Sx - 2 * thin), h0 = c - H / 2, h1 = c + H / 2;
      put("I", xs, a0, p, 0.62); put("A", a0, h0, p, 0.62); put("H", h0, h1, p, 0.62); put("A", h1, a1, p, 0.62); put("I", a1, xs + Sx, p, 0.62);
      put("Z", xs - 0.05, xs + 0.05, p, 0.65);
    }
    put("Z", X0 + N4.nS * Sx - 0.05, X0 + N4.nS * Sx + 0.05, p, 0.65);
  });
  for (const k in N4.bd) N4.bd[k].flush();
  N4.tt.forEach((o) => { o.m.position.x = X0 + (o.k + o.f) * Sx; });
  N4.ttb.forEach((o, i) => N4.ttD.set(i, new V(X0 + (o.k + o.f) * Sx, o.p.y, o.p.z), XD, 1.36, 1.36, 1.36)); N4.ttD.flush();
  flash(N4.ttM, 0.9 * bump(t, 6.6, 0.8), "#a8fbff");
  N4.sr.forEach((o, i) => { const x0 = X0 + (o.k + (1 - AF) / 2 + 0.03) * Sx, x1 = X0 + (o.k + (1 + AF) / 2 - 0.03) * Sx; N4.srD.set(i, new V((x0 + x1) / 2, o.p.y, o.p.z), XD, 1.38, x1 - x0, 1.38); if (i === 6) N4.srPos = new V((x0 + x1) / 2, o.p.y - 0.2, o.p.z - 1.5); });
  N4.srD.flush();
  flash(N4.srM, 0.5 * bump(t, 8.6, 0.9), "#bfffd8");
  const ca = CA4(t); N4.caPos = null;
  N4.ca.forEach((c, i) => { const x0 = X0 + (c.sr.k + c.u) * Sx, base = new V(x0, c.sr.p.y, c.sr.p.z);
    const p = base.add(c.o.scale(0.6 + 0.5 * ca)).add(new V(0, 0.1 * Math.sin(t * 2 + c.j), 0.1 * Math.cos(t * 2.3 + c.j)));
    if (ca < 0.03) N4.caD.hide(i); else N4.caD.set(i, p, null, 0.17 * Math.min(1, ca * 1.5)); if (i === 7) N4.caPos = p.add(new V(0.4, 0.3, -0.6)); });
  N4.caD.flush();
}
function graphEC(t) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height);
  const a = axes(g, cv.width, cv.height, 64, cv.width - 14, 14, 250, 0, 20, 0, 1.05, [0, 5, 8, 10.5, 15, 20], [[0, "0"], [1, "최대"]], "시간 (s)");
  curve(g, (x) => (VM4(x) + 90) / 120, 0, 20, a.X, a.Y, "#a8fbff", 3); curve(g, CA4, 0, 20, a.X, a.Y, "#66e09a", 3.5); curve(g, TEN4, 0, 20, a.X, a.Y, "#ff7a8a", 3.5);
  nowLine(g, a, t, 14, 250);
}

// ═════════════════════════ 탭 ═════════════════════════
const legendBand = `<div class="legend"><span><i style="background:${BC.I}"></i>I대</span><span><i style="background:${BC.A}"></i>A대</span><span><i style="background:${BC.H}"></i>H대</span><span><i style="background:${BC.Z};border-radius:2px"></i>Z선</span><span><i style="background:#ffb3c6"></i>액틴</span><span><i style="background:#9c2a44"></i>마이오신</span></div>`;
const TABS = {
  struct: { name: "① 골격근의 구조", unit: "s", build: buildStruct, update: updStruct, dur: 27, stages: ST1, cam: CAM1[0], noGlow: true,
    onStage: (i) => { if (TL.t > 0.05 || i > 0) camTo(CAM1[i][0], CAM1[i][1], CAM1[i][2], CAM1[i][3], 1100); },
    panel: () => `<section class="card"><h2>골격근의 구조</h2>
      <p>골격근은 큰 것부터 차례로 <b>근육 → 근육 섬유 다발 → 근육 섬유(근육 세포) → 근육 원섬유 → 필라멘트(액틴, 마이오신)</b>로 되어 있다. 단계를 넘기면 한 단계씩 확대된다.</p>${legendBand}</section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>근육 원섬유 마디(근절)</h3><ul>
        <li><b>Z선</b>에서 이웃한 Z선까지가 근절 하나이다.</li>
        <li><b>A대</b>(암대): 마이오신 필라멘트가 있는 부분 — 어둡다.</li>
        <li><b>I대</b>(명대): 액틴 필라멘트만 있는 부분 — 밝다.</li>
        <li><b>H대</b>: A대 가운데의 마이오신 필라멘트만 있는 부분. 한가운데에 <b>M선</b>이 있다.</li></ul></section>
      <section class="card"><h3>근육의 종류</h3><table class="cmp"><tr><th></th><th>골격근</th><th>심장근</th><th>내장근</th></tr>
        <tr><td>가로무늬</td><td>있음</td><td>있음</td><td>없음</td></tr><tr><td>조절</td><td>뜻대로(수의근)</td><td>뜻대로 안 됨</td><td>뜻대로 안 됨</td></tr>
        <tr><td>핵</td><td>여러 개</td><td>1~2개</td><td>1개</td></tr></table></section>` },
  slide: { name: "② 활주설", unit: "s", build: buildSlide, update: updSlide, dur: 15, noGlow: true, cam: [new V(0, -0.8, 0), 21.5, -Math.PI / 2 - 0.42, 1.3],
    stages: [{ n: "이완 상태", t0: 0, t1: 2, d: "근절 길이 3.0 µm. 액틴 필라멘트와 마이오신 필라멘트가 조금만 겹쳐 있다." },
      { n: "수축", t0: 2, t1: 8, d: "마이오신 머리가 액틴을 당겨 <b>액틴 필라멘트가 M선 쪽으로 미끄러져 들어간다</b>. 필라멘트 자체의 길이는 변하지 않는다(<b>활주설</b>)." },
      { n: "최대 수축", t0: 8, t1: 10, d: "근절 2.2 µm. <b>A대 길이는 그대로</b>이고, I대와 H대는 짧아졌다. 겹친 부분은 길어졌다." },
      { n: "이완", t0: 10, t1: 15, d: "교차 다리가 풀리면 근절이 다시 길어진다." }],
    meter: (t) => ["근절 길이", L2(t).toFixed(2) + " µm"], graph: graphSlide, ui: uiSlide,
    panel: () => `<section class="card"><h2>활주설 — 근절의 길이 변화</h2>
      <p>근육이 수축할 때 <b>액틴 필라멘트가 마이오신 필라멘트 사이로 미끄러져 들어가</b> 근절이 짧아진다. 두 필라멘트의 길이는 변하지 않는다. 아래쪽 띠는 A대(빨강), I대(분홍), H대(노랑)의 길이이다.</p>${legendBand}</section>
      <section class="card"><h3>지금 길이 (µm)</h3><table class="cmp pt" id="lens"></table>
        <p style="font-size:12.5px">㉠ = I대의 절반, ㉡ = 한쪽의 겹친 부분, ㉢ = H대. 근절(X) = 2㉠ + 2㉡ + ㉢, A대 = 2㉡ + ㉢.</p></section>
      <section class="card"><h3>시간에 따른 길이</h3><canvas id="graph" class="gr" width="760" height="310"></canvas>
        <div class="legend"><span><i style="background:#fff"></i>근절</span><span><i style="background:#e0566e"></i>A대</span><span><i style="background:${BC.I}"></i>I대</span><span><i style="background:#ffd27a"></i>H대</span></div></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>문제 풀이 요령</h3><ul>
        <li>근절이 <b>2d</b> 짧아지면 I대 <b>2d</b>, H대 <b>2d</b> 짧아지고, <b>A대는 변하지 않는다</b>.</li>
        <li>㉠(액틴만)은 <b>d</b> 짧아지고, ㉡(겹친 부분)은 <b>d</b> 길어지며, ㉢(마이오신만)은 <b>2d</b> 짧아진다.</li>
        <li>수축할 때 ATP가 쓰인다. 마이오신 머리가 ATP를 분해한다.</li></ul></section>` },
  xb: { name: "③ 교차 다리 회로", unit: "s", build: buildXB, update: updXB, dur: 21, stages: ST3, noGlow: true, cam: [new V(0, -0.6, 0), 16.5, -Math.PI / 2 - 0.3, 1.36],
    panel: () => `<section class="card"><h2>액틴과 마이오신의 상호 작용</h2>
      <p>Ca²⁺과 ATP가 있을 때 마이오신 머리가 액틴에 붙었다 떨어지기를 되풀이하며 액틴 필라멘트를 당긴다. 이 붙는 부분을 <b>교차 다리</b>라고 한다.</p>
      <div class="legend"><span><i style="background:#ffb3c6"></i>액틴</span><span><i style="background:#7cc4ff;border-radius:2px"></i>트로포마이오신</span><span><i style="background:#3fd0b0"></i>트로포닌</span><span><i style="background:#ff4a6a"></i>결합 부위</span><span><i style="background:#66e09a"></i>Ca²⁺</span><span><i style="background:#ffd24a"></i>ATP</span><span><i style="background:#7cc4ff"></i>ADP</span><span><i style="background:#ffb35c"></i>Pi</span></div></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>정리</h3><ul>
        <li><b>Ca²⁺</b>: 트로포닌에 결합 → 트로포마이오신이 비켜남 → 결합 부위가 드러남. 수축의 스위치이다.</li>
        <li><b>ATP</b>: ① 마이오신 머리를 액틴에서 떼어 내고, ② 분해되면서 머리를 다시 장전한다. ③ 근소포체가 Ca²⁺을 회수할 때도 쓰인다.</li>
        <li>죽은 뒤 ATP가 없으면 머리가 액틴에서 떨어지지 못해 근육이 굳는다(사후 경직).</li>
        <li>근육 수축에 쓰이는 ATP는 세포 호흡과 <b>크레아틴 인산</b>의 분해로 보충된다.</li></ul></section>` },
  ec: { name: "④ 흥분에서 수축까지", unit: "s", build: buildEC, update: updEC, dur: 20, stages: ST4, cam: [new V(0, 0.6, 0), 30, -Math.PI / 2 - 0.5, 1.2], graph: graphEC,
    meter: (t) => ["근육의 장력", Math.round(TEN4(t) * 100) + " %"],
    panel: () => `<section class="card"><h2>흥분에서 수축까지</h2>
      <p>운동 뉴런의 흥분이 근육 섬유에 전달되면, 근육 섬유막의 흥분이 <b>T관</b>을 거쳐 <b>근소포체</b>로 전해지고, 근소포체에서 나온 <b>Ca²⁺</b>이 근육 원섬유를 수축시킨다. 앞쪽을 잘라 속을 보였다.</p>${legendBand}</section>
      <section class="card"><h3>근육 섬유막의 흥분 · Ca²⁺ · 장력</h3><canvas id="graph" class="gr" width="760" height="310"></canvas>
        <div class="legend"><span><i style="background:#a8fbff"></i>막전위(활동 전위)</span><span><i style="background:#66e09a"></i>Ca²⁺ 농도</span><span><i style="background:#ff7a8a"></i>장력</span></div>
        <p style="font-size:12.5px">활동 전위는 몇 ms 만에 끝나지만, Ca²⁺이 남아 있는 동안 수축이 이어진다.</p></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>알아 두기</h3><ul>
        <li>신경근 접합부의 신경 전달 물질은 <b>아세틸콜린</b>이다.</li>
        <li>운동 뉴런 하나와 그것이 맡는 근육 섬유들을 <b>운동 단위</b>라고 한다. 힘을 크게 낼 때는 더 많은 운동 단위가 흥분한다.</li>
        <li>근육 섬유 하나는 역치 이상의 자극을 받으면 최대로 수축한다(<b>실무율</b>).</li></ul></section>` },
};
