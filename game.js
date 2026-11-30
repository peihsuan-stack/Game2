const app = document.querySelector('#app');

const levels = [
  { id: 1, zone: 1, title: '分組', place: '教室前排', icon: '👥', pos: [-7.4, 0, 4.3], story: '校慶園遊會有 24 位同學要分組顧攤位。每組人數要一樣多，不能有人落單。' },
  { id: 2, zone: 1, title: '排桌子', place: '活動教室', icon: '🪑', pos: [-8.4, 0, 0.2], story: '總務股長要把 18 張桌子排成整齊的隊伍，每一排的桌數要相同，而且要剛好排完。' },
  { id: 3, zone: 1, title: '檢查號碼牌', place: '器材角落', icon: '🎟️', pos: [-7.2, 0, -4.2], story: '30 位參加者每 5 人一組。器材股長要確認需要準備幾張分組號碼牌。' },
  { id: 4, zone: 1, title: '班長考驗', place: '籌備小舞台', icon: '🏅', pos: [-4.1, 0, -4.3], boss: true, story: '班長要確認 36 位志工能不能平均分成不同小隊，挑出所有可行的隊伍人數。' },
  { id: 5, zone: 2, title: '大隊接力', place: '操場跑道', icon: '🏃', pos: [-0.2, 0, -5.1], story: '紅隊有 24 位同學，藍隊有 36 位同學。兩隊都要分成每隊人數相同的小隊，而且都不能有人剩下。' },
  { id: 6, zone: 2, title: '佈告欄', place: '走廊佈告欄', icon: '📌', pos: [-0.5, 0, -1.8], story: '佈告欄要同時整理 18 張接力照片和 30 張闖關照片。找出能同時平均整理兩種照片的張數。' },
  { id: 7, zone: 2, title: '找出哪裡錯了', place: '器材檢查站', icon: '🔎', pos: [0.2, 0, 1.8], story: '小安說：「3 是 24 和 16 的公因數。」請找出這句話錯在哪裡。' },
  { id: 8, zone: 2, title: '運動會總召', place: '司令台', icon: '📣', pos: [4, 0, 4.7], boss: true, story: '總召要把 28 位五年級選手和 42 位六年級選手分隊。每隊人數要相同，兩個年級都不能有人剩下。' },
  { id: 9, zone: 3, title: '剪彩帶', place: '舞台後台', icon: '🎀', pos: [7.3, 0, 4.1], story: '紅色彩帶長 24 公分，金色彩帶長 36 公分。要剪成一樣長、沒有剩下的彩帶，最長可以剪成幾公分一段？' },
  { id: 10, zone: 3, title: '裝福袋', place: '福袋工作桌', icon: '🎁', pos: [8.3, 0, 0.1], story: '有 30 支鉛筆和 42 顆橡皮擦，要裝成內容相同的福袋，而且每樣都剛好用完。最多能裝幾袋？' },
  { id: 11, zone: 3, title: '裁壁報紙', place: '美術教室', icon: '✂️', pos: [7.3, 0, -4], story: '一張長 48 公分、寬 36 公分的壁報紙，要裁成一樣大的正方形且不留邊料。正方形邊長最大可以是多少公分？' },
  { id: 12, zone: 3, title: '校慶大會', place: '中央舞台', icon: '🎉', pos: [4.1, 0, -4.2], boss: true, story: '校慶大會有 42 個紅色點心包和 56 個藍色紀念杯，要做成內容相同的紀念組合並全部用完。最多能做幾組？每組各有幾個？' }
];

