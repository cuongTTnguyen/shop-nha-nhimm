import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import {
    getFirestore,
    collection,
    addDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot,
    doc,
    updateDoc,
    writeBatch,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyApRi3KOcuCyN_RH9gNl2g17f03_D5t_l0",
    authDomain: "rootvn-3eeca.firebaseapp.com",
    projectId: "rootvn-3eeca",
    storageBucket: "rootvn-3eeca.firebasestorage.app",
    messagingSenderId: "92355209659",
    appId: "1:92355209659:web:0ed0e8a38118e86ea63c9e"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let unsubscribeNotifications = null;
let currentNotifications = [];
let currentUserUid = null;

/**
 * Gửi thông báo mới vào Firestore collection `notifications`.
 */
export async function sendNotification({ uid, type = "system", title, message, link = "" }) {
    if (!uid || !title || !message) return null;
    try {
        const docRef = await addDoc(collection(db, "notifications"), {
            uid,
            type,
            title,
            message,
            link,
            isRead: false,
            createdAt: serverTimestamp()
        });
        return docRef.id;
    } catch (err) {
        console.error("Lỗi gửi thông báo:", err);
        return null;
    }
}

window.sendNotification = sendNotification;

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatNotifTime(createdAt) {
    if (!createdAt) return "Vừa xong";
    const date = typeof createdAt.toDate === "function" ? createdAt.toDate() : new Date(createdAt);
    if (isNaN(date.getTime())) return "Vừa xong";
    const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diffSec < 60) return "Vừa xong";
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} phút trước`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} giờ trước`;
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
}

function getNotifIcon(type) {
    switch (type) {
        case "order":
        case "order-placed":
        case "order-status":
            return { icon: "fa-box-open", color: "#d35400" };
        case "prize":
        case "prize-won":
        case "voucher":
            return { icon: "fa-gift", color: "#27ae60" };
        case "exp":
        case "level":
            return { icon: "fa-star", color: "#f39c12" };
        default:
            return { icon: "fa-bell", color: "#4a6741" };
    }
}

function updateBadgeAndList(notifications) {
    currentNotifications = notifications;
    const badge = document.getElementById("notif-badge");
    const listEl = document.getElementById("notif-list");
    const markAllBtn = document.getElementById("notif-mark-all-btn");

    const unreadCount = notifications.filter(n => !n.isRead).length;

    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
            badge.style.display = "inline-flex";
        } else {
            badge.textContent = "0";
            badge.style.display = "none";
        }
    }

    if (markAllBtn) {
        markAllBtn.style.display = unreadCount > 0 ? "inline-flex" : "none";
    }

    if (!listEl) return;

    if (!currentUserUid) {
        listEl.innerHTML = `<div class="notif-empty">Vui lòng <a href="dang-nhap.html">đăng nhập</a> để xem thông báo của bạn.</div>`;
        return;
    }

    if (notifications.length === 0) {
        listEl.innerHTML = `<div class="notif-empty"><i class="far fa-bell-slash" style="font-size:22px; display:block; margin-bottom:6px; opacity:0.6;"></i>Bạn chưa có thông báo nào.</div>`;
        return;
    }

    listEl.innerHTML = notifications.map(item => {
        const meta = getNotifIcon(item.type);
        const readClass = item.isRead ? "is-read" : "is-unread";
        return `
            <div class="notif-item ${readClass}" data-notif-id="${escapeHtml(item.id)}" data-notif-link="${escapeHtml(item.link || "")}">
                <div class="notif-item-icon" style="color:${meta.color};">
                    <i class="fas ${meta.icon}"></i>
                </div>
                <div class="notif-item-body">
                    <div class="notif-item-title">${escapeHtml(item.title)}</div>
                    <div class="notif-item-msg">${escapeHtml(item.message)}</div>
                    <div class="notif-item-time">${formatNotifTime(item.createdAt)}</div>
                </div>
                ${!item.isRead ? '<span class="notif-unread-dot" title="Chưa đọc"></span>' : ""}
            </div>
        `;
    }).join("");
}

async function markNotificationAsRead(notifId) {
    if (!notifId) return;
    try {
        await updateDoc(doc(db, "notifications", notifId), { isRead: true });
    } catch (err) {
        console.error("Lỗi cập nhật trạng thái đã đọc:", err);
    }
}

async function markAllNotificationsAsRead() {
    if (!currentUserUid) return;
    const unreadItems = currentNotifications.filter(n => !n.isRead);
    if (unreadItems.length === 0) return;

    try {
        const batch = writeBatch(db);
        unreadItems.forEach(item => {
            batch.update(doc(db, "notifications", item.id), { isRead: true });
        });
        await batch.commit();
    } catch (err) {
        console.error("Lỗi đánh dấu tất cả đã đọc:", err);
    }
}

function bindNotificationUI() {
    if (window._rootNotifUIBound) return;
    window._rootNotifUIBound = true;

    document.addEventListener("click", async (e) => {
        const bellBtn = e.target.closest("#notif-bell-btn");
        const dropdown = document.getElementById("notif-dropdown");
        const wrapper = document.getElementById("notif-wrapper");

        if (bellBtn && dropdown) {
            e.stopPropagation();
            dropdown.classList.toggle("open");
            return;
        }

        const markAllBtn = e.target.closest("#notif-mark-all-btn");
        if (markAllBtn) {
            e.stopPropagation();
            await markAllNotificationsAsRead();
            return;
        }

        const notifItem = e.target.closest(".notif-item");
        if (notifItem) {
            const id = notifItem.getAttribute("data-notif-id");
            const link = notifItem.getAttribute("data-notif-link");
            const itemObj = currentNotifications.find(n => n.id === id);
            if (itemObj && !itemObj.isRead) {
                await markNotificationAsRead(id);
            }
            if (dropdown) dropdown.classList.remove("open");
            if (link) window.location.href = link;
            return;
        }

        if (dropdown && dropdown.classList.contains("open") && wrapper && !wrapper.contains(e.target)) {
            dropdown.classList.remove("open");
        }
    });
}

function startListeningNotifications(uid, useFallback = false) {
    if (unsubscribeNotifications) {
        unsubscribeNotifications();
        unsubscribeNotifications = null;
    }

    const q = useFallback
        ? query(collection(db, "notifications"), where("uid", "==", uid))
        : query(
            collection(db, "notifications"),
            where("uid", "==", uid),
            orderBy("createdAt", "desc"),
            limit(15)
        );

    unsubscribeNotifications = onSnapshot(q, (snapshot) => {
        let items = [];
        snapshot.forEach(docSnap => {
            items.push({ id: docSnap.id, ...docSnap.data() });
        });
        if (useFallback) {
            items.sort((a, b) => {
                const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
                const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
                return tb - ta;
            });
            items = items.slice(0, 15);
        }
        updateBadgeAndList(items);
    }, (error) => {
        if (!useFallback && error?.code === "failed-precondition") {
            console.warn("Đang dùng chế độ fallback cho notifications (chưa có composite index).");
            startListeningNotifications(uid, true);
        } else {
            console.error("Lỗi lắng nghe thông báo:", error);
        }
    });
}

function initNotificationSystem() {
    bindNotificationUI();
    onAuthStateChanged(auth, (user) => {
        if (user) {
            currentUserUid = user.uid;
            startListeningNotifications(user.uid);
        } else {
            currentUserUid = null;
            if (unsubscribeNotifications) {
                unsubscribeNotifications();
                unsubscribeNotifications = null;
            }
            updateBadgeAndList([]);
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNotificationSystem);
} else {
    initNotificationSystem();
}
