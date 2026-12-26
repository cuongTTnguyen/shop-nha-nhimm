import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs, doc, getDoc, setDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyApRi3KOcuCyN_RH9gNl2g17f03_D5t_l0",
    authDomain: "rootvn-3eeca.firebaseapp.com",
    projectId: "rootvn-3eeca",
    storageBucket: "rootvn-3eeca.firebasestorage.app",
    messagingSenderId: "92355209659",
    appId: "1:92355209659:web:0ed0e8a38118e86ea63c9e"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export const AVATAR_FRAMES = [
    { id: "frame-wood", name: "Khung Gỗ", unlockLevel: 1, desc: "Khung khởi đầu." },
    { id: "frame-leaf", name: "Khung Lá", unlockLevel: 5, desc: "Mở khóa Cấp 5" },
    { id: "frame-bronze", name: "Khung Đồng", unlockLevel: 10, desc: "Mở khóa Cấp 10" },
    { id: "frame-gold", name: "Khung Vàng", unlockLevel: 20, desc: "Mở khóa Cấp 20" },
    { id: "frame-diamond", name: "Khung Kim Cương", unlockLevel: 30, desc: "Mở khóa Cấp 30" },
    { id: "frame-event-fire", name: "Khung Cháy Miễn Phí", unlockLevel: null, desc: "Trúng từ Vòng Quay May Mắn" },
    { id: "frame-vip-patron", name: "Khung Mạnh Thường Quân", unlockLevel: null, desc: "Admin cấp riêng" }
];

export const SPECIAL_TITLES = [
    { id: "Nhà Thiết Kế Tài Ba", icon: "🎨", desc: "Tự động mở khóa khi có phe Fanmade được duyệt." },
    { id: "Mạnh Thường Quân", icon: "💎", desc: "Admin gắn cho người ủng hộ qua trang Ủng hộ." },
    { id: "Quản Trị Viên", icon: "👑", desc: "Dành riêng cho tài khoản Quản trị viên." }
];

export const BADGES_CONFIG = {
    "first-comment": { name: "Người Góp Ý", icon: "💬", desc: "Đăng bình luận hoặc mẹo chơi đầu tiên." },
    "fanmade-creator": { name: "Nhà Thiết Kế Tài Ba", icon: "🎨", desc: "Có phe Fanmade được duyệt chính thức." },
    "daily-regular": { name: "Cư Dân Chăm Chỉ", icon: "📅", desc: "Điểm danh hằng ngày tích cực." },
    "big-spender": { name: "Thương Nhân Khu Rừng", icon: "🪙", desc: "Tổng chi tiêu từ 500.000đ trở lên." },
    "patron": { name: "Mạnh Thường Quân", icon: "💖", desc: "Ủng hộ dự án ROOT Việt Nam." }
};