const questions = {
  1: { type: 'single', number: 24, prompt: '24 位同學要平均分組，哪個「每組人數」可行？', options: ['5', '6', '7', '10'], answer: ['6'], explanation: '6 可以整除 24，因為 24 ÷ 6 = 4，剛好分成 4 組。' },
  2: { type: 'multi', number: 18, prompt: '18 張桌子要平均排成多排。每一排可以放幾張？（選出所有可能）', options: ['1', '2', '3', '4', '6', '8', '9', '18'], answer: ['1', '2', '3', '6', '9', '18'], explanation: '每排桌數要是 18 的因數；4 和 8 都不能整除 18。' },
  3: { type: 'text', number: 30, prompt: '30 位參加者每 5 人一組，要準備幾張分組號碼牌？', answer: ['6'], explanation: '30 ÷ 5 = 6，需要準備 6 張號碼牌。' },
  4: { type: 'multi', number: 36, prompt: '班長提出以下隊伍人數，哪些可以讓 36 位志工剛好平均分隊？（複選）', options: ['4 人', '5 人', '6 人', '8 人', '9 人', '12 人'], answer: ['4 人', '6 人', '9 人', '12 人'], explanation: '4、6、9、12 都能整除 36；5 和 8 不能。' },
  5: { type: 'multi', numbers: [24, 36], prompt: '哪些每隊人數可以同時分完紅隊和藍隊？（複選）', options: ['4 人', '5 人', '6 人', '8 人', '12 人', '18 人'], answer: ['4 人', '6 人', '12 人'], explanation: '4、6、12 都能同時整除 24 和 36，是這兩個數的公因數。' },
  6: { type: 'multi', numbers: [18, 30], prompt: '以下哪些張數可以同時平均整理兩種照片？（複選）', options: ['2 張', '3 張', '4 張', '5 張', '6 張', '9 張', '10 張', '15 張'], answer: ['2 張', '3 張', '6 張'], explanation: '2、3、6 同時是 18 和 30 的因數，所以是公因數。' },
  7: { type: 'single', numbers: [24, 16], prompt: '哪一個說法正確指出小安錯在哪裡？', options: ['3 能整除 24，但不能整除 16。', '3 不能整除 24。', '3 能整除 24 和 16。', '16 不能整除 24。'], answer: ['3 能整除 24，但不能整除 16。'], explanation: '3 能整除 24，因為 24 ÷ 3 = 8；但 16 ÷ 3 不是整數，所以 3 不是公因數。', errorHint: '24 的因數有 3，但 16 的因數沒有 3。公因數必須同時是兩個數的因數。' },
  8: { type: 'multi', numbers: [28, 42], prompt: '哪些每隊人數可以讓兩個年級都剛好分隊？（複選）', options: ['2 人', '3 人', '7 人', '12 人', '14 人', '21 人'], answer: ['2 人', '7 人', '14 人'], explanation: '2、7、14 同時整除 28 和 42，是兩個人數的公因數。', errorHint: '先找 28 和 42 各自的因數，再圈出共同出現的數；每隊人數必須同時整除兩個年級。' },
  9: { type: 'text', numbers: [24, 36], prompt: '一段彩帶最長可以剪成幾公分？', answer: ['12'], explanation: '24 和 36 的最大公因數是 12，所以最長可以剪成 12 公分一段。', errorHint: '先找 24 和 36 的公因數：1、2、3、4、6、12，再選最大的數。' },
  10: { type: 'text', numbers: [30, 42], prompt: '最多可以裝成幾袋？', answer: ['6'], explanation: '30 和 42 的最大公因數是 6，所以最多能裝 6 袋；每袋有 5 支鉛筆和 7 顆橡皮擦。', errorHint: '袋數必須同時整除 30 和 42。找出公因數後，選最大的那一個。' },
  11: { type: 'single', numbers: [48, 36], prompt: '正方形邊長最大可以是多少公分？', options: ['6 公分', '8 公分', '12 公分', '18 公分'], answer: ['12 公分'], explanation: '48 和 36 的最大公因數是 12，所以可以裁成邊長 12 公分的正方形。', errorHint: '正方形邊長要同時整除 48 和 36；兩數最大的公因數是 12。' },
  12: { type: 'text', numbers: [42, 56], prompt: '最多能做幾組一樣的紀念組合？', answer: ['14'], explanation: '42 和 56 的最大公因數是 14，所以最多能做 14 組；每組有 3 個紅色點心包和 4 個藍色紀念杯。', errorHint: '組數要同時整除 42 和 56。找出共同因數，再挑最大的數。' }
};

const state = {
  started: false, player: { x: -10, z: 6.3, angle: 0 }, keysDown: new Set(), touch: { x: 0, z: 0 },
  modal: null, selected: [], input: '', tries: {}, completed: new Set(), firstTryCorrect: new Set(), mistakes: [],
  message: '', messageUntil: 0, moving: false, sound: false
};

const factorList = n => Array.from({ length: n }, (_, i) => i + 1).filter(value => n % value === 0);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const isComplete = id => state.completed.has(id);
const zoneDone = zone => levels.filter(level => level.zone === zone).every(level => isComplete(level.id));
const zoneOpen = zone => zone === 1 || zoneDone(zone - 1);
function levelOpen(level) {
  if (!zoneOpen(level.zone)) return false;
  if (level.zone === 1) return level.id === 1 || state.completed.has(level.id - 1);
  const first = (level.zone - 1) * 4 + 1;
  return level.id === first || state.completed.has(level.id - 1);
}

app.innerHTML = `<section class="world-shell">
  <canvas id="campus-canvas" aria-label="可自由走動的三維校園地圖"></canvas>
  <div id="world-labels" aria-hidden="true"></div>
  <div class="world-vignette" aria-hidden="true"></div>
  <div class="world-hud">
    <div class="world-hud-left"><span class="live-dot"></span><div><b>校慶校園</b><small id="area-readout">校慶籌備・因數</small></div></div>
    <div class="world-hud-right"><span id="progress-readout">0 / 12 關</span><span id="key-readout">🔑 0 把</span></div>
  </div>
  <div class="world-instructions"><b>移動角色</b><span>W A S D</span><span>或方向鍵</span></div>
  <div class="world-message" id="world-message" role="status">使用方向鍵或 WASD 移動，走近發光關卡柱開始挑戰。</div>
  <div class="touch-pad" aria-label="觸控移動控制">
    <button data-move="up" aria-label="向前移動">▲</button><button data-move="left" aria-label="向左移動">◀</button><button data-move="down" aria-label="向後移動">▼</button><button data-move="right" aria-label="向右移動">▶</button>
  </div>
  <div id="overlay-root"></div>
</section>`;

const canvas = document.querySelector('#campus-canvas');
const labelRoot = document.querySelector('#world-labels');
const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
const scene = [];
const meshes = {};
let program = null;
let previousFrame = 0;

if (!gl) {
  document.querySelector('#overlay-root').innerHTML = `<div class="game-overlay"><div class="overlay-card"><h1>需要支援 3D 顯示</h1><p>這個瀏覽器目前沒有開啟 WebGL。請使用較新的 Safari、Chrome 或 Firefox 開啟遊戲。</p></div></div>`;
} else {
  initWorld();
  renderLabels();
  bindControls();
  updateHud();
  requestAnimationFrame(frame);
}

