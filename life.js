// ========== 星空背景 ==========
function createStars() {
    const bg = document.getElementById('starsBg');
    if (!bg) return;
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.style.cssText = [
            'position:absolute',
            'width:' + (Math.random()*3+1) + 'px',
            'height:' + (Math.random()*3+1) + 'px',
            'left:' + (Math.random()*100) + '%',
            'top:' + (Math.random()*100) + '%',
            'background:white',
            'border-radius:50%',
            'opacity:' + (Math.random()*0.5+0.3),
            'animation: twinkle ' + (Math.random()*4+2) + 's ease-in-out infinite',
            'animation-delay:' + (Math.random()*5) + 's'
        ].join(';');
        bg.appendChild(star);
    }
}

// 添加闪烁动画
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = '@keyframes twinkle{0%,100%{opacity:0.2}50%{opacity:0.8}}';
document.head.appendChild(twinkleStyle);

createStars();

// ========== 板块切换 ==========
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tabContents.forEach(c => c.classList.remove('active'));
        document.getElementById('tab-' + target).classList.add('active');
    });
});

// ========== 马尾绣工坊 ==========
// 步骤切换
const stepDots = document.querySelectorAll('.step-dot');
const stepCards = document.querySelectorAll('.step-card');
let currentStep = 0;

stepDots.forEach(dot => {
    dot.addEventListener('click', () => {
        currentStep = parseInt(dot.dataset.step);
        updateStepDisplay();
    });
});

stepCards.forEach(card => {
    card.addEventListener('click', () => {
        const id = card.id.replace('stepCard', '');
        currentStep = parseInt(id);
        updateStepDisplay();
    });
});

function updateStepDisplay() {
    stepDots.forEach(d => d.classList.remove('active'));
    stepCards.forEach(c => c.classList.remove('active'));
    document.querySelector('.step-dot[data-step="' + currentStep + '"]').classList.add('active');
    document.getElementById('stepCard' + currentStep).classList.add('active');
}

// 绣品旋转
const embroideryFrame = document.getElementById('embroideryFrame');
const embroideryPiece = document.getElementById('embroideryPiece');
let isRotating = false;
let startX, startY, currentRotation = 0;

if (embroideryFrame && embroideryPiece) {
    embroideryFrame.addEventListener('mousedown', (e) => {
        isRotating = true;
        startX = e.clientX;
        startY = e.clientY;
        embroideryFrame.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isRotating) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        currentRotation += (dx + dy) * 0.5;
        embroideryPiece.style.transform = 'rotate(' + currentRotation + 'deg)';
        startX = e.clientX;
        startY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
        isRotating = false;
        if (embroideryFrame) embroideryFrame.style.cursor = 'grab';
    });

    // 触摸支持
    embroideryFrame.addEventListener('touchstart', (e) => {
        isRotating = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });

    embroideryFrame.addEventListener('touchmove', (e) => {
        if (!isRotating) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        currentRotation += (dx + dy) * 0.5;
        embroideryPiece.style.transform = 'rotate(' + currentRotation + 'deg)';
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });

    embroideryFrame.addEventListener('touchend', () => { isRotating = false; });
}

// ========== 穿针引线小游戏 ==========
let gameCanvas, gameCtx;
let threadCount = 0;
let bestScore = 0;
let gameActive = false;
let lastAngle = null;
let centerX, centerY, gameRadius;
let points = [];

function initGame() {
    gameCanvas = document.getElementById('gameCanvas');
    if (!gameCanvas) return;
    gameCtx = gameCanvas.getContext('2d');
    resizeGameCanvas();
    drawGameBoard();
    
    document.getElementById('btnStartGame').addEventListener('click', startGame);
    document.getElementById('btnResetGame').addEventListener('click', resetGame);
    
    gameCanvas.addEventListener('mousedown', onGameStart);
    gameCanvas.addEventListener('mousemove', onGameMove);
    gameCanvas.addEventListener('mouseup', onGameEnd);
    gameCanvas.addEventListener('mouseleave', onGameEnd);
    
    gameCanvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        onGameStart(e.touches[0]);
    });
    gameCanvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        onGameMove(e.touches[0]);
    });
    gameCanvas.addEventListener('touchend', onGameEnd);
}

