// ========== 水书数据 ==========

// 水书象形文字库（简化的示例数据）
const suiCharacters = [
    {
        symbol: '☀️',
        suichar: '日',
        meaning: '太阳·吉',
        category: '白书（泐敢）',
        wuxing: '火',
        description: '象征光明与生机，水书中常与吉兆相关联'
    },
    {
        symbol: '🌙',
        suichar: '月',
        meaning: '月亮·平',
        category: '白书（泐敢）',
        wuxing: '水',
        description: '象征阴柔与变化，主温和之象'
    },
    {
        symbol: '⭐',
        suichar: '星',
        meaning: '星辰·吉',
        category: '白书（泐敢）',
        wuxing: '金',
        description: '代表二十八宿，指引方向与时机'
    },
    {
        symbol: '🌿',
        suichar: '木',
        meaning: '草木·吉',
        category: '白书（泐敢）',
        wuxing: '木',
        description: '象征生长与繁茂，宜播种、出行'
    },
    {
        symbol: '💧',
        suichar: '水',
        meaning: '流水·变',
        category: '白书（泐敢）',
        wuxing: '水',
        description: '象征流动与变化，宜祭祀、不宜动土'
    }
];

// 二十八宿简表
const starMansions = {
    jiao: { name: '角宿', position: '东方青龙第一宿', meaning: '新生与希望', element: '木', shuicharNote: '水书称"蛟"' },
    kang: { name: '亢宿', position: '东方青龙第二宿', meaning: '刚强与坚定', element: '金', shuicharNote: '水书称"龙"' },
    di: { name: '氐宿', position: '东方青龙第三宿', meaning: '根基与稳定', element: '土', shuicharNote: '水书称"貉"' },
    fang: { name: '房宿', position: '东方青龙第四宿', meaning: '光明与温暖', element: '日', shuicharNote: '水书称"兔"' }
};

// 水族谚语库
const proverbs = [
    {
        text: '"阳气升腾，利远行。聚众饮酒，齐声喊秀。"',
        source: '——《泐睢》·春季篇',
        context: '春季万物复苏，水族认为此时宜出行与社交'
    },
    {
        text: '"清明断雪，谷雨断霜"',
        source: '——水族农耕谚语',
        context: '反映水族对节气与农耕时机的精准把握'
    },
    {
        text: '"饭稻羹鱼，无酸不食"',
        source: '——水族饮食古训',
        context: '概括了水族以稻作为主、嗜酸的饮食文化'
    }
];

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    updateDateDisplay();
    renderSuiCharacters();
    initStarCanvas();
    setupInteractions();
});