function shader(type, source) {
  const item = gl.createShader(type);
  gl.shaderSource(item, source);
  gl.compileShader(item);
  if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(item));
  return item;
}

function initRenderer() {
  const vertex = `attribute vec3 aPosition; attribute vec3 aNormal; uniform mat4 uMVP; uniform mat3 uNormalMatrix; varying float vLight; void main(){ vec3 n=normalize(uNormalMatrix*aNormal); vec3 l=normalize(vec3(-0.45,0.86,0.52)); vLight=0.48+0.52*max(dot(n,l),0.0); gl_Position=uMVP*vec4(aPosition,1.0); }`;
  const fragment = `precision mediump float; uniform vec3 uColor; varying float vLight; void main(){ gl_FragColor=vec4(uColor*vLight,1.0); }`;
  program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  program.aPosition = gl.getAttribLocation(program, 'aPosition');
  program.aNormal = gl.getAttribLocation(program, 'aNormal');
  program.uMVP = gl.getUniformLocation(program, 'uMVP');
  program.uNormalMatrix = gl.getUniformLocation(program, 'uNormalMatrix');
  program.uColor = gl.getUniformLocation(program, 'uColor');
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  gl.clearColor(0.035, 0.075, 0.12, 1);
}

function geometry(name, values) {
  if (meshes[name]) return meshes[name];
  const positions = [], normals = [];
  const triangle = (a, b, c, normal) => { for (const p of [a, b, c]) { positions.push(...p); normals.push(...normal); } };
  const quad = (a, b, c, d, normal) => { triangle(a, b, c, normal); triangle(a, c, d, normal); };

  if (name === 'box') {
    const h = 0.5;
    quad([-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h],[0,0,1]); quad([h,-h,-h],[-h,-h,-h],[-h,h,-h],[h,h,-h],[0,0,-1]);
    quad([-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h],[-1,0,0]); quad([h,-h,h],[h,-h,-h],[h,h,-h],[h,h,h],[1,0,0]);
    quad([-h,h,h],[h,h,h],[h,h,-h],[-h,h,-h],[0,1,0]); quad([-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h],[0,-1,0]);
  } else if (name === 'sphere') {
    const rows = 12, cols = 18;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const point = (ri, ci) => { const phi = Math.PI * ri / rows, theta = 2 * Math.PI * ci / cols; return [Math.sin(phi)*Math.cos(theta), Math.cos(phi), Math.sin(phi)*Math.sin(theta)]; };
      const a=point(r,c), b=point(r,c+1), d=point(r+1,c), e=point(r+1,c+1);
      triangle(a,d,b,a); triangle(b,d,e,b);
    }
  } else if (name === 'cylinder' || name === 'cone') {
    const segments = 20, topRadius = name === 'cone' ? 0 : 0.5, bottomRadius = 0.5;
    for (let i = 0; i < segments; i++) {
      const a = 2*Math.PI*i/segments, b = 2*Math.PI*(i+1)/segments;
      const lowA=[Math.cos(a)*bottomRadius,-.5,Math.sin(a)*bottomRadius], lowB=[Math.cos(b)*bottomRadius,-.5,Math.sin(b)*bottomRadius];
      const highA=[Math.cos(a)*topRadius,.5,Math.sin(a)*topRadius], highB=[Math.cos(b)*topRadius,.5,Math.sin(b)*topRadius];
      const mid=(a+b)/2, n=[Math.cos(mid),.25,Math.sin(mid)];
      triangle(lowA,lowB,highB,n); triangle(lowA,highB,highA,n);
      if (topRadius > 0) triangle([0,.5,0],highA,highB,[0,1,0]);
      triangle([0,-.5,0],lowB,lowA,[0,-1,0]);
    }
  } else if (name === 'pyramid') {
    const a=[-.5,-.5,-.5], b=[.5,-.5,-.5], c=[.5,-.5,.5], d=[-.5,-.5,.5], top=[0,.5,0];
    quad(a,d,c,b,[0,-1,0]);
    const side=(p,q,n)=>triangle(p,q,top,n);
    side(a,b,[0,.4,-1]); side(b,c,[1,.4,0]); side(c,d,[0,.4,1]); side(d,a,[-1,.4,0]);
  } else if (name === 'ring') {
    const inner=values?.inner||3.1, outer=values?.outer||3.8, segments=64;
    for (let i=0;i<segments;i++) {
      const a=2*Math.PI*i/segments,b=2*Math.PI*(i+1)/segments;
      const p=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];
      quad(p(inner,a,0),p(outer,a,0),p(outer,b,0),p(inner,b,0),[0,1,0]);
    }
  }
  const mesh={count:positions.length/3,position:gl.createBuffer(),normal:gl.createBuffer()};
  gl.bindBuffer(gl.ARRAY_BUFFER,mesh.position); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(positions),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,mesh.normal); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(normals),gl.STATIC_DRAW);
  meshes[name]=mesh;
  return mesh;
}