export const FACTION_AVATARS = [
    { label: "Âm Mưu Bầy Quạ", url: "images/factionImage/am-muu-bay-qua.png" },
    { label: "Bá Tước Bình Minh", url: "images/factionImage/ba-tuoc-binh-minh.png" },
    { label: "Bác Sĩ Nhện Nhện", url: "images/factionImage/bac-si-nhen-nhen.png" },
    { label: "Băng Cướp Chuột Lemmut", url: "images/factionImage/bang-cuop-chuot-lemmut.png" },
    { label: "Bang Hội Ẩn Dật", url: "images/factionImage/bang-hoi-an-dat.png" },
    { label: "Bầy Nhện Khát Máu", url: "images/factionImage/bay-nhen-khat-mau-1.png" },
    { label: "Binh Đoàn Lửng Sắt", url: "images/factionImage/binh-doan-lung-sat.png" },
    { label: "Bồ Câu Thống Nhất", url: "images/factionImage/bo-cau-thong-nhat.png" },
    { label: "Chồn Pháo Xung Kích", url: "images/factionImage/chon-phao-xung-kich.png" },
    { label: "Chồn Sóc Bất Lương", url: "images/factionImage/chon-soc-bat-luong.png" },
    { label: "Chúa Tể Tộc Chuột", url: "images/factionImage/chua-te-toc-chuot.png" },
    { label: "Công Quốc Chuột Chũi", url: "images/factionImage/cong-quoc-chuot-chui.png" },
    { label: "Đảng Phái Nhím Bờm", url: "images/factionImage/dang-phai-nhim-bom.png" },
    { label: "Đạo Quân Ánh Sáng", url: "images/factionImage/dao-quan-anh-sang.png" },
    { label: "Đấu Trường Chân Lý", url: "images/factionImage/dau-truong-chan-ly.png" },
    { label: "Đế Chế Ong Mật", url: "images/factionImage/de-che-ong-mat.png" },
    { label: "Đội Tuần Tra Xuống", url: "images/factionImage/doi-tuan-tra-xuong.png" },
    { label: "Ếch Béo Hải Ngoại", url: "images/factionImage/ech-beo-hai-ngoai.png" },
    { label: "Giáo Phái Thằn Lằn", url: "images/factionImage/giao-phai-than-lan.png" },
    { label: "Hội Dơi Chạng Vạng", url: "images/factionImage/hoi-doi-chang-vang.png" },
    { label: "Kẻ Xâm Lược Rana", url: "images/factionImage/ke-xam-luoc-rana.png" },
    { label: "Kiện Tướng Cờ Vua", url: "images/factionImage/kien-tuong-co-vua.png" },
    { label: "Liên Minh Khu Rừng", url: "images/factionImage/lien-minh-khu-rung.png" },
    { label: "Nam Tước Cá Sấu", url: "images/factionImage/nam-tuoc-ca-sau.png" },
    { label: "Nữ Bá Tước Mèo", url: "images/factionImage/nu-ba-tuoc-meo.png" },
    { label: "Sứ Đồ Axolotl", url: "images/factionImage/su-do-axolotl.png" },
    { label: "Thương Hội Hải Ly", url: "images/factionImage/thuong-hoi-hai-ly.png" },
    { label: "Tiên Tri Gật Gù", url: "images/factionImage/tien-tri-gat-gu.png" },
    { label: "Tiên Tri Tham Vọng", url: "images/factionImage/tien-tri-tham-vong.png" },
    { label: "Vagabond", url: "images/factionImage/vagabond.png" },
    { label: "Vương Triều Tổ Chim", url: "images/factionImage/vuong-trieu-to-chim.png" }
];

export const DEFAULT_AVATAR = "images/factionImage/nu-ba-tuoc-meo.png";

export function getTodayDateStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

export function getExpForNextLevel(level) {
    const lv = Math.max(1, parseInt(level, 10) || 1);
    return lv * 100;
}

export function getLevelProgress(exp, level) {
    const lv = Math.max(1, parseInt(level, 10) || 1);
    const cur = Math.max(0, parseInt(exp, 10) || 0);
    const next = getExpForNextLevel(lv);
    const pct = Math.min(100, Math.floor((cur / next) * 100));
    return { level: lv, exp: cur, nextExp: next, percent: pct };
}

export function getAutoRankTitle(level) {
    const lv = Math.max(1, parseInt(level, 10) || 1);
    if (lv >= 30) return "Bá tước";
    if (lv >= 20) return "Lãnh đạo";
    if (lv >= 10) return "Chiến binh";
    if (lv >= 5) return "Vagabond";
    return "Cư Dân";
}

export function getEffectiveTitle(userData = {}) {
    const equipped = userData.equippedTitle;
    const lv = Math.max(1, parseInt(userData.level, 10) || 1);
    if (!equipped || equipped === "rank-auto") {
        return { text: getAutoRankTitle(lv), isSpecial: false, icon: "🏅" };
    }
    const sp = SPECIAL_TITLES.find(t => t.id === equipped);
    return {
        text: equipped,
        isSpecial: true,
        icon: sp ? sp.icon : (equipped === "Quản Trị Viên" ? "👑" : "✨")
    };
}

