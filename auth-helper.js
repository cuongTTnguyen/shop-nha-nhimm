import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { checkAndAutoCheckIn } from "./gamification-helper.js";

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

document.addEventListener('DOMContentLoaded', () => {
    onAuthStateChanged(auth, (user) => {
        const authBtn = document.getElementById('nav-auth-btn');
        const sidebarAuthBtn = document.getElementById('sidebar-auth-btn');

        if (user) {
            checkAndAutoCheckIn(user.uid, user.email || "");
            [authBtn, sidebarAuthBtn].forEach(btn => {
                if (btn) {
                    btn.innerHTML = '<i class="fas fa-user-circle"></i> Tài khoản của tôi';
                    btn.href = "tai-khoan.html";
                }
            });
        } else {
            if (authBtn) {
                authBtn.innerHTML = '<i class="fas fa-user-circle"></i> Đăng nhập';
                authBtn.href = "dang-nhap.html";
            }
            if (sidebarAuthBtn) {
                sidebarAuthBtn.innerHTML = '<i class="fas fa-user-circle"></i> Đăng nhập / Đăng ký';
                sidebarAuthBtn.href = "dang-nhap.html";
            }
        }
    });
});