function add(shape, pos, scale, color, rotation=[0,0,0], levelId=null) { scene.push({shape,pos,scale,color,rotation,levelId}); }
function addBox(x,y,z,sx,sy,sz,color,rotation=[0,0,0]) { add('box',[x,y,z],[sx,sy,sz],color,rotation); }
function addCylinder(x,y,z,sx,sy,sz,color) { add('cylinder',[x,y,z],[sx,sy,sz],color); }
function addSphere(x,y,z,sx,sy,sz,color) { add('sphere',[x,y,z],[sx,sy,sz],color); }

function initWorld() {
  initRenderer();
  addBox(0,-.28,0,24,.5,18,'#53704e');
  addBox(-7.5,.015,0,7.1,.08,14,'#6b8064');
  addBox(0,.02,0,7.2,.09,14,'#718c69');
  addBox(7.5,.015,0,7.1,.08,14,'#766c78');
  addBox(-3.8,.06,0,1,.13,2.3,'#c3ae83'); addBox(3.8,.06,0,1,.13,2.3,'#c3ae83');
  addBox(0,.07,-6.8,22,.12,.7,'#cdb88d'); addBox(0,.07,6.8,22,.12,.7,'#cdb88d');

  // Classrooms and festival preparation yard.
  addBox(-9.5,.9,-2.9,3.1,1.8,3.3,'#d8c59a');
  add('pyramid',[-9.5,2.1,-2.9],[3.5,1.15,3.65],'#a85748');
  addBox(-9.5,.16,-1.14,.8,.32,.12,'#795744');
  addBox(-10.45,1,-1.17,.55,.55,.12,'#8ec2c7'); addBox(-8.55,1,-1.17,.55,.55,.12,'#8ec2c7');
  addBox(-10.45,1.45,-1.17,.55,.14,.14,'#e9d596'); addBox(-8.55,1.45,-1.17,.55,.14,.14,'#e9d596');
  addBox(-9.5,2.16,-2.9,.76,.2,.78,'#f3d785');
  addBox(-7.2,.16,1.1,2.2,.32,1.15,'#8b7154');
  for (let i=0;i<3;i++) addBox(-7.95+i*.72,.46,1.1,.08,.58,.08,'#d3bb8e');
  addBox(-6.4,.55,2.8,1.1,1.1,.9,'#d1af72'); addBox(-6.4,1.16,2.8,1.35,.18,1.1,'#597d65');

  // Sports field and oval running track.
  addBox(0,.08,0,5.6,.06,7.5,'#769568');
  add('ring',[0,.16,0],[1,1,1.26],'#c27c61',[0,0,0],null);
  add('ring',[0,.19,0],[1,1,1.22],'#ead2a1',[0,0,0],null);
  add('ring',[0,.22,0],[1,1,1.17],'#c27c61',[0,0,0],null);
  addBox(0,.15,0,4.4,.1,5.1,'#73966a');
  addBox(0,.17,-.9,3.6,.08,.08,'#ead9a9');
  addBox(0,.6,-6.45,3.4,1.05,.2,'#547d91');
  addBox(-1.2,1.32,-6.45,.12,.48,.12,'#e6cc7a'); addBox(1.2,1.32,-6.45,.12,.48,.12,'#e6cc7a');
  addBox(0,1.55,-6.45,2.3,.38,.12,'#ba624d');

  // Stage building, curtains, and festival decorations.
  addBox(8,.92,-2.8,3.6,1.84,3.5,'#9b809e');
  add('pyramid',[8,2.1,-2.8],[4,1.1,3.9],'#594c70');
  addBox(8,2.16,-2.8,.76,.2,.78,'#f0d381');
  addBox(6.2,.32,-.68,4.2,.64,1.05,'#8b5b51');
  addBox(8,1.15,-.9,3.7,1.02,.12,'#a84f5c');
  addBox(6.18,.95,-.9,.25,1.42,.35,'#e3bd73'); addBox(9.82,.95,-.9,.25,1.42,.35,'#e3bd73');
  addBox(8,1.86,-.9,3.85,.2,.3,'#e3bd73');
  addBox(8,.82,.22,2.5,.14,.62,'#c6a76f');
  addBox(5.6,.36,1.65,1.1,.72,.8,'#8d6c57'); addBox(10.2,.36,1.65,1.1,.72,.8,'#8d6c57');

  // Trees, shrubs, and lanterns around the walkable campus.
  const trees=[[-11,5],[-5,6.1],[-2.8,-5.7],[2.6,-5.9],[5.5,6.2],[11,4.7],[11,-5.3],[-11,-5.7]];
  for (const [x,z] of trees) {
    addCylinder(x,.62,z,.32,1.25,.32,'#805d43');
    addSphere(x,1.75,z,.8,.84,.8,'#538469');
    addSphere(x-.34,1.45,z+.14,.54,.55,.54,'#699776');
    addSphere(x+.32,1.48,z-.16,.5,.52,.5,'#628d72');
  }
  for (const x of [-5.2,-3.2,3.2,5.1]) {
    addCylinder(x,.9,0,.12,1.8,.12,'#596875'); addSphere(x,1.84,0,.34,.34,.34,'#f1d68b');
  }
  for (const z of [-5.8,5.8]) { addBox(-3.7,.2,z,.22,.4,.22,'#e5d28d'); addBox(3.7,.2,z,.22,.4,.22,'#e5d28d'); }

  for (const level of levels) addMarker(level);
  createLabels();
}