export function getSpendingDiscountRate(totalSpent) {
    const spent = Number(totalSpent) || 0;
    if (spent >= 3000000) return 0.08;
    if (spent >= 1500000) return 0.05;
    if (spent >= 500000) return 0.03;
    return 0;
}

export function getLevelDiscountPercent(level) {
    const lv = Math.max(1, parseInt(level, 10) || 1);
    if (lv >= 21) return 10;
    if (lv >= 16) return 7;
    if (lv >= 11) return 5;
    if (lv >= 5) return 3;
    return 0;
}

if (typeof window !== "undefined") {
    window.getLevelDiscountPercent = getLevelDiscountPercent;
}

export function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function renderUserIdentity(userData = {}, options = {}) {
    const nickname = escapeHtml(userData.nickname || userData.ten || userData.email?.split("@")[0] || "Người chơi");
    const avatarUrl = escapeHtml(userData.avatarUrl || DEFAULT_AVATAR);
    const frameClass = escapeHtml(userData.equippedFrame || "frame-wood");
    const level = Math.max(1, parseInt(userData.level, 10) || 1);
    const titleInfo = getEffectiveTitle(userData);
    const showSubInfo = options.showSubInfo !== false;
    const favFaction = userData.favoriteFaction ? escapeHtml(userData.favoriteFaction) : "";
    const playRegion = userData.playRegion ? escapeHtml(userData.playRegion) : "";
    const compact = options.compact ? " is-compact" : "";

    let subParts = [];
    if (favFaction) subParts.push(`<span>🦊 ${favFaction}</span>`);
    if (playRegion) subParts.push(`<span>📍 ${playRegion}</span>`);

    const subHtml = (showSubInfo && subParts.length > 0)
        ? `<div class="user-sub-info">${subParts.join(" • ")}</div>`
        : "";

    const titleClass = titleInfo.isSpecial ? "rank-tag special-title" : "rank-tag";

    return `
        <div class="user-profile-badge${compact}">
            <div class="avatar-wrapper ${frameClass}">
                <img src="${avatarUrl}" alt="${nickname}" onerror="this.src='${DEFAULT_AVATAR}'">
                <span class="level-pill">Lv.${level}</span>
            </div>
            <div class="user-meta">
                <div class="user-name-row">
                    <strong>${nickname}</strong>
                    <span class="${titleClass}">${titleInfo.icon} ${escapeHtml(titleInfo.text)}</span>
                </div>
                ${subHtml}
            </div>
        </div>
    `;
}

export function showGamificationToast(message, type = "info") {
    if (typeof document === "undefined") return;
    let container = document.getElementById("gami-toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "gami-toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `gami-toast gami-toast-${type}`;
    toast.innerHTML = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.remove(), 350);
    }, 4200);
}

async function grantLevelUpRewards(uid, oldLevel, newLevel) {
    const levelDiff = newLevel - oldLevel;
    if (levelDiff <= 0) return;

    const vqRef = doc(db, "users-vong-quay", uid);
    const vqSnap = await getDoc(vqRef);
    const vqData = vqSnap.exists() ? vqSnap.data() : { spins: 0, luckyPoints: 0, gifts: [] };

    const currentSpins = Number(vqData.spins) || 0;
    const updatedSpins = currentSpins + levelDiff;
    const gifts = Array.isArray(vqData.gifts) ? [...vqData.gifts] : [];

    const hasGiftCode = (code) => gifts.some(g => g && (g.code === code || g.name === code));

    if (oldLevel < 10 && newLevel >= 10 && !hasGiftCode("GIAM10_LV10")) {
        gifts.push({
            code: "GIAM10_LV10",
            name: "Voucher Cấp 10: Giảm 10% (tối đa 50.000đ)",
            discountPercent: 10,
            maxDiscount: 50000,
            used: false,
            createdAt: new Date().toISOString()
        });
    }
    if (oldLevel < 20 && newLevel >= 20 && !hasGiftCode("GIAM15_LV20")) {
        gifts.push({
            code: "GIAM15_LV20",
            name: "Voucher Cấp 20: Giảm 15% (tối đa 100.000đ)",
            discountPercent: 15,
            maxDiscount: 100000,
            used: false,
            createdAt: new Date().toISOString()
        });
    }

    await setDoc(vqRef, {
        ...vqData,
        spins: updatedSpins,
        gifts
    }, { merge: true });
}