function resizeGameCanvas() {
    if (!gameCanvas) return;
    const rect = gameCanvas.parentElement.getBoundingClientRect();
    gameCanvas.width = rect.width;
    gameCanvas.height = rect.width;
    centerX = gameCanvas.width / 2;
    centerY = gameCanvas.height / 2;
    gameRadius = Math.min(centerX, centerY) * 0.7;
}

function drawGameBoard() {
    if (!gameCtx) return;
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
    
    // 外圆
    gameCtx.beginPath();
    gameCtx.arc(centerX, centerY, gameRadius, 0, Math.PI * 2);
    gameCtx.strokeStyle = 'rgba(212, 168, 83, 0.6)';
    gameCtx.lineWidth = 3;
    gameCtx.stroke();
    
    // 内圆
    gameCtx.beginPath();
    gameCtx.arc(centerX, centerY, gameRadius * 0.3, 0, Math.PI * 2);
    gameCtx.strokeStyle = 'rgba(212, 168, 83, 0.3)';
    gameCtx.lineWidth = 1;
    gameCtx.stroke();
    
    // 十字线
    gameCtx.beginPath();
    gameCtx.moveTo(centerX - gameRadius, centerY);
    gameCtx.lineTo(centerX + gameRadius, centerY);
    gameCtx.moveTo(centerX, centerY - gameRadius);
    gameCtx.lineTo(centerX, centerY + gameRadius);
    gameCtx.strokeStyle = 'rgba(212, 168, 83, 0.15)';
    gameCtx.lineWidth = 1;
    gameCtx.stroke();
    
    // 中心点
    gameCtx.beginPath();
    gameCtx.arc(centerX, centerY, 5, 0, Math.PI * 2);
    gameCtx.fillStyle = '#c43a31';
    gameCtx.fill();
    
    // 已绕线轨迹
    if (points.length > 1) {
        gameCtx.beginPath();
        gameCtx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            gameCtx.lineTo(points[i].x, points[i].y);
        }
        gameCtx.strokeStyle = 'rgba(232, 93, 80, 0.5)';
        gameCtx.lineWidth = 3;
        gameCtx.stroke();
    }
    
    // 进度弧
    if (threadCount > 0) {
        const progress = threadCount / 10;
        gameCtx.beginPath();
        gameCtx.arc(centerX, centerY, gameRadius + 10, -Math.PI/2, -Math.PI/2 + progress * Math.PI * 2);
        gameCtx.strokeStyle = '#4caf84';
        gameCtx.lineWidth = 4;
        gameCtx.stroke();
    }
}

function startGame() {
    threadCount = 0;
    points = [];
    lastAngle = null;
    gameActive = true;
    updateThreadDisplay();
    drawGameBoard();
    document.getElementById('gameAchievement').style.display = 'none';
}

function resetGame() {
    threadCount = 0;
    points = [];
    lastAngle = null;
    gameActive = false;
    updateThreadDisplay();
    drawGameBoard();
    document.getElementById('gameAchievement').style.display = 'none';
}

function onGameStart(e) {
    if (!gameActive) return;
    points = [{ x: e.clientX - gameCanvas.getBoundingClientRect().left, y: e.clientY - gameCanvas.getBoundingClientRect().top }];
}

function onGameMove(e) {
    if (!gameActive || points.length === 0) return;
    const x = e.clientX - gameCanvas.getBoundingClientRect().left;
    const y = e.clientY - gameCanvas.getBoundingClientRect().top;
    
    const dx = x - centerX;
    const dy = y - centerY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    // 检查是否在环形区域内
    if (dist > gameRadius * 0.3 && dist < gameRadius * 1.1) {
        const angle = Math.atan2(dy, dx);
        
        if (lastAngle !== null) {
            let diff = angle - lastAngle;
            // 归一化角度差
            if (diff > Math.PI) diff -= Math.PI * 2;
            if (diff < -Math.PI) diff += Math.PI * 2;
            
            // 顺时针为正
            if (diff > 0.15) {
                threadCount += diff / (Math.PI * 2);
                updateThreadDisplay();
                
                if (threadCount >= 1 && threadCount - (diff/(Math.PI*2)) < 1) {
                    onCompleteRound();
                }
            }
        }
        lastAngle = angle;
        points.push({ x, y });
    }
    
    drawGameBoard();
}