function addMarker(level) {
  const [x,,z]=level.pos;
  addCylinder(x,.16,z,.9,.28,.9,'#d5bd87');
  addCylinder(x,.34,z,.52,.12,.52,level.zone===1?'#497f6f':level.zone===2?'#527f97':'#86678d');
  addCylinder(x,.98,z,.13,1.25,.13,'#e5d08d');
  addSphere(x,1.7,z,.34,.34,.34,level.boss?'#ef9079':'#f2ce76');
  addBox(x+.36,1.34,z,.75,.44,.12,level.boss?'#ba554f':level.zone===1?'#4a8975':level.zone===2?'#477d9a':'#886d9a',[0,0,-.08]);
  addSphere(x+.36,1.34,z,.11,.11,.11,'#fff0bf');
  const marker = scene.slice(-6);
  marker.forEach((item,index)=>{ item.levelId=level.id; item.markerPart=index; });
}

function createLabels() {
  labelRoot.innerHTML = levels.map(level => `<div class="world-label" data-label="${level.id}"><b>${String(level.id).padStart(2,'0')}${level.boss?' · 頭目':''}</b><span>${esc(level.title)}</span></div>`).join('');
}

function bindControls() {
  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(key)) { state.keysDown.add(key); event.preventDefault(); }
    if (key === 'escape' && state.modal) closeModal();
  }, { passive:false });
  window.addEventListener('keyup', event => state.keysDown.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => { state.keysDown.clear(); state.touch={x:0,z:0}; });
  document.querySelectorAll('[data-move]').forEach(button => {
    const vector = { up:[0,-1],down:[0,1],left:[-1,0],right:[1,0] }[button.dataset.move];
    const press = event => { event.preventDefault(); state.touch={x:vector[0],z:vector[1]}; button.classList.add('pressed'); };
    const release = () => { state.touch={x:0,z:0}; button.classList.remove('pressed'); };
    button.addEventListener('pointerdown',press); button.addEventListener('pointerup',release); button.addEventListener('pointerleave',release); button.addEventListener('pointercancel',release);
  });
  document.querySelector('#overlay-root').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id==='begin-walk') { state.started=true; document.querySelector('#overlay-root').innerHTML=''; setMessage('往前走，靠近第一個發光關卡柱就會開始挑戰。',3500); }
    if (button.id==='answer-submit') submitAnswer();
    if (button.id==='return-world') closeModal();
    if (button.id==='restart-run') restartRun();
    if (button.dataset.answer) chooseAnswer(button.dataset.answer);
  });
  document.querySelector('#overlay-root').addEventListener('input', event => { if (event.target.id==='number-answer') state.input=event.target.value; });
}

function resize() {
  const dpr=Math.min(window.devicePixelRatio||1,2), width=Math.max(1,Math.floor(canvas.clientWidth*dpr)), height=Math.max(1,Math.floor(canvas.clientHeight*dpr));
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);}
}
window.addEventListener('resize',resize);

function frame(time) {
  const dt=Math.min((time-previousFrame)/1000||0,.045); previousFrame=time;
  resize(); updatePlayer(dt,time/1000); drawWorld(time/1000); updateLabels(); updateHud();
  requestAnimationFrame(frame);
}

function updatePlayer(dt, time) {
  if (!state.started || state.modal || state.moving) return;
  let x=state.touch.x,z=state.touch.z;
  if(state.keysDown.has('a')||state.keysDown.has('arrowleft'))x-=1;
  if(state.keysDown.has('d')||state.keysDown.has('arrowright'))x+=1;
  if(state.keysDown.has('w')||state.keysDown.has('arrowup'))z-=1;
  if(state.keysDown.has('s')||state.keysDown.has('arrowdown'))z+=1;
  const length=Math.hypot(x,z);
  if(length>0){x/=length;z/=length;state.player.x=clamp(state.player.x+x*3.7*dt,-11.3,11.3);state.player.z=clamp(state.player.z+z*3.7*dt,-7.4,7.4);state.player.angle=Math.atan2(x,-z);}
  for(const level of levels){
    if(isComplete(level.id))continue;
    const distance=Math.hypot(state.player.x-level.pos[0],state.player.z-level.pos[2]);
    if(distance<1.15){
      if(levelOpen(level)){openLevel(level);break;}
      if(time*1000>state.messageUntil){setMessage('這個地點還沒開放，先完成前一個關卡。',2200);}
      break;
    }
  }
  if(time*1000>state.messageUntil && !state.modal) document.querySelector('#world-message').classList.remove('show');
}

function openLevel(level) {
  state.modal=level.id; state.selected=[]; state.input=''; state.tries[level.id]=state.tries[level.id]||0;
  renderModal();
}

function setMessage(text,duration=2600) {
  state.message=text; state.messageUntil=performance.now()+duration;
  const element=document.querySelector('#world-message');element.textContent=text;element.classList.add('show');
}

