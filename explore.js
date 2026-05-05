// ========== 水书象形文字完整数据库 ==========﻿
const suiCharDatabase = [﻿
{﻿
id: 'sun',﻿
symbol: '☀️',﻿
name: '日',﻿
meaning: '太阳·吉',﻿
category: '白书（泐敢）',﻿
wuxing: '火',﻿
fortune: '吉',﻿
description: '象征光明与生机，水书中常与吉兆相关联。春季见此字，宜出行、祈福。',﻿
knowledge: '水书中的"日"字与甲骨文"日"字高度相似，均为圆形中有一点，说明水族文字保留了古老的象形特征。',﻿
features: { circularity: 0.7, hasCenter: true, complexity: 'low' }﻿
},﻿
{﻿
id: 'moon',﻿
symbol: '🌙',﻿
name: '月',﻿
meaning: '月亮·平',﻿
category: '白书（泐敢）',﻿
wuxing: '水',﻿
fortune: '平',﻿
description: '象征阴柔与变化，主温和之象。宜静不宜动，适合读书、思考。',﻿
knowledge: '水族历法以月相变化为基础，月字在水书中使用频率极高，常用于记载节庆日期。',﻿
features: { circularity: 0.4, hasCurve: true, complexity: 'low' }﻿
},﻿
{﻿
id: 'mountain',﻿
symbol: '⛰️',﻿
name: '山',﻿
meaning: '山岳·稳',﻿
category: '白书（泐敢）',﻿
wuxing: '土',﻿
fortune: '平',﻿
description: '象征稳固与屏障。水族聚居区多山，山字常用于记载地理方位。',﻿
knowledge: '水族主要聚居在黔南山地，山不仅是自然屏障，也是水书占卜中的重要参照物。',﻿
features: { triangularity: 0.6, hasPeaks: true, complexity: 'low' }﻿
},﻿
{﻿
id: 'water',﻿
symbol: '💧',﻿
name: '水',﻿
meaning: '流水·变',﻿
category: '白书（泐敢）',﻿
wuxing: '水',﻿
fortune: '变',﻿
description: '象征流动与变化。水族人"饭稻羹鱼"，水是生命之源。宜祭祀水神。',﻿
knowledge: '水族自称"睢"（suī），意为"水"。水书中有大量与水相关的文字，反映了水族的水文化。',﻿
features: { waviness: 0.5, hasHorizontalLines: true, complexity: 'low' }﻿
},﻿
{﻿
id: 'tree',﻿
symbol: '🌿',﻿
name: '木',﻿
meaning: '草木·吉',﻿
category: '白书（泐敢）',﻿
wuxing: '木',﻿
fortune: '吉',﻿
description: '象征生长与繁茂。春季木旺，宜播种、出行、婚嫁。',﻿
knowledge: '水族地区盛产杉木，干栏式建筑以木为主材。木字与甲骨文"木"字结构相近。',﻿
features: { crossShape: true, hasVerticalLine: true, complexity: 'low' }﻿
},﻿
{﻿
id: 'fire',﻿
symbol: '🔥',﻿
name: '火',﻿
meaning: '火焰·烈',﻿
category: '黑书（泐弄）',﻿
wuxing: '火',﻿
fortune: '凶',﻿
description: '象征炽热与危险。火旺之日需谨慎，忌动土、远行。但祭祀火神时可获庇佑。',﻿
knowledge: '水书中部分文字被归为"黑书"（泐弄），用于驱邪避灾。火字在黑书中常见。',﻿
features: { pointedTop: true, multipleLines: true, complexity: 'medium' }﻿
},﻿
{﻿
id: 'field',﻿
symbol: '🌾',﻿
name: '田',﻿
meaning: '田地·吉',﻿
category: '白书（泐敢）',﻿
wuxing: '土',﻿
fortune: '吉',﻿
description: '象征丰收与富足。水族以稻作为主，田字与农事活动紧密相关。',﻿
knowledge: '水族有"饭稻羹鱼"的传统，田字在水书契约文中常见，用于记录土地归属。',﻿
features: { gridShape: true, rectangularity: 0.6, complexity: 'medium' }﻿
},﻿
{﻿
id: 'rain',﻿
symbol: '🌧️',﻿
name: '雨',﻿
meaning: '降雨·润',﻿
category: '白书（泐敢）',﻿
wuxing: '水',﻿
fortune: '吉',﻿
description: '象征滋润与恩泽。春季见雨字，预示丰收。宜祭祀、祈福。',﻿
knowledge: '水族地区多雨，雨字的象形特征（自上而下的点线）在多个古老文字中都有类似表现。',﻿
features: { verticalLines: true, hasDots: true, complexity: 'medium' }﻿
}﻿
];﻿
﻿
// ========== 全局变量 ==========﻿
let canvas, ctx;﻿
let isDrawing = false;﻿
let hasDrawn = false;﻿
let brushSize = 5;﻿
let brushColor = '#ffffff';﻿
let strokes = [];﻿
let currentStroke = [];﻿
let historyStack = [];﻿
let recognitionHistory = [];﻿
﻿
// ========== 初始化 ==========﻿
document.addEventListener('DOMContentLoaded', () => {﻿
createStars();﻿
initCanvas();﻿
initTools();﻿
renderCharLibrary();﻿
});﻿
﻿
// ========== 创建星空背景 ==========﻿
function createStars() {﻿
const bg = document.getElementById('starsBg');﻿
if (!bg) return;﻿
for (let i = 0; i < 120; i++) {﻿
const star = document.createElement('div');﻿
star.className = 'star-dot';﻿
star.style.cssText = 'width:' + (Math.random() * 3 + 1) + 'px;height:' + (Math.random() * 3 + 1) + 'px;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;--dur:' + (Math.random() * 4 + 2) + 's;--delay:' + (Math.random() * 5) + 's;';﻿
bg.appendChild(star);﻿
}﻿
}﻿
﻿
// ========== Canvas 初始化 ==========﻿
function initCanvas() {﻿
canvas = document.getElementById('drawCanvas');﻿
if (!canvas) return;﻿
ctx = canvas.getContext('2d');﻿
﻿
resizeCanvas();﻿
window.addEventListener('resize', resizeCanvas);﻿
﻿
canvas.addEventListener('mousedown', startDrawing);﻿
canvas.addEventListener('mousemove', draw);﻿
canvas.addEventListener('mouseup', stopDrawing);﻿
canvas.addEventListener('mouseleave', stopDrawing);﻿
﻿
canvas.addEventListener('touchstart', handleTouchStart);﻿
canvas.addEventListener('touchmove', handleTouchMove);﻿
canvas.addEventListener('touchend', stopDrawing);﻿
}﻿
﻿
function resizeCanvas() {﻿
if (!canvas) return;﻿
const parent = canvas.parentElement;﻿
if (!parent) return;﻿
const rect = parent.getBoundingClientRect();﻿
canvas.width = rect.width * 2;﻿
canvas.height = rect.height * 2;﻿
if (ctx) {﻿
ctx.setTransform(1, 0, 0, 1, 0, 0);﻿
ctx.scale(2, 2);﻿
}﻿
redrawAll();﻿
}﻿
﻿
// ========== 绘图逻辑 ==========﻿
function startDrawing(e) {﻿
isDrawing = true;﻿
hasDrawn = true;﻿
currentStroke = [];﻿
﻿
const pos = getCanvasPos(e);﻿
currentStroke.push(pos);﻿
﻿
const placeholder = document.getElementById('canvasPlaceholder');﻿
if (placeholder) placeholder.classList.add('hidden');﻿
const container = document.querySelector('.canvas-container');﻿
if (container) container.classList.add('drawing');﻿
}﻿
﻿
function draw(e) {﻿
if (!isDrawing) return;﻿
﻿
const pos = getCanvasPos(e);﻿
currentStroke.push(pos);﻿
﻿
if (currentStroke.length < 2) return;﻿
const prevPos = currentStroke[currentStroke.length - 2];﻿
ctx.beginPath();﻿
ctx.moveTo(prevPos.x, prevPos.y);﻿
ctx.lineTo(pos.x, pos.y);﻿
ctx.strokeStyle = brushColor;﻿
ctx.lineWidth = brushSize;﻿
ctx.lineCap = 'round';﻿
ctx.lineJoin = 'round';﻿
ctx.stroke();﻿
}﻿
﻿
function stopDrawing() {﻿
if (!isDrawing) return;﻿
﻿
isDrawing = false;﻿
const container = document.querySelector('.canvas-container');﻿
if (container) container.classList.remove('drawing');﻿
﻿
if (currentStroke.length > 0) {﻿
strokes.push([...currentStroke]);﻿
historyStack.push('stroke');﻿
}﻿
﻿
currentStroke = [];﻿
updateComplexityLabel();﻿
}﻿
﻿
function getCanvasPos(e) {﻿
if (!canvas) return { x: 0, y: 0 };﻿
const rect = canvas.getBoundingClientRect();﻿
const scaleX = canvas.width / (2 * rect.width);﻿
const scaleY = canvas.height / (2 * rect.height);﻿
const clientX = e.touches ? e.touches[0].clientX : e.clientX;﻿
const clientY = e.touches ? e.touches[0].clientY : e.clientY;﻿
﻿
return {﻿
x: (clientX - rect.left) * scaleX,﻿
y: (clientY - rect.top) * scaleY﻿
};﻿
}﻿
﻿
function handleTouchStart(e) {﻿
e.preventDefault();﻿
startDrawing(e);﻿
}﻿
﻿
function handleTouchMove(e) {﻿
e.preventDefault();﻿
draw(e);﻿
}﻿
﻿
// ========== 重绘 ==========﻿
function redrawAll() {﻿
if (!ctx || !canvas) return;﻿
ctx.clearRect(0, 0, canvas.width / 2, canvas.height / 2);﻿
﻿
strokes.forEach(stroke => {﻿
if (stroke.length < 2) return;﻿
ctx.beginPath();﻿
ctx.moveTo(stroke[0].x, stroke[0].y);﻿
for (let i = 1; i < stroke.length; i++) {﻿
ctx.lineTo(stroke[i].x, stroke[i].y);﻿
}﻿
ctx.strokeStyle = brushColor;﻿
ctx.lineWidth = brushSize;﻿
ctx.lineCap = 'round';﻿
ctx.lineJoin = 'round';﻿
ctx.stroke();﻿
});﻿
}﻿
﻿
// ========== 工具栏初始化 ==========﻿
function initTools() {﻿
const btnClear = document.getElementById('btnClear');﻿
const btnUndo = document.getElementById('btnUndo');﻿
const btnRecognize = document.getElementById('btnRecognize');﻿
const brushSizeInput = document.getElementById('brushSize');﻿
const brushSizeLabel = document.getElementById('brushSizeLabel');﻿
const brushColorInput = document.getElementById('brushColor');﻿
﻿
if (btnClear) btnClear.addEventListener('click', clearCanvas);﻿
if (btnUndo) btnUndo.addEventListener('click', undoStroke);﻿
if (btnRecognize) btnRecognize.addEventListener('click', recognizeDrawing);﻿
﻿
if (brushSizeInput) {﻿
brushSizeInput.addEventListener('input', () => {﻿
brushSize = parseInt(brushSizeInput.value);﻿
if (brushSizeLabel) brushSizeLabel.textContent = brushSize + 'px';﻿
});﻿
}﻿
﻿
if (brushColorInput) {﻿
brushColorInput.addEventListener('input', (e) => {﻿
brushColor = e.target.value;﻿
});﻿
}﻿
﻿
document.addEventListener('keydown', (e) => {﻿
if (e.ctrlKey && e.key === 'z') {﻿
e.preventDefault();﻿
undoStroke();﻿
}﻿
if (e.key === 'Delete') {﻿
clearCanvas();﻿
}﻿
});﻿
}﻿
﻿
function clearCanvas() {﻿
strokes = [];﻿
historyStack = [];﻿
currentStroke = [];﻿
hasDrawn = false;﻿
if (ctx && canvas) {﻿
ctx.clearRect(0, 0, canvas.width / 2, canvas.height / 2);﻿
}﻿
const placeholder = document.getElementById('canvasPlaceholder');﻿
if (placeholder) placeholder.classList.remove('hidden');﻿
const complexityLabel = document.getElementById('complexityLabel');﻿
if (complexityLabel) complexityLabel.textContent = '简单';﻿
hideRecognitionResult();﻿
}﻿
﻿
function undoStroke() {﻿
if (strokes.length === 0) return;﻿
strokes.pop();﻿
historyStack.pop();﻿
redrawAll();﻿
updateComplexityLabel();﻿
﻿
if (strokes.length === 0) {﻿
hasDrawn = false;﻿
const placeholder = document.getElementById('canvasPlaceholder');﻿
if (placeholder) placeholder.classList.remove('hidden');﻿
}﻿
}﻿
﻿
function updateComplexityLabel() {﻿
const totalPoints = strokes.reduce((sum, s) => sum + s.length, 0);﻿
const label = document.getElementById('complexityLabel');﻿
if (!label) return;﻿
if (totalPoints < 20) label.textContent = '简单';﻿
else if (totalPoints < 100) label.textContent = '中等';﻿
else label.textContent = '复杂';﻿
}﻿
﻿
// ========== 图形特征提取 ==========﻿
function extractFeatures() {﻿
const allPoints = strokes.flat();﻿
if (allPoints.length === 0) return null;﻿
﻿
const bb = getBoundingBox(allPoints);﻿
const center = { x: (bb.minX + bb.maxX) / 2, y: (bb.minY + bb.maxY) / 2 };﻿
const width = bb.maxX - bb.minX;﻿
const height = bb.maxY - bb.minY;﻿
﻿
if (width === 0 || height === 0) return null;﻿
﻿
const features = {﻿
totalPoints: allPoints.length,﻿
strokeCount: strokes.length,﻿
boundingBox: bb,﻿
circularity: 0,﻿
rectangularity: 0,﻿
triangularity: 0,﻿
waviness: 0,﻿
horizontalBias: width / Math.max(1, height),﻿
verticalBias: height / Math.max(1, width),﻿
hasCenter: false,﻿
crossDetected: false﻿
};﻿
﻿
let distances = allPoints.map(p =>﻿
Math.sqrt((p.x - center.x) ** 2 + (p.y - center.y) ** 2)﻿
);﻿
let avgDist = distances.reduce((a, b) => a + b, 0) / distances.length;﻿
let distVariance = distances.reduce((sum, d) => sum + (d - avgDist) ** 2, 0) / distances.length;﻿
features.circularity = Math.max(0, 1 - distVariance / (avgDist * avgDist + 1));﻿
﻿
features.rectangularity = allPoints.length / (width * height + 1);﻿
﻿
let directionChanges = 0;﻿
for (let i = 2; i < allPoints.length; i++) {﻿
const dy1 = allPoints[i-1].y - allPoints[i-2].y;﻿
const dy2 = allPoints[i].y - allPoints[i-1].y;﻿
if (dy1 * dy2 < 0) directionChanges++;﻿
}﻿
features.waviness = directionChanges / Math.max(1, allPoints.length);﻿
﻿
features.hasCenter = allPoints.some(p =>﻿
Math.abs(p.x - center.x) < width * 0.2 &&﻿
Math.abs(p.y - center.y) < height * 0.2﻿
);﻿
﻿
const horizontalPoints = allPoints.filter(p => Math.abs(p.y - center.y) < height * 0.25).length;﻿
const verticalPoints = allPoints.filter(p => Math.abs(p.x - center.x) < width * 0.25).length;﻿
features.crossDetected = (horizontalPoints > allPoints.length * 0.2) && (verticalPoints > allPoints.length * 0.2);﻿
﻿
return features;﻿
}﻿
﻿
function getBoundingBox(points) {﻿
if (points.length === 0) return { minX: 0, maxX: 0, minY: 0, maxY: 0 };﻿
return {﻿
minX: Math.min(...points.map(p => p.x)),﻿
maxX: Math.max(...points.map(p => p.x)),﻿
minY: Math.min(...points.map(p => p.y)),﻿
maxY: Math.max(...points.map(p => p.y))﻿
};﻿
}﻿
﻿
// ========== 图形识别 ==========﻿
function recognizeDrawing() {﻿
if (!hasDrawn || strokes.length === 0) {﻿
const btn = document.getElementById('btnRecognize');﻿
if (btn) shakeElement(btn);﻿
return;﻿
}﻿
﻿
const features = extractFeatures();﻿
if (!features) return;﻿
﻿
let bestMatch = null;﻿
let bestScore = 0;﻿
﻿
suiCharDatabase.forEach(char => {﻿
const score = calculateMatchScore(features, char);﻿
if (score > bestScore) {﻿
bestScore = score;﻿
bestMatch = char;﻿
}﻿
});﻿
﻿
if (bestScore < 0.3 || !bestMatch) {﻿
bestMatch = {﻿
id: 'unknown', symbol: '❓', name: '未识别', meaning: '未知图形',﻿
category: '-', wuxing: '-', fortune: '-',﻿
description: '无法匹配到对应的水书文字。请尝试绘制更清晰的图形。',﻿
knowledge: '水书文字约有1600个，目前识别出的约有800个。仍有大量文字待解读。'﻿
};﻿
bestScore = 0.2;﻿
}﻿
﻿
showRecognitionResult(bestMatch, bestScore);﻿
addToHistory(bestMatch, bestScore);﻿
}﻿
﻿
function calculateMatchScore(features, char) {﻿
let score = 0;﻿
const weights = {﻿
sun: { circularity: 0.5, hasCenter: 0.5 },﻿
moon: { circularity: 0.3, waviness: 0.7 },﻿
mountain: { triangularity: 0.6, verticalBias: 0.4 },﻿
water: { waviness: 0.7, horizontalBias: 0.3 },﻿
tree: { crossDetected: 0.5, verticalBias: 0.5 },﻿
fire: { triangularity: 0.4, waviness: 0.6 },﻿
field: { rectangularity: 0.6, crossDetected: 0.4 },﻿
rain: { verticalBias: 0.5, waviness: 0.5 }﻿
};﻿
﻿
const w = weights[char.id] || {};﻿
if (w.circularity) score += w.circularity * features.circularity;﻿
if (w.hasCenter && features.hasCenter) score += w.hasCenter;﻿
if (w.triangularity) score += w.triangularity * Math.min(1, features.triangularity / 3);﻿
if (w.waviness) score += w.waviness * features.waviness * 5;﻿
if (w.horizontalBias && features.horizontalBias > 1.5) score += w.horizontalBias;﻿
if (w.verticalBias && features.verticalBias > 1.5) score += w.verticalBias;﻿
if (w.crossDetected && features.crossDetected) score += w.crossDetected;﻿
if (w.rectangularity) score += w.rectangularity * features.rectangularity * 5;﻿
﻿
return score;﻿
}﻿
﻿
// ========== 显示识别结果 ==========﻿
function showRecognitionResult(char, score) {﻿
const resultEmpty = document.getElementById('resultEmpty');﻿
const resultContent = document.getElementById('resultContent');﻿
if (resultEmpty) resultEmpty.style.display = 'none';﻿
if (resultContent) resultContent.style.display = 'block';﻿
﻿
const charDisplay = document.querySelector('#matchedCharDisplay .char-symbol');﻿
if (charDisplay) charDisplay.textContent = char.symbol;﻿
﻿
const charName = document.getElementById('matchedCharName');﻿
if (charName) charName.textContent = char.name;﻿
﻿
const charCategory = document.getElementById('matchedCharCategory');﻿
if (charCategory) charCategory.textContent = char.category;﻿
﻿
const detailMeaning = document.getElementById('detailMeaning');﻿
if (detailMeaning) detailMeaning.textContent = char.meaning;﻿
﻿
const detailWuxing = document.getElementById('detailWuxing');﻿
if (detailWuxing) detailWuxing.textContent = char.wuxing;﻿
﻿
const fortuneEl = document.getElementById('detailFortune');﻿
if (fortuneEl) {﻿
fortuneEl.textContent = char.fortune;﻿
fortuneEl.className = 'detail-value';﻿
if (char.fortune === '吉') fortuneEl.classList.add('fortune-good');﻿
else if (char.fortune === '凶') fortuneEl.classList.add('fortune-bad');﻿
else fortuneEl.classList.add('fortune-neutral');﻿
}﻿
﻿
const confidencePercent = Math.round(score * 100);﻿
const detailConfidence = document.getElementById('detailConfidence');﻿
if (detailConfidence) detailConfidence.textContent = confidencePercent + '%';﻿
﻿
const detailDescription = document.getElementById('detailDescription');﻿
if (detailDescription) detailDescription.textContent = char.description;﻿
﻿
const detailKnowledge = document.getElementById('detailKnowledge');﻿
if (detailKnowledge) detailKnowledge.textContent = char.knowledge;﻿
﻿
const badge = document.getElementById('confidenceBadge');﻿
if (badge) {﻿
badge.style.display = 'inline-block';﻿
badge.textContent = '匹配度 ' + confidencePercent + '%';﻿
badge.className = 'confidence-badge';﻿
if (confidencePercent >= 70) badge.classList.add('high');﻿
else if (confidencePercent >= 40) badge.classList.add('medium');﻿
else badge.classList.add('low');﻿
}﻿
}﻿
﻿
function hideRecognitionResult() {﻿
const resultEmpty = document.getElementById('resultEmpty');﻿
const resultContent = document.getElementById('resultContent');﻿
const badge = document.getElementById('confidenceBadge');﻿
if (resultEmpty) resultEmpty.style.display = '';﻿
if (resultContent) resultContent.style.display = 'none';﻿
if (badge) badge.style.display = 'none';﻿
}﻿
﻿
// ========== 识别历史 ==========﻿
function addToHistory(char, score) {﻿
const historyList = document.getElementById('historyList');﻿
if (!historyList) return;﻿
﻿
const emptyEl = historyList.querySelector('.history-empty');﻿
if (emptyEl) emptyEl.remove();﻿
﻿
const item = document.createElement('div');﻿
item.className = 'history-item';﻿
item.innerHTML = '' + char.symbol + '' + char.name + '' + Math.round(score * 100) + '%';﻿
﻿
item.addEventListener('click', () => {﻿
showRecognitionResult(char, score);﻿
});﻿
﻿
historyList.insertBefore(item, historyList.firstChild);﻿
﻿
while (historyList.children.length > 10) {﻿
historyList.removeChild(historyList.lastChild);﻿
}﻿
}﻿
﻿
// ========== 震动动画 ==========﻿
function shakeElement(el) {﻿
el.style.animation = 'none';﻿
el.offsetHeight;﻿
el.style.animation = 'shake 0.5s ease-out';﻿
}﻿
﻿
// 添加动画样式﻿
const shakeStyle = document.createElement('style');﻿
shakeStyle.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}@keyframes pulseResult{0%{transform:scale(1)}50%{transform:scale(1.02)}100%{transform:scale(1)}}';﻿
document.head.appendChild(shakeStyle);﻿
﻿
// ========== 渲染水书字库 ==========﻿
function renderCharLibrary() {﻿
const library = document.getElementById('charLibrary');﻿
if (!library) return;﻿
﻿
suiCharDatabase.forEach(char => {﻿
const card = document.createElement('div');﻿
card.className = 'char-card';﻿
card.innerHTML = '' + char.symbol + '' + char.name + '' + char.meaning + '';﻿
﻿
card.addEventListener('click', () => openCharModal(char));﻿
library.appendChild(card);﻿
});﻿
}﻿
﻿
// ========== 字库弹窗 ==========﻿
function openCharModal(char) {﻿
const modal = document.getElementById('charModal');﻿
if (!modal) return;﻿
﻿
const modalCharSymbol = document.getElementById('modalCharSymbol');﻿
if (modalCharSymbol) modalCharSymbol.textContent = char.symbol;﻿
﻿
const modalCharName = document.getElementById('modalCharName');﻿
if (modalCharName) modalCharName.textContent = char.name;﻿
﻿
const modalCharDetails = document.getElementById('modalCharDetails');﻿
if (modalCharDetails) {﻿
modalCharDetails.innerHTML = '﻿
含义：' + char.meaning + '﻿
' +﻿
﻿
'﻿
分类：' + char.category + '﻿
' +﻿
﻿
'﻿
五行：' + char.wuxing + '﻿
' +﻿
﻿
'﻿
吉凶：' + char.fortune + '﻿
' +﻿
﻿
'﻿
' + char.description + '﻿
' +﻿
﻿
'﻿
💡 ' + char.knowledge + '﻿
';﻿
﻿
}﻿
﻿
modal.style.display = 'flex';﻿
}﻿
﻿
// 弹窗关闭事件﻿
const modalClose = document.getElementById('modalClose');﻿
if (modalClose) {﻿
modalClose.addEventListener('click', () => {﻿
const modal = document.getElementById('charModal');﻿
if (modal) modal.style.display = 'none';﻿
});﻿
}﻿
﻿
const charModal = document.getElementById('charModal');﻿
if (charModal) {﻿
charModal.addEventListener('click', function(e) {﻿
if (e.target === this) this.style.display = 'none';﻿
});﻿
}﻿
﻿
document.addEventListener('keydown', (e) => {﻿
if (e.key === 'Escape') {﻿
const modal = document.getElementById('charModal');﻿
if (modal) modal.style.display = 'none';﻿
}﻿
});﻿
