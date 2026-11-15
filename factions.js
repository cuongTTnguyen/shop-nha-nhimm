import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Cấu hình Firebase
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

const CACHE_KEY_FACTIONS = 'rootvn_cache_factions';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 phút

window.danhSachPhe = [];
let currentFilterTag = 'tat-ca';

// Hàm tạo HTML cho từng thẻ phe (dùng chung cho hiển thị danh sách và tìm kiếm)
function createFactionCardHTML(phe, isCompact = false) {
    const isGoc = Array.isArray(phe.tags) && phe.tags.includes("Goc");
    const tagClass = isGoc ? "real" : "fake";
    const displayTagName = isGoc ? "Gốc" : "Fanmade";
    const safeName = (phe.ten || '').replace(/'/g, "\\'");
    const imgSrc = phe.anh || 'https://placehold.co/400x300?text=No+Image';
    const titleText = phe.ten || 'Chưa đặt tên';

    if (isCompact) {
        return `
            <div class="product-card">
                <img src="${imgSrc}" alt="${phe.ten || 'Không tên'}" onclick="window.xemChiTietPhe('${safeName}')" style="cursor:pointer" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
                <div class="product-info">
                    <span class="price-label ${tagClass}">${displayTagName}</span>
                    <h3 onclick="window.xemChiTietPhe('${safeName}')" style="cursor:pointer; margin-top:10px;">${titleText}</h3>
                    <div style="font-size: 12px; color:#666;"><i class="fas fa-hammer"></i> ${phe.taoBoi || 'Đang cập nhật'}</div>
                    <button class="btn-buy" style="margin-top: 15px; background:#4a6741; color:white; border:none; padding:8px; border-radius:5px; width:100%; cursor:pointer;" onclick="window.xemChiTietPhe('${safeName}')">Xem chi tiết</button>
                </div>
            </div>`;
    }

    return `
        <div class="product-card">
            <img src="${imgSrc}" alt="${phe.ten || 'Không tên'}" onclick="window.xemChiTietPhe('${safeName}')"
                 onerror="this.src='https://placehold.co/400x300?text=No+Image'" style="cursor:pointer">
            <div class="product-info">
                <div class="tag-container">
                    <span class="price-label ${tagClass}">${displayTagName}</span>
                </div>
                <h3 onclick="window.xemChiTietPhe('${safeName}')" style="cursor:pointer; margin: 10px 0;">${titleText}</h3>

                <div style="font-size: 13px; color: #666; margin-bottom: 5px;">
                    <i class="fas fa-hammer"></i> <strong>Tạo bởi:</strong> ${phe.taoBoi || 'Đang cập nhật'}
                </div>
                <div style="font-size: 13px; color: #666; margin-bottom: 15px;">
                    <i class="fas fa-paint-brush"></i> <strong>Minh họa:</strong> ${phe.minhHoa || 'Đang cập nhật'}
                </div>

                <button class="btn-buy" style="background-color: #4a6741; border:none; color:white; width:100%; padding:10px; border-radius:8px; cursor:pointer;"
                        onclick="window.xemChiTietPhe('${safeName}')">
                    Xem chi tiết phe
                </button>
            </div>
        </div>
    `;
}

window.hienThiPhe = function(tagCanLoc = 'tat-ca') {
    currentFilterTag = tagCanLoc;
    const container = document.getElementById('product-grid');
    if (!container) return;

    const danhSachDaLoc = tagCanLoc === 'tat-ca'
        ? window.danhSachPhe
        : window.danhSachPhe.filter(phe => Array.isArray(phe.tags) && phe.tags.includes(tagCanLoc));

    if (danhSachDaLoc.length === 0) {
        container.innerHTML = "<p style='text-align:center; width:100%; color:#666;'>Chưa có phe phái nào trong danh mục này.</p>";
        return;
    }

    container.innerHTML = danhSachDaLoc.map(phe => createFactionCardHTML(phe, false)).join('');
};

window.xemChiTietPhe = function(tenPhe) {
    window.location.href = `phe-chi-tiet.html?name=${encodeURIComponent(tenPhe)}`;
};

window.locSanPham = function(tag) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (tag === 'tat-ca' && btn.innerText.includes('Tất cả')) btn.classList.add('active');
        if (tag === 'Goc' && btn.innerText.includes('Gốc')) btn.classList.add('active');
        if (tag === 'Fanmade' && btn.innerText.includes('Fanmade')) btn.classList.add('active');
    });
    window.hienThiPhe(tag);
};