function drawWorld(time) {
  if(!program)return;
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const aspect=canvas.width/canvas.height;
  const projection=perspective(50*Math.PI/180,aspect,.1,90);
  const player=state.player;
  const eye=[player.x,17.5,player.z+18], target=[player.x*.68,0,player.z*.3];
  const view=lookAt(eye,target,[0,1,0]);
  gl.useProgram(program);
  for(const item of scene){
    const model=modelMatrix(item.pos,item.scale,item.rotation);
    const mvp=multiply(projection,multiply(view,model));
    const mesh=geometry(item.shape);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.position);gl.enableVertexAttribArray(program.aPosition);gl.vertexAttribPointer(program.aPosition,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.normal);gl.enableVertexAttribArray(program.aNormal);gl.vertexAttribPointer(program.aNormal,3,gl.FLOAT,false,0,0);
    gl.uniformMatrix4fv(program.uMVP,false,mvp);
    const rotation=rotationMatrix(item.rotation);gl.uniformMatrix3fv(program.uNormalMatrix,false,new Float32Array([rotation[0],rotation[1],rotation[2],rotation[4],rotation[5],rotation[6],rotation[8],rotation[9],rotation[10]]));
    gl.uniform3fv(program.uColor,colorFor(item));gl.drawArrays(gl.TRIANGLES,0,mesh.count);
  }
  drawStudent(time,projection,view);
}

function colorFor(item) {
  if(!item.levelId)return hexColor(item.color);
  const level=levels.find(entry=>entry.id===item.levelId);
  if(state.completed.has(item.levelId))return hexColor('#72c99b');
  if(levelOpen(level))return hexColor(level.boss?'#ed8d79':'#f4ce76');
  return hexColor('#86939e');
}

function drawStudent(time,projection,view) {
  const moving=!!(state.touch.x||state.touch.z||state.keysDown.size);
  const bounce=moving?Math.sin(time*14)*.055:Math.sin(time*2.2)*.018;
  const leg=Math.sin(time*14)*.17*(moving?1:0);
  const parts=[
    ['sphere',[0,1.12+bounce,0],[.5,.57,.37],'#e9b28a'],['sphere',[0,1.48+bounce,0],[.53,.31,.4],'#352e31'],
    ['box',[0,.65+bounce,0],[.66,.78,.42],'#e17a55'],['box',[0,.67+bounce,-.29],[.4,.54,.22],'#4a6878'],
    ['box',[-.2,.15+Math.max(0,leg),-.04],[.2,.45,.22],'#33465a',[0,0,leg]],['box',[.2,.15+Math.max(0,-leg),-.04],[.2,.45,.22],'#33465a',[0,0,-leg]],
    ['box',[-.2,.84+bounce,.02],[.19,.52,.2],'#e17a55',[0,0,-.16]],['box',[.2,.84+bounce,.02],[.19,.52,.2],'#e17a55',[0,0,.16]],
    ['sphere',[-.16,1.15+bounce,.34],[.055,.06,.04],'#292c33'],['sphere',[.16,1.15+bounce,.34],[.055,.06,.04],'#292c33']
  ];
  for(const [shape,local,scale,color,rot=[0,0,0]] of parts){
    const offset=rotateY(local,state.player.angle);const pos=[state.player.x+offset[0],local[1],state.player.z+offset[2]];const angles=[rot[0],rot[1]+state.player.angle,rot[2]];
    const model=modelMatrix(pos,scale,angles),mvp=multiply(projection,multiply(view,model)),mesh=geometry(shape);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.position);gl.vertexAttribPointer(program.aPosition,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.normal);gl.vertexAttribPointer(program.aNormal,3,gl.FLOAT,false,0,0);
    gl.uniformMatrix4fv(program.uMVP,false,mvp);const r=rotationMatrix(angles);gl.uniformMatrix3fv(program.uNormalMatrix,false,new Float32Array([r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]]));gl.uniform3fv(program.uColor,hexColor(color));gl.drawArrays(gl.TRIANGLES,0,mesh.count);
  }
}

function renderLabels() {
  labelRoot.innerHTML=levels.map(level=>`<div class="world-label" data-label="${level.id}"><b>${String(level.id).padStart(2,'0')}${level.boss?' · 頭目':''}</b><span>${esc(level.title)}</span></div>`).join('');
}

function updateLabels() {
  const aspect=canvas.width/canvas.height,projection=perspective(50*Math.PI/180,aspect,.1,90),player=state.player;
  const view=lookAt([player.x,17.5,player.z+18],[player.x*.68,0,player.z*.3],[0,1,0]);
  for(const level of levels){
    const p=project(level.pos[0],2.05,level.pos[2],projection,view);
    const element=labelRoot.querySelector(`[data-label="${level.id}"]`);
    element.style.left=`${p.x}px`;element.style.top=`${p.y}px`;element.style.display=p.visible?'grid':'none';
    element.classList.toggle('is-open',levelOpen(level));element.classList.toggle('is-done',isComplete(level.id));element.classList.toggle('is-next',levelOpen(level)&&!isComplete(level.id));
  }
}

function updateHud() {
  const current=levels.find(level=>Math.hypot(state.player.x-level.pos[0],state.player.z-level.pos[2])<2)||levels.find(level=>levelOpen(level)&&!isComplete(level.id))||levels[0];
  const area=['校慶籌備・因數','操場與走廊・公因數','舞台與總結・最大公因數'][current.zone-1];
  document.querySelector('#area-readout').textContent=area;
  document.querySelector('#progress-readout').textContent=`${state.completed.size} / 12 關`;
  document.querySelector('#key-readout').textContent=`🔑 ${state.completed.size} 把`;
}