export async function addUserExp(uid, actionName, expAmount, options = {}) {
    if (!uid) return null;
    const amount = parseInt(expAmount, 10) || 0;
    if (amount === 0 && !options.extraUpdates) return null;

    const userRef = doc(db, "tai-khoan", uid);
    const snap = await getDoc(userRef);
    const data = snap.exists() ? snap.data() : {};

    let level = Math.max(1, parseInt(data.level, 10) || 1);
    let exp = Math.max(0, parseInt(data.exp, 10) || 0);
    const oldLevel = level;

    exp += amount;

    if (exp >= 0) {
        while (exp >= getExpForNextLevel(level)) {
            exp -= getExpForNextLevel(level);
            level += 1;
        }
    } else {
        while (exp < 0 && level > 1) {
            level -= 1;
            exp += getExpForNextLevel(level);
        }
        if (exp < 0) exp = 0;
    }

    const unlockedFrames = Array.isArray(data.unlockedFrames) ? [...data.unlockedFrames] : ["frame-wood"];
    if (!unlockedFrames.includes("frame-wood")) unlockedFrames.push("frame-wood");

    const newlyUnlockedFrames = [];
    AVATAR_FRAMES.forEach(f => {
        if (f.unlockLevel && level >= f.unlockLevel && !unlockedFrames.includes(f.id)) {
            unlockedFrames.push(f.id);
            newlyUnlockedFrames.push(f.name);
        }
    });

    const expHistory = Array.isArray(data.expHistory) ? [...data.expHistory] : [];
    if (amount !== 0) {
        expHistory.unshift({
            action: actionName || "Cộng EXP",
            amount,
            timestamp: new Date().toISOString()
        });
    }
    const trimmedHistory = expHistory.slice(0, 50);

    const payload = {
        level,
        exp,
        unlockedFrames,
        expHistory: trimmedHistory,
        equippedFrame: data.equippedFrame || "frame-wood",
        equippedTitle: data.equippedTitle || "rank-auto",
        avatarUrl: data.avatarUrl || DEFAULT_AVATAR,
        ...(options.extraUpdates || {})
    };

    if (snap.exists()) {
        await updateDoc(userRef, payload);
    } else {
        await setDoc(userRef, {
            role: "user",
            totalSpent: 0,
            specialTitles: [],
            badges: [],
            ...payload
        }, { merge: true });
    }

    if (level > oldLevel) {
        try {
            await grantLevelUpRewards(uid, oldLevel, level);
        } catch (err) {
            console.warn("Lỗi cộng thưởng lên cấp:", err);
        }
        if (!options.silent) {
            const frameNote = newlyUnlockedFrames.length ? `<br><small>Mở khóa: ${newlyUnlockedFrames.join(", ")}</small>` : "";
            showGamificationToast(`🎉 <strong>Chúc mừng lên Cấp ${level}!</strong> (+${level - oldLevel} lượt quay)${frameNote}`, "levelup");
        }
    } else if (!options.silent && amount > 0) {
        showGamificationToast(`✨ <strong>+${amount} EXP</strong> (${escapeHtml(actionName)})`, "exp");
    }

    return { oldLevel, newLevel: level, newExp: exp, unlockedFrames, newlyUnlockedFrames };
}

