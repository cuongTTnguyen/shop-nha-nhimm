// ===== CẤU HÌNH ĐỘ HIẾM (đã giảm delay rung giữa 2 đợt đi 0.3s: 0.7s -> 1.1s) =====
const CHEST_RARITIES = [
    { id: 0, name: 'Trắng',      color: '#ffffff', chance: 50, pctMin: 0.01, pctMax: 0.30, delayMs: 500 },
    { id: 1, name: 'Xanh lá',    color: '#2ecc71', chance: 25, pctMin: 0.31, pctMax: 0.50, delayMs: 650 },
    { id: 2, name: 'Xanh dương', color: '#3498db', chance: 15, pctMin: 0.51, pctMax: 0.80, delayMs: 800 },
    { id: 3, name: 'Vàng',       color: '#f1c40f', chance: 9,  pctMin: 0.81, pctMax: 1.00, delayMs: 950 },
    { id: 4, name: 'Đỏ',         color: '#ff3b30', chance: 1,  pctMin: 1.01, pctMax: 1.30, delayMs: 1100 }
];

// ===== CẤU HÌNH 3 NHÓM NHIỆM VỤ (9 CẤP ĐỘ) =====
const QUEST_DEFS = [
    {
        key: 'streak',
        name: 'Chuỗi cao nhất',
        milestones: [5, 7, 10, 15, 20, 25, 40, 50, 90],
        rewards:    [1, 1,  2,  2,  2,  3,  3,  4,  5],
        getDesc: (m) => `Đạt chuỗi trả lời đúng liên tiếp ${m} câu`,
        getProgress: () => window.quizState.bestStreak
    },
    {
        key: 'daily',
        name: 'Chơi hằng ngày',
        milestones: [2, 3, 5, 7, 10, 15, 20, 25, 30],
        rewards:    [1, 1, 2, 2,  2,  3,  3,  4,  5],
        getDesc: (m) => `Chơi quiz ${m} ngày liên tiếp`,
        getProgress: () => window.quizState.dailyStreakDays
    },
    {
        key: 'plays',
        name: 'Chuỗi chơi trong ngày',
        milestones: [2, 3, 5, 7, 10, 15, 20, 25, 30],
        rewards:    [1, 1, 2, 2,  2,  3,  3,  4,  5],
        getDesc: (m) => `Chơi ít nhất 10 câu hỏi ${m} lần trong ngày`,
        getProgress: () => window.quizState.todayPlays10Q
    }
];

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

// ===== HIỆU ỨNG TIA SÁNG BAY VÒNG CUNG NGẪU NHIÊN VÀO RƯƠNG NHIỆM VỤ =====
function launchOrbToChest(fromEl, toEl, orbCount = 1) {
    const startRect = fromEl.getBoundingClientRect();
    const endRect = toEl.getBoundingClientRect();
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    const promises = [];
    for (let i = 0; i < orbCount; i++) {
        promises.push(new Promise((resolve) => {
            setTimeout(() => {
                const orb = document.createElement('div');
                orb.className = 'quest-fly-orb';
                document.body.appendChild(orb);

                // Điểm uốn cong ngẫu nhiên tạo quỹ đạo vòng cung Bezier bậc 2
                const midX = (startX + endX) / 2 + (Math.random() - 0.5) * 260;
                const midY = Math.min(startY, endY) - (90 + Math.random() * 140);
                const duration = 680 + Math.random() * 180;
                const startTime = performance.now();

                function animate(now) {
                    const t = Math.min(1, (now - startTime) / duration);
                    const inv = 1 - t;
                    const x = inv * inv * startX + 2 * inv * t * midX + t * t * endX;
                    const y = inv * inv * startY + 2 * inv * t * midY + t * t * endY;
                    orb.style.left = `${x}px`;
                    orb.style.top = `${y}px`;
                    orb.style.transform = `translate(-50%, -50%) scale(${1.15 - t * 0.45})`;
                    if (t < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        orb.remove();
                        toEl.classList.remove('chest-hit-pulse');
                        void toEl.offsetWidth;
                        toEl.classList.add('chest-hit-pulse');
                        resolve();
                    }
                }
                requestAnimationFrame(animate);
            }, i * 110);
        }));
    }
    return Promise.all(promises);
}

// ===== XỔ SỐ EXP: TĂNG DẦN TỪ SỐ NHỎ (>=1), BƯỚC NHẢY NGẪU NHIÊN, DỪNG ĐÚNG finalExp =====
async function runExpLottery(numEl, finalExp) {
    const steps = [];
    // Số bắt đầu nhỏ từ 1 trở lên nhưng luôn nhỏ hơn finalExp
    let current = Math.max(1, Math.floor(Math.random() * Math.min(8, finalExp)));
    steps.push(current);

    while (current < finalExp) {
        const remain = finalExp - current;
        const maxJump = Math.max(2, Math.ceil(remain * 0.45));
        const jump = 1 + Math.floor(Math.random() * maxJump);
        current = Math.min(finalExp, current + jump);
        steps.push(current);
        if (steps.length > 26) break;
    }
    if (steps[steps.length - 1] !== finalExp) steps.push(finalExp);

    for (let i = 0; i < steps.length; i++) {
        numEl.textContent = `+${steps[i]} EXP`;
        const progress = i / steps.length;
        const delay = 40 + Math.pow(progress, 2.2) * 210;
        await sleep(delay);
    }
}

// ===== NHẬN THƯỞNG NHIỆM VỤ: BẮN TIA SÁNG -> XÓA CẢ THẺ -> LẤP LÁNH MỐC MỚI =====
async function claimQuestWithEffects(key, btnEl, onSaveAndRefresh) {
    const q = QUEST_DEFS.find(item => item.key === key);
    const lvl = window.quizState.questLevels[key] || 0;
    if (!q || lvl >= q.milestones.length) return;
    if (q.getProgress() < q.milestones[lvl]) return;

    btnEl.disabled = true;
    const reward = q.rewards[lvl];
    const chestEl = document.getElementById('btn-open-quest-chest');
    const cardEl = document.getElementById(`qcard-${key}`);

    // 1. Bắn số tia sáng = số rương được nhận bay vòng cung vào Rương Nhiệm Vụ
    if (chestEl) await launchOrbToChest(btnEl, chestEl, reward);

    // 2. Xóa nguyên cả thẻ nhiệm vụ cũ
    if (cardEl) {
        cardEl.classList.add('clearing');
        await sleep(280);
    }

    // 3. Cộng rương, lên cấp mốc tiếp theo và lưu lại
    window.quizState.questChests += reward;
    window.quizState.questLevels[key] = lvl + 1;
    onSaveAndRefresh();

    // 4. Hiệu ứng lấp lánh hiện lại thẻ nhiệm vụ ở mốc mới
    const newCardEl = document.getElementById(`qcard-${key}`);
    if (newCardEl) {
        newCardEl.classList.add('sparkle-in');
        setTimeout(() => newCardEl.classList.remove('sparkle-in'), 600);
    }
}