function renderModal() {
  const level=levels.find(entry=>entry.id===state.modal);if(!level)return;
  const zoneName=['校慶籌備','操場與走廊','舞台與總結'][level.zone-1];
  if(state.completed.has(level.id)){
    document.querySelector('#overlay-root').innerHTML=`<div class="game-overlay"><article class="overlay-card"><div class="modal-kicker">${zoneName} · 任務完成</div><div class="modal-icon">🔑</div><h2>${esc(level.title)}已通過</h2><p class="modal-story">你已經拿到這一關的鑰匙。接著走向下一個發光關卡柱。</p><button class="button primary" id="return-world">回到校園</button></article></div>`;return;
  }
  const question=questions[level.id];
  const feedback=state.modalFeedback?`<div class="quiz-feedback ${state.modalFeedback.correct?'good':'bad'}"><b>${state.modalFeedback.correct?'🔑 答對了，拿到任務鑰匙！':'再對照線索想一想'}</b><p>${esc(state.modalFeedback.text)}</p>${factorDetails(question)}${state.modalFeedback.correct?'<button class="button primary" id="return-world">回到校園</button>':'<small>調整答案再試一次，不會扣愛心。</small>'}</div>`:'';
  const choices=question.type==='text'?`<label class="number-field">輸入答案<input id="number-answer" type="number" inputmode="numeric" min="1" max="60" placeholder="例如：6" value="${esc(state.input)}"></label>`:question.options.map(option=>`<button class="quiz-choice${state.selected.includes(option)?' selected':''}" data-answer="${esc(option)}" aria-pressed="${state.selected.includes(option)}"><span>${state.selected.includes(option)?'✓':''}</span>${esc(option)}</button>`).join('');
  document.querySelector('#overlay-root').innerHTML=`<div class="game-overlay"><article class="overlay-card quiz-overlay"><div class="modal-kicker">${level.boss?'BOSS STAGE · 頭目關':`LEVEL ${String(level.id).padStart(2,'0')} · ${zoneName}`}</div><div class="modal-icon">${level.icon}</div><p class="modal-location">${esc(level.place)} · ${question.type==='multi'?'複選挑戰':question.type==='text'?'填答挑戰':'單選挑戰'}</p><h2>${esc(level.title)}</h2><p class="modal-story">${esc(level.story)}</p><div class="question-panel"><b>${esc(question.prompt)}</b><div class="quiz-choices${question.type==='text'?' text-answer':''}">${choices}</div><button class="button primary submit-answer" id="answer-submit">確認答案</button></div>${feedback}<button class="text-button" id="return-world">離開關卡</button></article></div>`;
}

function factorDetails(question){
  const numbers=question.numbers||[question.number];
  return `<div class="factor-note${numbers.length>1?' multiple':''}">${numbers.map(number=>`<span class="factor-line"><strong>${number} 的因數</strong>${factorList(number).join('、')}</span>`).join('')}</div>`;
}

state.modalFeedback=null;
function chooseAnswer(value){if(state.modalFeedback?.correct)return;const level=levels.find(entry=>entry.id===state.modal),q=questions[level.id];if(q.type==='single')state.selected=[value];else state.selected=state.selected.includes(value)?state.selected.filter(item=>item!==value):[...state.selected,value];state.modalFeedback=null;renderModal();}
function submitAnswer(){
  if(state.modalFeedback?.correct)return;
  const level=levels.find(entry=>entry.id===state.modal),q=questions[level.id];
  if(q.type==='text')state.selected=state.input.trim()?[String(Number(state.input.trim()))]:[];
  if(!state.selected.length){state.modalFeedback={correct:false,text:q.type==='text'?'先輸入 1 到 60 的數字，再確認答案。':'先選一個答案，再按「確認答案」。'};renderModal();return;}
  const tries=(state.tries[level.id]||0)+1;state.tries[level.id]=tries;
  const correct=state.selected.length===q.answer.length&&q.answer.every(value=>state.selected.includes(value));
  if(correct){state.completed.add(level.id);if(tries===1)state.firstTryCorrect.add(level.id);state.modalFeedback={correct:true,text:q.explanation};}
  else{
    const numbers=q.numbers||[q.number];
    let diagnosis=q.errorHint||q.explanation;
    if(q.type==='single'){
      const n=Number((state.selected[0]||'').replace(/[^0-9]/g,''));
      if(!q.errorHint&&n&&q.number%n!==0)diagnosis=`${n} 不能整除 ${q.number}，因為 ${q.number} ÷ ${n} 不是整數。`;
    } else if(q.type==='text') diagnosis=q.errorHint||`再檢查一次：要找的是 ${numbers.join(' 和 ')} 的最大公因數。`;
    else{
      const correctSet=new Set(q.answer),extra=state.selected.filter(value=>!correctSet.has(value)),missing=q.answer.filter(value=>!state.selected.includes(value)),parts=[];
      extra.forEach(value=>{
        const n=Number(value.replace(/[^0-9]/g,''));
        if(!n)return;
        const divides=numbers.map(number=>number%n===0);
        if(divides.some(Boolean)&&!divides.every(Boolean)){
          const yes=numbers.filter((_,i)=>divides[i]),no=numbers.filter((_,i)=>!divides[i]);
          parts.push(`${value} 能整除 ${yes.join(' 和 ')}，但不能整除 ${no.join(' 和 ')}，所以不是公因數。`);
        } else if(!divides.every(Boolean)) parts.push(`${value} 不能同時整除 ${numbers.join(' 和 ')}，不是公因數。`);
        else parts.push(`${value} 是公因數，但請再依題目條件檢查是否要選它。`);
      });
      if(missing.length)parts.push(`還漏了 ${missing.join('、')}，它們能同時整除 ${numbers.join(' 和 ')}。`);
      diagnosis=parts.join(' ')||q.explanation;
    }
    const item={id:level.id,title:level.title,text:diagnosis,answer:q.answer};const previous=state.mistakes.findIndex(m=>m.id===level.id);if(previous<0)state.mistakes.push(item);else state.mistakes[previous]=item;
    state.modalFeedback={correct:false,text:diagnosis};
  }
  renderModal();
}