export async function checkAndAutoCheckIn(uid, email = "") {
    if (!uid) return { checkedInNow: false };
    const today = getTodayDateStr();
    const cacheKey = `rootvn_checkin_${uid}_${today}`;
    if (sessionStorage.getItem(cacheKey) === "1") {
        return { checkedInNow: false, alreadyToday: true };
    }

    try {
        const userRef = doc(db, "tai-khoan", uid);
        const snap = await getDoc(userRef);
        const data = snap.exists() ? snap.data() : {};

        if (data.lastCheckInDate === today) {
            sessionStorage.setItem(cacheKey, "1");
            return { checkedInNow: false, alreadyToday: true };
        }

        const badges = Array.isArray(data.badges) ? [...data.badges] : [];
        if (!badges.includes("daily-regular")) badges.push("daily-regular");

        const extraUpdates = {
            lastCheckInDate: today,
            badges
        };
        if (email && !data.email) extraUpdates.email = email;

        const res = await addUserExp(uid, "Điểm danh hằng ngày", 10, { extraUpdates });
        sessionStorage.setItem(cacheKey, "1");
        return { checkedInNow: true, result: res };
    } catch (err) {
        console.warn("Auto check-in error:", err);
        return { checkedInNow: false, error: err };
    }
}

export async function grantDailyCommentExp(uid, sourceLabel = "Bình luận cộng đồng") {
    if (!uid) return { granted: false, reason: "no-uid" };
    try {
        const userRef = doc(db, "tai-khoan", uid);
        const snap = await getDoc(userRef);
        const data = snap.exists() ? snap.data() : {};
        const today = getTodayDateStr();

        const history = Array.isArray(data.expHistory) ? data.expHistory : [];
        const todayCommentCount = history.filter(item => {
            if (!item || !item.timestamp) return false;
            const d = new Date(item.timestamp);
            const itemDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            return itemDate === today && String(item.action || "").startsWith("Bình luận");
        }).length;

        if (todayCommentCount >= 3) {
            return { granted: false, reason: "daily-limit" };
        }

        const badges = Array.isArray(data.badges) ? [...data.badges] : [];
        if (!badges.includes("first-comment")) badges.push("first-comment");

        const res = await addUserExp(uid, `Bình luận (${sourceLabel})`, 25, {
            extraUpdates: { badges }
        });
        return { granted: true, result: res };
    } catch (err) {
        console.warn("Comment EXP error:", err);
        return { granted: false, error: err };
    }
}

export async function unlockUserFrame(uid, frameId, duplicateExp = 50) {
    if (!uid || !frameId) return null;
    const userRef = doc(db, "tai-khoan", uid);
    const snap = await getDoc(userRef);
    const data = snap.exists() ? snap.data() : {};
    const unlockedFrames = Array.isArray(data.unlockedFrames) ? [...data.unlockedFrames] : ["frame-wood"];
    const frameObj = AVATAR_FRAMES.find(f => f.id === frameId);
    const frameName = frameObj ? frameObj.name : frameId;

    if (unlockedFrames.includes(frameId)) {
        const res = await addUserExp(uid, `Trùng ${frameName}`, duplicateExp);
        return { alreadyOwned: true, frameName, expAdded: duplicateExp, result: res };
    }

    unlockedFrames.push(frameId);
    await setDoc(userRef, { unlockedFrames }, { merge: true });
    showGamificationToast(`🖼️ Mở khóa vĩnh viễn: <strong>${escapeHtml(frameName)}</strong>!`, "levelup");
    return { alreadyOwned: false, frameName };
}