window.locPhe = window.locSanPham;

window.timKiemPhe = function() {
    const inputElement = document.getElementById('faction-search-input');
    const container = document.getElementById('product-grid');
    if (!inputElement || !container) return;

    const input = inputElement.value.toLowerCase();
    const filtered = window.danhSachPhe.filter(phe =>
        (phe.ten && phe.ten.toLowerCase().includes(input)) ||
        (phe.moTa && phe.moTa.toLowerCase().includes(input)) ||
        (phe.taoBoi && phe.taoBoi.toLowerCase().includes(input))
    );

    if (filtered.length === 0) {
        container.innerHTML = "<p style='text-align:center; width:100%;'>Không tìm thấy phe nào phù hợp.</p>";
        return;
    }

    container.innerHTML = filtered.map(phe => createFactionCardHTML(phe, true)).join('');
};

window.toggleSearch = function() {
    const searchBar = document.getElementById('search-bar-container');
    if (searchBar) {
        searchBar.classList.toggle('search-bar-hidden');
        const input = searchBar.querySelector('input');
        if (input && !searchBar.classList.contains('search-bar-hidden')) {
            input.focus();
        }
    }
};

function sortFactionsList(list) {
    return list.sort((a, b) => {
        let orderA = parseInt(a.thuTu);
        if (isNaN(orderA)) orderA = 1000;

        let orderB = parseInt(b.thuTu);
        if (isNaN(orderB)) orderB = 1000;

        if (orderA !== orderB) return orderA - orderB;
        return (a.ten || '').localeCompare(b.ten || '');
    });
}

function readFactionsCache() {
    try {
        const raw = sessionStorage.getItem(CACHE_KEY_FACTIONS);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.data)) return null;
        return parsed;
    } catch (e) {
        return null;
    }
}

function writeFactionsCache(data) {
    try {
        sessionStorage.setItem(CACHE_KEY_FACTIONS, JSON.stringify({
            timestamp: Date.now(),
            data
        }));
    } catch (e) {}
}

// Tự động tải dữ liệu với Smart Cache (hiển thị ngay lập tức + cập nhật ngầm)
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('product-grid');
    if (!container) return;

    const cached = readFactionsCache();
    const hasCache = cached && cached.data.length > 0;

    if (hasCache) {
        window.danhSachPhe = cached.data;
        window.hienThiPhe('tat-ca');

        // Nếu cache chưa quá 10 phút thì không cần gọi lại Firestore ngay
        if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            return;
        }
    } else {
        container.innerHTML = "<div style='text-align:center; width:100%; padding:40px;'><i class='fas fa-spinner fa-spin' style='font-size: 30px; color: #4a6741;'></i><p style='margin-top:15px; color:#4a6741; font-weight:bold;'>Đang tải dữ liệu từ máy chủ Woodland...</p></div>";
    }

    try {
        const querySnapshot = await getDocs(collection(db, "phe-phai"));
        const freshList = [];
        querySnapshot.forEach((docSnap) => {
            freshList.push({ id: docSnap.id, ...docSnap.data() });
        });

        sortFactionsList(freshList);
        const oldJson = JSON.stringify(window.danhSachPhe);
        const newJson = JSON.stringify(freshList);

        window.danhSachPhe = freshList;
        writeFactionsCache(freshList);

        if (!hasCache || oldJson !== newJson) {
            const searchInput = document.getElementById('faction-search-input');
            if (searchInput && searchInput.value.trim() !== '') {
                window.timKiemPhe();
            } else {
                window.hienThiPhe(currentFilterTag);
            }
        }
    } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
        if (!hasCache) {
            container.innerHTML = "<p style='text-align:center; width:100%; color:red;'>Lỗi tải dữ liệu. Bạn hãy đưa code lên GitHub hoặc dùng Live Server để xem nhé!</p>";
        }
    }
});