function closeModal(){const finishedBoss=state.modal===12&&state.completed.has(12);state.modal=null;state.modalFeedback=null;state.selected=[];state.input='';document.querySelector('#overlay-root').innerHTML='';if(finishedBoss)showResults();}
function showIntro(){document.querySelector('#overlay-root').innerHTML=`<div class="game-overlay intro-overlay"><article class="overlay-card intro-card"><div class="modal-kicker">SCHOOL FESTIVAL QUEST · GRADE 5</div><div class="intro-mascot">🎒</div><h1>校慶小幫手<br><em>因數大冒險</em></h1><p>操控五年級學生在 3D 校園裡走動。走近發光關卡柱，才會開始校慶任務。</p><div class="control-reminder"><span>⌨️　WASD／方向鍵</span><span>📱　觸控方向鍵</span></div><button class="button primary" id="begin-walk">進入校園　→</button></article></div>`;}
function showResults(){state.modal='result';const accuracy=Math.round(state.firstTryCorrect.size/12*100),starCount=accuracy===100?3:accuracy>=75?2:accuracy>=50?1:0,stars='★'.repeat(starCount)+'☆'.repeat(3-starCount);const review=state.mistakes.length?state.mistakes.map(item=>`<li><b>第 ${item.id} 關・${esc(item.title)}</b><p>${esc(item.text)}</p><small>正確答案：${esc(item.answer.join('、'))}</small></li>`).join(''):'<p class="no-mistakes">目前沒有需要回顧的錯題。記得說說你怎麼判斷！</p>';
  document.querySelector('#overlay-root').innerHTML=`<div class="game-overlay"><article class="overlay-card result-overlay"><div class="modal-kicker">校慶三區任務完成</div><div class="result-stars">${stars}</div><h2>做得好，校慶小幫手！</h2><div class="result-numbers"><div><small>全程首次答對率</small><b>${accuracy}%</b><span>${state.firstTryCorrect.size} / 12 題首次答對</span></div><div><small>任務鑰匙</small><b>12 / 12</b><span>三區關卡全部完成</span></div></div><h3>錯題回顧</h3><ul class="mistake-list">${review}</ul><p class="completion-note">你完成了因數、公因數與最大公因數的 12 個校慶任務。</p><button class="button primary" id="restart-run">再走一次</button></article></div>`;
}
function restartRun(){state.started=false;state.player={x:-10,z:6.3,angle:0};state.modal=null;state.selected=[];state.input='';state.tries={};state.completed=new Set();state.firstTryCorrect=new Set();state.mistakes=[];state.modalFeedback=null;document.querySelector('#overlay-root').innerHTML='';showIntro();updateHud();}

function createOverlay(){if(!state.started&&!state.modal)showIntro();}
createOverlay();

function colorParse(hex){const n=parseInt(hex.replace('#',''),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
function hexColor(hex){return new Float32Array(colorParse(hex));}
function perspective(fovy,aspect,near,far){const f=1/Math.tan(fovy/2),nf=1/(near-far);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);}
function multiply(a,b){const out=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return out;}
function translation(x,y,z){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]);}
function scaling(x,y,z){return new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]);}
function rotationMatrix(rot){const [x,y,z]=rot,[cx,sx]=[Math.cos(x),Math.sin(x)],[cy,sy]=[Math.cos(y),Math.sin(y)],[cz,sz]=[Math.cos(z),Math.sin(z)];const rx=new Float32Array([1,0,0,0,0,cx,sx,0,0,-sx,cx,0,0,0,0,1]),ry=new Float32Array([cy,0,-sy,0,0,1,0,0,sy,0,cy,0,0,0,0,1]),rz=new Float32Array([cz,sz,0,0,-sz,cz,0,0,0,0,1,0,0,0,0,1]);return multiply(multiply(ry,rx),rz);}
function modelMatrix(pos,scale,rot){return multiply(multiply(translation(...pos),rotationMatrix(rot)),scaling(...scale));}
function normalize(v){const l=Math.hypot(...v)||1;return v.map(x=>x/l);}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function lookAt(eye,center,up){const z=normalize([eye[0]-center[0],eye[1]-center[1],eye[2]-center[2]]),x=normalize(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);}
function rotateY(v,a){return[v[0]*Math.cos(a)+v[2]*Math.sin(a),v[1],-v[0]*Math.sin(a)+v[2]*Math.cos(a)];}
function project(x,y,z,projection,view){const v=multiply(multiply(projection,view),new Float32Array([x,y,z,1])),w=v[3],nx=v[0]/w,ny=v[1]/w;return{x:(nx*.5+.5)*canvas.clientWidth,y:(1-(ny*.5+.5))*canvas.clientHeight,visible:w>0&&Math.abs(nx)<1.2&&Math.abs(ny)<1.2};}