function onGameEnd() {
    points = [];
    lastAngle = null;
}

function onCompleteRound() {
    const achievement = document.getElementById('gameAchievement');
    if (achievement) {
        achievement.style.display = 'block';
        setTimeout(() => { achievement.style.display = 'none'; }, 3000);
    }
}

function updateThreadDisplay() {
    const count = Math.floor(threadCount);
    document.getElementById('threadCount').textContent = count;
    if (count > bestScore) {
        bestScore = count;
        document.getElementById('bestScore').textContent = bestScore;
    }
}

initGame();
window.addEventListener('resize', () => { resizeGameCanvas(); drawGameBoard(); });

// ========== 酸辣厨房 ==========
// 食谱数据
const recipes = {
    fish: {
        title: '🐟 鱼包韭菜',
        ingredients: '鲜活鲤鱼、韭菜、广菜、辣椒、花椒、生姜、大蒜、糯米酒',
        steps: '1. 将鱼去鳞洗净，从背部剖开取出内脏\n2. 韭菜、广菜切碎，拌入佐料\n3. 将馅料填入鱼腹，用稻草捆扎\n4. 放入酸汤中炖煮2小时至骨酥肉烂',
        story: '鱼包韭菜是水族最隆重的祭祀菜肴，端节、敬祖先时必备。"鱼"与"余"谐音，韭菜象征长久，寓意年年有余、长长久久。'
    },
    sour: {
        title: '🍜 酸汤鱼',
        ingredients: '稻田鲤鱼、番茄酸、辣椒、木姜子、薄荷、香葱、生姜',
        steps: '1. 用番茄和辣椒发酵制成红酸汤\n2. 酸汤煮沸后放入处理好的鲜鱼\n3. 加入木姜子、薄荷等香料\n4. 小火慢煮至鱼肉入味',
        story: '水族"三天不吃酸，走路打蹿蹿"。酸汤是水族厨房的灵魂，每家都有祖传的酸汤老坛，代代相传。'
    },
    rice: {
        title: '🍚 五色糯米饭',
        ingredients: '糯米、红蓝草（红色）、黄姜（黄色）、紫蕃藤（紫色）、枫叶（黑色）',
        steps: '1. 分别用四种植物汁液浸泡糯米\n2. 白色糯米保持原色\n3. 将五色糯米分层放入蒸笼\n4. 大火蒸1小时至熟透',
        story: '五色糯米饭是水族节庆必备，五种颜色象征五谷丰登。水族人相信，吃了五色饭，来年有好运。'
    },
    wine: {
        title: '🍶 九阡酒',
        ingredients: '优质糯米、九阡镇特有的酒曲、山泉水',
        steps: '1. 糯米蒸熟后摊凉\n2. 拌入九阡酒曲\n3. 装入陶坛密封发酵\n4. 窖藏三个月以上',
        story: '九阡酒因产地九阡镇得名，已有千年历史。水族敬酒时齐声喊"秀"，意为干杯，象征团结与祝福。'
    }
};

document.querySelectorAll('.dish-card').forEach(card => {
    card.addEventListener('click', () => {
        const dish = card.dataset.dish;
        if (dish === 'wine') {
            showToast();
            return;
        }
        const recipe = recipes[dish];
        if (!recipe) return;
        
        document.querySelector('.recipe-placeholder').style.display = 'none';
        const content = document.getElementById('recipeContent');
        content.style.display = 'block';
        document.getElementById('recipeTitle').textContent = recipe.title;
        document.getElementById('recipeIngredients').textContent = recipe.ingredients;
        document.getElementById('recipeSteps').textContent = recipe.steps.replace(/\n/g, '\n');
        document.getElementById('recipeStory').textContent = recipe.story;
    });
});

// 敬酒互动
document.getElementById('btnShout').addEventListener('click', showToast);
document.getElementById('wineCard').addEventListener('click', showToast);

function showToast() {
    const overlay = document.getElementById('toastOverlay');
    overlay.classList.add('visible');
    
    // 重置动画
    const emoji = overlay.querySelector('.toast-emoji');
    emoji.style.animation = 'none';
    emoji.offsetHeight;
    emoji.style.animation = 'toastBounce 0.6s ease-out';
    
    // 音效模拟 - 缩放效果
    const word = overlay.querySelector('.toast-word');
    word.style.animation = 'none';
    word.offsetHeight;
    word.style.transform = 'scale(0.5)';
    setTimeout(() => { word.style.transform = 'scale(1.2)'; }, 100);
    setTimeout(() => { word.style.transform = 'scale(1)'; }, 300);
}

