import * as THREE from 'three';﻿
﻿
// ========== 全局变量 ==========﻿
let container, scene, camera, renderer;﻿
let compassGroup;﻿
let raycaster, mouse;﻿
let clock;﻿
let selectedObject = null;﻿
let spherical = { theta: 0, phi: Math.PI / 3, radius: 8 };﻿
let target = new THREE.Vector3(0, 0, 0);﻿
let isDragging = false;﻿
let previousMouse = { x: 0, y: 0 };﻿
let autoRotateFlag = true;﻿
let touchStartDist = 0;﻿
﻿
// ========== 二十八宿数据 ==========﻿
const starMansions = [﻿
{ name: '角', element: '木', animal: '蛟', direction: '东', fortune: '吉', meaning: '新生与希望，宜出行、求学' },﻿
{ name: '亢', element: '金', animal: '龙', direction: '东', fortune: '平', meaning: '刚强坚定，宜决策、诉讼' },﻿
{ name: '氐', element: '土', animal: '貉', direction: '东', fortune: '吉', meaning: '根基稳定，宜建屋、婚嫁' },﻿
{ name: '房', element: '日', animal: '兔', direction: '东', fortune: '吉', meaning: '光明温暖，宜开业、庆典' },﻿
{ name: '心', element: '月', animal: '狐', direction: '东', fortune: '凶', meaning: '暗藏危机，宜静不宜动' },﻿
{ name: '尾', element: '火', animal: '虎', direction: '东', fortune: '平', meaning: '力量积蓄，宜筹备、规划' },﻿
{ name: '箕', element: '水', animal: '豹', direction: '东', fortune: '吉', meaning: '灵动善变，宜出行、贸易' },﻿
{ name: '斗', element: '木', animal: '獬', direction: '北', fortune: '吉', meaning: '量度公平，宜交易、订约' },﻿
{ name: '牛', element: '金', animal: '牛', direction: '北', fortune: '平', meaning: '勤劳耕耘，宜劳作、储蓄' },﻿
{ name: '女', element: '土', animal: '蝠', direction: '北', fortune: '凶', meaning: '阴气较重，宜祭祀、静养' },﻿
{ name: '虚', element: '日', animal: '鼠', direction: '北', fortune: '凶', meaning: '空虚不安，忌远行、动土' },﻿
{ name: '危', element: '月', animal: '燕', direction: '北', fortune: '平', meaning: '危机并存，宜谨慎行事' },﻿
{ name: '室', element: '火', animal: '猪', direction: '北', fortune: '吉', meaning: '安居乐业，宜搬家、装修' },﻿
{ name: '壁', element: '水', animal: '㺄', direction: '北', fortune: '吉', meaning: '文采斐然，宜读书、创作' }﻿
];﻿
﻿
const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];﻿
const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];﻿
const zodiacAnimals = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];﻿
const fiveElements = ['木', '火', '土', '金', '水'];﻿
﻿
// ========== 初始化 ==========﻿
document.addEventListener('DOMContentLoaded', () => {﻿
createStars();﻿
createParticles();﻿
initBirthForm();﻿
setupEventListeners();﻿
initThreeJS();﻿
animate();﻿
});﻿
﻿
function createStars() {﻿
const bg = document.getElementById('starsBg');﻿
if (!bg) return;﻿
for (let i = 0; i < 200; i++) {﻿
const star = document.createElement('div');﻿
star.className = 'star-dot';﻿
star.style.cssText = `width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;left:${Math.random()*100}%;top:${Math.random()*100}%;--dur:${Math.random()*4+2}s;--delay:${Math.random()*5}s;`;﻿
bg.appendChild(star);﻿
}﻿
}﻿
﻿
function createParticles() {﻿
const layer = document.getElementById('particlesLayer');﻿
if (!layer) return;﻿
for (let i = 0; i < 30; i++) {﻿
const p = document.createElement('div');﻿
p.className = 'particle';﻿
p.style.cssText = `width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;left:${Math.random()*100}%;--float-dur:${Math.random()*8+6}s;--float-delay:${Math.random()*10}s;`;﻿
layer.appendChild(p);﻿
}﻿
}﻿
﻿
// ========== Three.js 初始化 ==========﻿
function initThreeJS() {﻿
container = document.getElementById('compassContainer');﻿
if (!container) return;﻿
﻿
clock = new THREE.Clock();﻿
scene = new THREE.Scene();﻿
﻿
camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.5, 100);﻿
updateCameraPosition();﻿
﻿
renderer = new THREE.WebGLRenderer({﻿
canvas: document.getElementById('compassCanvas'),﻿
antialias: true,﻿
alpha: true﻿
});﻿
renderer.setSize(container.clientWidth, container.clientHeight);﻿
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));﻿
﻿
raycaster = new THREE.Raycaster();﻿
mouse = new THREE.Vector2();﻿
﻿
setupLights();﻿
compassGroup = new THREE.Group();﻿
createCompass();﻿
scene.add(compassGroup);﻿
setupControls();﻿
window.addEventListener('resize', onResize);﻿
}﻿
﻿
function updateCameraPosition() {﻿
camera.position.set(﻿
spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta),﻿
spherical.radius * Math.cos(spherical.phi),﻿
spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta)﻿
);﻿
camera.lookAt(target);﻿
}﻿
﻿
function setupControls() {﻿
const canvas = renderer.domElement;﻿
﻿
canvas.addEventListener('mousedown', e => {﻿
isDragging = true;﻿
previousMouse.x = e.clientX;﻿
previousMouse.y = e.clientY;﻿
canvas.style.cursor = 'grabbing';﻿
});﻿
﻿
window.addEventListener('mousemove', e => {﻿
if (!isDragging) return;﻿
spherical.theta -= (e.clientX - previousMouse.x) * 0.005;﻿
spherical.phi -= (e.clientY - previousMouse.y) * 0.005;﻿
spherical.phi = Math.max(0.2, Math.min(Math.PI / 2 + 0.3, spherical.phi));﻿
updateCameraPosition();﻿
previousMouse.x = e.clientX;﻿
previousMouse.y = e.clientY;﻿
});﻿
﻿
window.addEventListener('mouseup', () => {﻿
isDragging = false;﻿
canvas.style.cursor = 'grab';﻿
});﻿
﻿
canvas.addEventListener('wheel', e => {﻿
e.preventDefault();﻿
spherical.radius += e.deltaY * 0.01;﻿
spherical.radius = Math.max(4, Math.min(15, spherical.radius));﻿
updateCameraPosition();﻿
});﻿
﻿
canvas.addEventListener('touchstart', e => {﻿
isDragging = true;﻿
previousMouse.x = e.touches[0].clientX;﻿
previousMouse.y = e.touches[0].clientY;﻿
if (e.touches.length === 2) {﻿
touchStartDist = Math.hypot(﻿
e.touches[0].clientX - e.touches[1].clientX,﻿
e.touches[0].clientY - e.touches[1].clientY﻿
);﻿
}﻿
});﻿
﻿
canvas.addEventListener('touchmove', e => {﻿
e.preventDefault();﻿
if (!isDragging) return;﻿
if (e.touches.length === 2) {﻿
const dist = Math.hypot(﻿
e.touches[0].clientX - e.touches[1].clientX,﻿
e.touches[0].clientY - e.touches[1].clientY﻿
);﻿
spherical.radius -= (dist - touchStartDist) * 0.02;﻿
spherical.radius = Math.max(4, Math.min(15, spherical.radius));﻿
touchStartDist = dist;﻿
} else {﻿
spherical.theta -= (e.touches[0].clientX - previousMouse.x) * 0.005;﻿
spherical.phi -= (e.touches[0].clientY - previousMouse.y) * 0.005;﻿
spherical.phi = Math.max(0.2, Math.min(Math.PI / 2 + 0.3, spherical.phi));﻿
previousMouse.x = e.touches[0].clientX;﻿
previousMouse.y = e.touches[0].clientY;﻿
}﻿
updateCameraPosition();﻿
});﻿
﻿
canvas.addEventListener('touchend', () => { isDragging = false; });﻿
canvas.addEventListener('click', onCompassClick);﻿
}﻿
﻿
function setupLights() {﻿
scene.add(new THREE.AmbientLight(0x2a3a5c, 0.8));﻿
const p = new THREE.PointLight(0xd4a853, 3, 15);﻿
p.position.set(0, 2, 5);﻿
scene.add(p);﻿
const b = new THREE.PointLight(0x4a90d9, 1.5, 10);﻿
b.position.set(0, -3, 0);﻿
scene.add(b);﻿
}﻿
﻿
// ========== 创建罗盘 ==========﻿
function createCompass() {﻿
createBase();﻿
createBaguaRing();﻿
createGanzhiPillars();﻿
createStarRing();﻿
createCenterSphere();﻿
createPointer();﻿
}﻿
﻿
function createBase() {﻿
[﻿
{ r: 3.8, h: 0.15, c: 0x1a2744 },﻿
{ r: 3.5, h: 0.2, c: 0x2a3a5c },﻿
{ r: 3.0, h: 0.25, c: 0x1a2744 }﻿
].forEach((cfg, i) => {﻿
const m = new THREE.Mesh(﻿
new THREE.CylinderGeometry(cfg.r, cfg.r + 0.05, cfg.h, 64),﻿
new THREE.MeshStandardMaterial({ color: cfg.c, metalness: 0.6, roughness: 0.3, emissive: cfg.c, emissiveIntensity: 0.1 })﻿
);﻿
m.position.y = -0.5 + i * 0.22;﻿
compassGroup.add(m);﻿
﻿
const r = new THREE.Mesh(﻿
new THREE.TorusGeometry(cfg.r, 0.03, 16, 64),﻿
new THREE.MeshStandardMaterial({ color: 0xd4a853, metalness: 0.9, roughness: 0.2, emissive: 0xd4a853, emissiveIntensity: 0.5 })﻿
);﻿
r.rotation.x = Math.PI / 2;﻿
r.position.y = -0.5 + i * 0.22 + cfg.h / 2;﻿
compassGroup.add(r);﻿
});﻿
}﻿
﻿
function createBaguaRing() {﻿
const r = 3.2;﻿
const meanings = ['乾为天·刚健', '兑为泽·喜悦', '离为火·光明', '震为雷·震动', '巽为风·入微', '坎为水·险陷', '艮为山·静止', '坤为地·柔顺'];﻿
for (let i = 0; i < 8; i++) {﻿
const a = (i / 8) * Math.PI * 2;﻿
const s = new THREE.Mesh(﻿
new THREE.SphereGeometry(0.12, 16, 16),﻿
new THREE.MeshStandardMaterial({﻿
color: i % 2 === 0 ? 0xd4a853 : 0xc43a31,﻿
metalness: 0.8, roughness: 0.2,﻿
emissive: i % 2 === 0 ? 0xd4a853 : 0xc43a31,﻿
emissiveIntensity: 0.5﻿
})﻿
);﻿
s.position.set(Math.cos(a) * r, 0.3, Math.sin(a) * r);﻿
s.userData = { type: 'bagua', name: '八卦', index: i, meaning: meanings[i], defaultEmissive: 0.5 };﻿
compassGroup.add(s);﻿
}﻿
}﻿
﻿
function createGanzhiPillars() {﻿
const elements = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];﻿
for (let i = 0; i < 10; i++) {﻿
const a = (i / 10) * Math.PI * 2, r = 2.5;﻿
const p = new THREE.Mesh(﻿
new THREE.CylinderGeometry(0.04, 0.06, 0.6, 8),﻿
new THREE.MeshStandardMaterial({ color: 0xd4a853, metalness: 0.7, roughness: 0.3, emissive: 0xd4a853, emissiveIntensity: 0.3 })﻿
);﻿
p.position.set(Math.cos(a) * r, 0.5, Math.sin(a) * r);﻿
p.userData = { type: 'tiangan', name: '天干', value: heavenlyStems[i], element: elements[i], defaultEmissive: 0.3 };﻿
compassGroup.add(p);﻿
﻿
const t = new THREE.Mesh(﻿
new THREE.SphereGeometry(0.08, 8, 8),﻿
new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xffd700, emissiveIntensity: 0.8 })﻿
);﻿
t.position.set(Math.cos(a) * r, 0.82, Math.sin(a) * r);﻿
t.userData = p.userData;﻿
compassGroup.add(t);﻿
}﻿
for (let i = 0; i < 12; i++) {﻿
const a = (i / 12) * Math.PI * 2 + Math.PI / 24, r = 1.8;﻿
const p = new THREE.Mesh(﻿
new THREE.CylinderGeometry(0.04, 0.06, 0.5, 8),﻿
new THREE.MeshStandardMaterial({ color: 0xc43a31, metalness: 0.7, roughness: 0.3, emissive: 0xc43a31, emissiveIntensity: 0.3 })﻿
);﻿
p.position.set(Math.cos(a) * r, 0.45, Math.sin(a) * r);﻿
p.userData = { type: 'dizhi', name: '地支', value: earthlyBranches[i], zodiac: zodiacAnimals[i], defaultEmissive: 0.3 };﻿
compassGroup.add(p);﻿
}﻿
}﻿
﻿
function createStarRing() {﻿
const r = 3.5;﻿
starMansions.forEach((m, i) => {﻿
const a = (i / 28) * Math.PI * 2;﻿
const x = Math.cos(a) * r, z = Math.sin(a) * r;﻿
const color = m.fortune === '吉' ? 0x4caf84 : (m.fortune === '凶' ? 0xc43a31 : 0xd4a853);﻿
const mk = new THREE.Mesh(﻿
new THREE.SphereGeometry(0.1, 12, 12),﻿
new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.3, emissive: color, emissiveIntensity: 0.4 })﻿
);﻿
mk.position.set(x, 0.25, z);﻿
mk.userData = { type: 'star', name: m.name + '宿', animal: m.animal, element: m.element, fortune: m.fortune, meaning: m.meaning, defaultEmissive: 0.4 };﻿
mk.name = m.name + '宿';﻿
compassGroup.add(mk);﻿
﻿
if (i > 0) {﻿
const pa = ((i - 1) / 28) * Math.PI * 2;﻿
compassGroup.add(new THREE.Line(﻿
new THREE.BufferGeometry().setFromPoints([﻿
new THREE.Vector3(Math.cos(pa) * r, 0.25, Math.sin(pa) * r),﻿
new THREE.Vector3(x, 0.25, z)﻿
]),﻿
new THREE.LineBasicMaterial({ color: 0xd4a853, transparent: true, opacity: 0.3 })﻿
));﻿
}﻿
});﻿
}﻿
﻿
function createCenterSphere() {﻿
const s = new THREE.Mesh(﻿
new THREE.SphereGeometry(0.35, 32, 32),﻿
new THREE.MeshStandardMaterial({ color: 0xd4a853, metalness: 0.3, roughness: 0.2, emissive: 0xd4a853, emissiveIntensity: 0.8 })﻿
);﻿
s.position.y = 0.1;﻿
compassGroup.add(s);﻿
﻿
const rm = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xffd700, emissiveIntensity: 1, metalness: 0.5, roughness: 0.2 });﻿
const rg = new THREE.TorusGeometry(0.5, 0.04, 16, 32);﻿
[Math.PI / 2, Math.PI / 3].forEach(rot => {﻿
const ring = new THREE.Mesh(rg.clone(), rm.clone());﻿
ring.rotation.x = rot;﻿
ring.position.y = 0.1;﻿
ring.name = rot === Math.PI / 2 ? 'centerRing' : 'centerRing2';﻿
compassGroup.add(ring);﻿
});﻿
}﻿
﻿
function createPointer() {﻿
const p = new THREE.Mesh(﻿
new THREE.ConeGeometry(0.08, 0.8, 8),﻿
new THREE.MeshStandardMaterial({ color: 0xc43a31, metalness: 0.8, roughness: 0.2, emissive: 0xc43a31, emissiveIntensity: 0.6 })﻿
);﻿
p.position.set(0, 1.2, 0);﻿
p.rotation.z = Math.PI;﻿
p.name = 'pointer';﻿
compassGroup.add(p);﻿
}﻿
﻿
// ========== 动画循环 ==========﻿
function animate() {﻿
requestAnimationFrame(animate);﻿
const delta = clock.getDelta();﻿
﻿
if (autoRotateFlag && !isDragging) {﻿
spherical.theta += delta * 0.3;﻿
updateCameraPosition();﻿
}﻿
﻿
const r1 = compassGroup.getObjectByName('centerRing');﻿
const r2 = compassGroup.getObjectByName('centerRing2');﻿
if (r1) r1.rotation.z += delta * 0.3;﻿
if (r2) r2.rotation.z -= delta * 0.2;﻿
﻿
if (selectedObject && selectedObject.material) {﻿
selectedObject.material.emissiveIntensity = 1.2 + Math.sin(Date.now() * 0.005) * 0.4;﻿
}﻿
﻿
renderer.render(scene, camera);﻿
}﻿
﻿
function onResize() {﻿
camera.aspect = container.clientWidth / container.clientHeight;﻿
camera.updateProjectionMatrix();﻿
renderer.setSize(container.clientWidth, container.clientHeight);﻿
}﻿
﻿
// ========== 点击检测 ==========﻿
function onCompassClick(e) {﻿
const rect = renderer.domElement.getBoundingClientRect();﻿
mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;﻿
mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;﻿
detectIntersection();﻿
}﻿
﻿
function detectIntersection() {﻿
raycaster.setFromCamera(mouse, camera);﻿
const hits = raycaster.intersectObjects(compassGroup.children, true);﻿
﻿
if (selectedObject && selectedObject.material) {﻿
selectedObject.material.emissiveIntensity = selectedObject.userData?.defaultEmissive || 0.5;﻿
selectedObject = null;﻿
}﻿
﻿
if (hits.length > 0) {﻿
const obj = hits[0].object;﻿
if (obj.userData?.type) {﻿
selectedObject = obj;﻿
obj.userData.defaultEmissive = obj.userData.defaultEmissive ?? obj.material.emissiveIntensity;﻿
obj.material.emissiveIntensity = 1.5;﻿
updateSelectedInfo(obj.userData);﻿
}﻿
}﻿
}﻿
﻿
function updateSelectedInfo(d) {﻿
const icons = { star: '⭐', bagua: '☯️', tiangan: '🔆', dizhi: '🌍' };﻿
const labels = { star: '二十八宿', bagua: '八卦', tiangan: '十天干', dizhi: '十二地支' };﻿
const $ = id => document.getElementById(id);﻿
﻿
if ($('selectedIcon')) $('selectedIcon').textContent = icons[d.type] || '🧭';﻿
if ($('selectedName')) $('selectedName').textContent = d.name + (d.value ? ' · ' + d.value : '');﻿
if ($('selectedType')) $('selectedType').textContent = labels[d.type] || '';﻿
﻿
let m = '';﻿
if (d.type === 'star') m = `${d.animal} · ${d.element}行 · ${d.fortune}\n${d.meaning}`;﻿
else if (d.type === 'bagua') m = d.meaning;﻿
else if (d.type === 'tiangan') m = '五行属' + d.element;﻿
else if (d.type === 'dizhi') m = '生肖：' + d.zodiac;﻿
if ($('selectedMeaning')) $('selectedMeaning').textContent = m;﻿
}﻿
﻿
// ========== 生辰八字 ==========﻿
function initBirthForm() {﻿
const ys = document.getElementById('birthYear');﻿
const ms = document.getElementById('birthMonth');﻿
if (!ys || !ms) return;﻿
﻿
for (let y = 1960; y <= 2026; y++) {﻿
const o = document.createElement('option');﻿
o.value = y;﻿
o.textContent = y + '年';﻿
if (y === 1990) o.selected = true;﻿
ys.appendChild(o);﻿
}﻿
for (let m = 1; m <= 12; m++) {﻿
const o = document.createElement('option');﻿
o.value = m;﻿
o.textContent = m + '月';﻿
ms.appendChild(o);﻿
}﻿
updateDayOptions(31);﻿
ys.addEventListener('change', () => {﻿
const yr = parseInt(ys.value);﻿
const mo = parseInt(ms.value);﻿
updateDayOptions(new Date(yr, mo, 0).getDate());﻿
});﻿
ms.addEventListener('change', () => {﻿
const yr = parseInt(ys.value);﻿
const mo = parseInt(ms.value);﻿
updateDayOptions(new Date(yr, mo, 0).getDate());﻿
});﻿
}﻿
﻿
function updateDayOptions(days) {﻿
const ds = document.getElementById('birthDay');﻿
if (!ds) return;﻿
ds.innerHTML = '';﻿
for (let d = 1; d <= days; d++) {﻿
const o = document.createElement('option');﻿
o.value = d;﻿
o.textContent = d + '日';﻿
ds.appendChild(o);﻿
}﻿
}﻿
﻿
function setupEventListeners() {﻿
const $ = id => document.getElementById(id);﻿
if ($('btnOpenBirth')) $('btnOpenBirth').onclick = () => { $('birthModal').style.display = 'flex'; if ($('fortuneResult')) $('fortuneResult').style.display = 'none'; };﻿
if ($('birthModalClose')) $('birthModalClose').onclick = () => { $('birthModal').style.display = 'none'; };﻿
if ($('birthModal')) $('birthModal').onclick = e => { if (e.target === $('birthModal')) $('birthModal').style.display = 'none'; };﻿
if ($('btnCalculate')) $('btnCalculate').onclick = calculateFortune;﻿
if ($('btnRotateAuto')) $('btnRotateAuto').onclick = function() {﻿
autoRotateFlag = !autoRotateFlag;﻿
this.textContent = autoRotateFlag ? '🔄 旋转' : '⏸️ 暂停';﻿
};﻿
if ($('btnResetView')) $('btnResetView').onclick = () => {﻿
spherical.theta = 0;﻿
spherical.phi = Math.PI / 3;﻿
spherical.radius = 8;﻿
updateCameraPosition();﻿
};﻿
document.onkeydown = e => { if (e.key === 'Escape' && $('birthModal')) $('birthModal').style.display = 'none'; };﻿
}﻿
﻿
function calculateFortune() {﻿
const $ = id => parseInt(document.getElementById(id)?.value) || 0;﻿
const year = $('birthYear'), month = $('birthMonth'), day = $('birthDay'), hour = $('birthHour');﻿
﻿
const ygi = ((year - 4) % 10 + 10) % 10;﻿
const yzi = ((year - 4) % 12 + 12) % 12;﻿
const dgi = (year + month + day) % 10;﻿
const dzi = (year + month + day + hour) % 12;﻿
const star = starMansions[(day - 1) % 14] || starMansions[0];﻿
﻿
const p = { '鼠': '机智灵动', '牛': '勤勉踏实', '虎': '勇猛果敢', '兔': '温和谨慎', '龙': '自信豪迈', '蛇': '睿智深沉', '马': '奔放自由', '羊': '温顺善良', '猴': '聪慧灵活', '鸡': '勤奋守时', '狗': '忠诚正直', '猪': '豁达乐观' };﻿
const suit = star.fortune === '吉' ? '出行、会友、祈福、交易' : (star.fortune === '凶' ? '静养、读书、祭祀' : '日常事务、规划筹备');﻿
const avoid = star.fortune === '吉' ? '动土、争讼' : (star.fortune === '凶' ? '远行、婚嫁、开业' : '重大决策、冒险行为');﻿
﻿
const rd = document.getElementById('fortuneResult');﻿
const rc = document.getElementById('fortuneResultContent');﻿
if (!rd || !rc) return;﻿
﻿
rc.innerHTML = `﻿
﻿
${heavenlyStems[ygi]}${earthlyBranches[yzi]} · ${heavenlyStems[dgi]}${earthlyBranches[dzi]}﻿
﻿
﻿
﻿
﻿
命主生于${heavenlyStems[ygi]}${earthlyBranches[yzi]}年，生肖"${zodiacAnimals[yzi]}"，主${p[zodiacAnimals[yzi]] || '平和稳重'}。﻿
﻿
﻿
日柱${heavenlyStems[dgi]}${earthlyBranches[dzi]}，今日五行"${fiveElements[(year+month+day)%5]}"行当令。﻿
﻿
﻿
今日${star.name}宿当值，${star.fortune==='吉'?'吉星高照':star.fortune==='凶'?'需谨慎行事':'平稳过渡'}，${star.meaning}。﻿
﻿
﻿
综合推演：今日宜${suit}，忌${avoid}。﻿
﻿
﻿
`;﻿
﻿
rd.style.display = 'block';﻿
rd.scrollIntoView({ behavior: 'smooth' });﻿
}﻿