// ========== 创建星空背景 ==========
function createStars() {
    const container = document.getElementById('starsContainer');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 4 + 3;
        const delay = Math.random() * 5;
        
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            --duration: ${duration}s;
            --delay: ${delay}s;
            opacity: ${Math.random() * 0.5 + 0.3};
        `;
        
        container.appendChild(star);
    }
}

// ========== 更新日期显示 ==========
function updateDateDisplay() {
    const now = new Date(2026, 4, 1); // 2026年5月1日
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long' 
    };
    
    // 模拟干支纪年
    const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    
    const yearIndex = (2026 - 4) % 10;
    const branchIndex = (2026 - 4) % 12;
    const ganzhiYear = `${heavenlyStems[yearIndex]}${earthlyBranches[branchIndex]}年`;
    
    document.querySelector('.lunar-year').textContent = ganzhiYear;
    document.getElementById('solarDate').textContent = '2026年5月1日';
    document.getElementById('weekday').textContent = '星期五';
    
    // 更新吉凶指示（基于日期逻辑）
    updateFortuneIndicator(now);
}

// ========== 吉凶判定逻辑 ==========
function updateFortuneIndicator(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    
    // 简化版吉凶判定：5月1日 -> 大吉
    let fortune = '大吉';
    let suitable = '宜：出行、会友、祈福';
    let avoid = '忌：动土、开仓';
    let color = 'green';
    
    // 基于简单规则的判定（仅供体验）
    if (day % 7 === 0) {
        fortune = '小凶';
        suitable = '宜：祭祀、静养';
        avoid = '忌：远行、婚嫁';
        color = 'cinnabar';
    } else if (day % 5 === 0) {
        fortune = '平';
        suitable = '宜：读书、会友';
        avoid = '忌：动土、争讼';
        color = 'gold';
    }
    
    const fortuneCircle = document.getElementById('fortuneCircle');
    const fortuneText = fortuneCircle.querySelector('.fortune-text');
    fortuneText.textContent = fortune;
    
    // 更新颜色
    if (fortune === '大吉') {
        fortuneCircle.style.background = 'linear-gradient(135deg, #2d8a4e, #1a5c32)';
    } else if (fortune === '小凶') {
        fortuneCircle.style.background = 'linear-gradient(135deg, #c43a31, #8b0000)';
    } else {
        fortuneCircle.style.background = 'linear-gradient(135deg, #d4a853, #8b6914)';
    }
    
    // 更新宜忌
    document.querySelector('.fortune-element').textContent = `🟢 ${suitable}`;
    document.querySelector('.fortune-element.avoid').textContent = `🔴 ${avoid}`;
}

// ========== 渲染水书文字卡片 ==========
function renderSuiCharacters() {
    const grid = document.getElementById('suiCharGrid');
    const todayChars = suiCharacters.slice(0, 5); // 展示前5个
    
    todayChars.forEach(char => {
        const card = document.createElement('div');
        card.className = 'sui-char-card';
        card.innerHTML = `
            <span class="sui-char-symbol">${char.symbol}</span>
            <span class="sui-char-label">${char.suichar}</span>
        `;
        
        // 点击弹出详细信息
        card.addEventListener('click', () => {
            showSuiCharDetail(char);
        });
        
        grid.appendChild(card);
    });
}

// ========== 水书文字详情弹窗 ==========
function showSuiCharDetail(char) {
    // 创建弹窗
    const modal = document.createElement('div');
    modal.className = 'char-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        backdrop-filter: blur(5px);
    `;
    
    modal.innerHTML = `
        <div style="
            background: rgba(26, 39, 68, 0.95);
            border: 2px solid rgba(212, 168, 83, 0.5);
            border-radius: 20px;
            padding: 40px;
            max-width: 400px;
            text-align: center;
            position: relative;
        ">
            <span style="
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 24px;
                cursor: pointer;
                color: var(--color-cream);
            ">&times;</span>
            <div style="font-size: 80px; margin-bottom: 20px;">${char.symbol}</div>
            <h3 style="font-family: var(--font-serif); font-size: 28px; color: var(--color-gold); margin-bottom: 10px;">${char.suichar}</h3>
            <p style="font-size: 16px; margin-bottom: 5px;"><strong>含义：</strong>${char.meaning}</p >
            <p style="font-size: 14px; color: rgba(245,230,211,0.7); margin-bottom: 5px;">分类：${char.category}</p >
            <p style="font-size: 14px; color: rgba(245,230,211,0.7); margin-bottom: 5px;">五行：${char.wuxing}</p >
            <p style="font-size: 14px; color: rgba(245,230,211,0.6); margin-top: 15px;">${char.description}</p >
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 关闭弹窗
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.textContent === '×') {
            modal.remove();
        }
    });
}

// ========== 星宿Canvas动画 ==========
function initStarCanvas() {
    const canvas = document.getElementById('starCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // 绘制简单的星宿示意图
    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制角宿（简化为几颗星）
        const stars = [
            { x: 0.6, y: 0.3, size: 3 },
            { x: 0.65, y: 0.25, size: 2.5 },
            { x: 0.7, y: 0.35, size: 2 },
            { x: 0.55, y: 0.4, size: 2.8 },
            { x: 0.68, y: 0.45, size: 1.8 }
        ];
        
        stars.forEach((star, index) => {
            const x = star.x * canvas.width;
            const y = star.y * canvas.height;
            
            // 星星光晕
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, star.size * 3);
            gradient.addColorStop(0, 'rgba(255, 255, 200, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 255, 200, 0.3)');
            gradient.addColorStop(1, 'rgba(255, 255, 200, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, star.size * 3, 0, Math.PI * 2);
            ctx.fill();
            
            // 星点
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(x, y, star.size, 0, Math.PI * 2);
            ctx.fill();
            
            // 连线（简化的星座线）
            if (index < stars.length - 1) {
                const nextStar = stars[index + 1];
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(nextStar.x * canvas.width, nextStar.y * canvas.height);
                ctx.stroke();
            }
        });
        
        // 标注
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '12px "Noto Sans SC", sans-serif';
        ctx.fillText('角宿 (蛟)', 10, 20);
    }
    
    drawStars();
    
    // 响应式重绘
    window.addEventListener('resize', () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        drawStars();
    });
}

// ========== 交互效果设置 ==========
function setupInteractions() {
    // 水波纹鼠标跟随效果
    const rippleContainer = document.getElementById('waterRipple');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        rippleContainer.style.background = `
            radial-gradient(
                circle at ${x}% ${y}%,
                rgba(74, 144, 217, 0.2) 0%,
                rgba(74, 144, 217, 0.05) 50%,
                transparent 100%
            )
        `;
    });
    
    // 点击水书卡片时的涟漪效果
    document.querySelectorAll('.sui-char-card').forEach(card => {
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(212, 168, 83, 0.5);
                border-radius: 50%;
                pointer-events: none;
                animation: clickRipple 0.6s ease-out forwards;
                left: ${e.offsetX - 10}px;
                top: ${e.offsetY - 10}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// 添加涟漪动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes clickRipple {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(10); opacity: 0; }
    }
`;
document.head.appendChild(style);