document.getElementById('toastClose').addEventListener('click', () => {
    document.getElementById('toastOverlay').classList.remove('visible');
});

// 辣度滑块
document.getElementById('spiceLevel').addEventListener('input', function() {
    const level = parseInt(this.value);
    const levels = ['微辣', '中辣', '特辣', '变态辣', '水族辣'];
    const foods = ['可以尝试水族酸汤！', '可以尝试水族酸汤鱼！', '水族烤鱼适合你！', '你与酸辣厨房很配！', '欢迎来水族寨子吃饭！'];
    document.getElementById('spiceResult').innerHTML = 
        '你能适应 <strong>' + levels[level-1] + '</strong> 水平 — ' + foods[level-1];
});

// ========== 干栏建筑 ==========
// 分层探索
const layerButtons = document.querySelectorAll('.layer-btn');
const houseParts = {
    roof: document.getElementById('houseRoof'),
    upper: document.getElementById('houseUpper'),
    beam: document.getElementById('houseBeams'),
    lower: document.getElementById('houseLower')
};

const layerInfoMap = {
    roof: '🏠 <strong>屋顶</strong>：覆盖青瓦或杉树皮，坡度较大以适应多雨气候。屋脊两端微微翘起，有"龙抬头"的寓意。',
    upper: '🛏️ <strong>人居层</strong>：设有堂屋、卧室、火塘。堂屋正中供奉祖先牌位，火塘是家庭活动的中心。',
    beam: '🪵 <strong>梁柱结构</strong>：杉木榫卯结构，不用铁钉。水族人认为木材有灵性，选材和上梁都有严格仪式。',
    lower: '🐂 <strong>畜养层</strong>：下层饲养牛、猪、鸡等家畜。这种布局既节省空间，又利用畜体温为上层保暖。'
};

layerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        layerButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const layer = btn.dataset.layer;
        // 重置所有高亮
        Object.values(houseParts).forEach(part => {
            if (part) part.classList.remove('highlight');
        });
        // 高亮选中的层
        if (houseParts[layer]) {
            houseParts[layer].classList.add('highlight');
        }
        // 更新说明
        document.getElementById('layerInfo').innerHTML = layerInfoMap[layer];
    });
});

// 标注点点击
document.querySelectorAll('.annotation').forEach(ann => {
    ann.addEventListener('click', () => {
        const info = ann.dataset.info;
        const btn = document.querySelector('.layer-btn[data-layer="' + info + '"]');
        if (btn) btn.click();
    });
});

// 上梁仪式动画
document.getElementById('btnRitual').addEventListener('click', function() {
    const cloth = document.getElementById('ritualCloth');
    const text = document.getElementById('ritualText');
    const btn = this;
    
    btn.disabled = true;
    btn.textContent = '🎬 仪式进行中...';
    text.innerHTML = '<p>⏳ 水书先生正在择吉时...</p>';
    
    // 模拟仪式过程
    setTimeout(() => {
        cloth.classList.add('active');
        text.innerHTML = '<p>🔴🔵 染布已挂上房梁，祈求宅基平安</p>';
    }, 1500);
    
    setTimeout(() => {
        text.innerHTML = '<p>🐟🍚🍶 以鱼肉、米酒祭祀祖先</p>';
    }, 3000);
    
    setTimeout(() => {
        text.innerHTML = '<p>👨‍👩‍👧‍👦 全村人齐心协力，将大梁抬上屋顶</p>';
    }, 4500);
    
    setTimeout(() => {
        cloth.classList.remove('active');
        text.innerHTML = '<p>🎉 <strong>上梁大吉！</strong>新宅落成，宴请全村！</p>';
        btn.disabled = false;
        btn.textContent = '🎬 观看仪式';
    }, 6000);
});

// ========== 响应式重绘 ==========
window.addEventListener('resize', () => {
    if (document.getElementById('tab-embroidery').classList.contains('active')) {
        resizeGameCanvas();
        drawGameBoard();
    }
});