export async function syncLegacyOrderExp(uid, email = "") {
    if (!uid) return { synced: false };
    try {
        const userRef = doc(db, "tai-khoan", uid);
        const snap = await getDoc(userRef);
        const data = snap.exists() ? snap.data() : {};

        if (data.isLegacyExpSynced === true) {
            return { synced: false, alreadySynced: true };
        }

        const matchedOrders = new Map();
        const addOrderSnap = (qSnap) => {
            qSnap.forEach(d => {
                const od = d.data();
                if (od && od.trangThai === "Hoàn thành") {
                    matchedOrders.set(d.id, od);
                }
            });
        };

        try {
            const qUid = query(collection(db, "don-hang"), where("uidKhachHang", "==", uid));
            addOrderSnap(await getDocs(qUid));
        } catch (e) {
            console.warn("Lỗi truy vấn đơn cũ theo uid:", e);
        }

        if (email) {
            for (const fieldPath of ["khachHang.email", "email"]) {
                try {
                    const qEmail = query(collection(db, "don-hang"), where(fieldPath, "==", email));
                    addOrderSnap(await getDocs(qEmail));
                } catch (_) {
                    // Bỏ qua nếu Firestore rules chỉ cho đọc theo uidKhachHang
                }
            }
        }

        let totalOrderSpent = 0;
        matchedOrders.forEach(od => {
            totalOrderSpent += Number(od.tongTien) || 0;
        });

        const legacyExp = Math.floor(totalOrderSpent / 10000) * 10;
        const oldLevel = Math.max(1, parseInt(data.level, 10) || 1);
        let level = oldLevel;
        let exp = Math.max(0, parseInt(data.exp, 10) || 0);

        if (legacyExp > 0) {
            exp += legacyExp;
            while (exp >= getExpForNextLevel(level)) {
                exp -= getExpForNextLevel(level);
                level += 1;
            }
        }

        const unlockedFrames = Array.isArray(data.unlockedFrames) ? [...data.unlockedFrames] : ["frame-wood"];
        if (!unlockedFrames.includes("frame-wood")) unlockedFrames.push("frame-wood");
        AVATAR_FRAMES.forEach(f => {
            if (f.unlockLevel && level >= f.unlockLevel && !unlockedFrames.includes(f.id)) {
                unlockedFrames.push(f.id);
            }
        });

        const expHistory = Array.isArray(data.expHistory) ? [...data.expHistory] : [];
        if (legacyExp > 0) {
            expHistory.unshift({
                action: "Truy lĩnh EXP từ lịch sử mua hàng cũ",
                amount: legacyExp,
                timestamp: new Date().toISOString()
            });
        }

        const newTotalSpent = Math.max(Number(data.totalSpent) || 0, totalOrderSpent);
        const badges = Array.isArray(data.badges) ? [...data.badges] : [];
        if (newTotalSpent >= 500000 && !badges.includes("big-spender")) {
            badges.push("big-spender");
        }

        const payload = {
            level,
            exp,
            totalSpent: newTotalSpent,
            unlockedFrames,
            badges,
            expHistory: expHistory.slice(0, 50),
            isLegacyExpSynced: true
        };

        if (snap.exists()) {
            await updateDoc(userRef, payload);
        } else {
            await setDoc(userRef, {
                role: "user",
                email: email || "",
                equippedFrame: "frame-wood",
                equippedTitle: "rank-auto",
                avatarUrl: DEFAULT_AVATAR,
                specialTitles: [],
                ...payload
            }, { merge: true });
        }

        if (level > oldLevel) {
            try {
                await grantLevelUpRewards(uid, oldLevel, level);
            } catch (err) {
                console.warn("Lỗi cộng lượt quay truy lĩnh:", err);
            }
        }

        if (legacyExp > 0) {
            const lvMsg = level > oldLevel ? ` (Lên Cấp ${level}, +${level - oldLevel} lượt quay!)` : "";
            showGamificationToast(`🎁 Truy lĩnh <strong>+${legacyExp} EXP</strong> từ lịch sử mua hàng cũ${lvMsg}`, level > oldLevel ? "levelup" : "exp");
        }

        return { synced: true, legacyExp, totalOrderSpent, oldLevel, newLevel: level };
    } catch (err) {
        console.warn("Lỗi truy lĩnh EXP đơn hàng cũ:", err);
        return { synced: false, error: err };
    }
}
