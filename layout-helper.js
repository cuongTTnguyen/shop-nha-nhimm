function setupGlobalLayout() {
    // 0. NẠP FONT AWESOME NẾU TRANG CHƯA CÓ
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // 1. CHÈN CSS GIAO DIỆN CHUNG (HEADER, FOOTER, TÌM KIẾM, RƯƠNG QUÀ & DARK MODE)
    if (!document.getElementById('global-beautiful-styles')) {
        const style = document.createElement('style');
        style.id = 'global-beautiful-styles';
        style.innerHTML = `
            /* --- HEADER KÍNH MỜ --- */
            .index-header {
                position: fixed !important;
                top: 0; left: 0; width: 100%; height: 70px;
                z-index: 9999 !important;
                background: rgba(255, 255, 255, 0.85) !important;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                box-shadow: 0 4px 20px rgba(0,0,0,0.06) !important;
                border-bottom: 1px solid rgba(255,255,255,0.3);
                display: flex; justify-content: space-between; align-items: center;
                padding: 0 20px; box-sizing: border-box;
            }
            .header-nav { display: flex; align-items: center; gap: 15px; }
            .header-nav .nav-item {
                position: relative;
                color: #2c3e50 !important;
                font-family: 'Montserrat', sans-serif;
                font-weight: 700;
                padding: 5px 0;
                text-decoration: none;
                font-size: 14px;
            }
            .header-nav .nav-item::after {
                content: ''; position: absolute;
                width: 0; height: 3px; bottom: -2px; left: 0;
                background-color: #d35400;
                transition: width 0.3s ease; border-radius: 2px;
            }
            .header-nav .nav-item:hover::after { width: 100%; }
            .header-nav .nav-item:hover { color: #d35400 !important; }

            /* --- NÚT 3 GẠCH & ANIMATION NGÔI SAO 4 CÁNH (NHANH, GỌN, 2 CHIỀU) --- */
            .menu-btn {
                background: none; border: none; cursor: pointer;
                width: 44px; height: 44px; padding: 0;
                display: flex; flex-direction: column;
                justify-content: center; align-items: center;
                gap: 5px; position: relative; z-index: 10000;
                overflow: visible !important;
            }
            .menu-btn span {
                display: block;
                width: 24px; height: 3px;
                background: #4a6741; border-radius: 2px;
                position: relative;
                transform-origin: center center;
            }
            .menu-btn .menu-diamond-icon {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: none;
                opacity: 0;
                transform: scale(0);
            }
            .menu-btn .menu-diamond-icon svg {
                width: 26px;
                height: 26px;
                overflow: visible;
                filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.85));
            }
            .menu-btn .menu-diamond-icon .d-wing {
                transform-origin: 12px 12px;
            }

            /* === MỞ SIDEBAR (NHANH ~0.42s): 3 gạch gom vào -> sao 4 cánh hiện to dần === */
            .menu-btn.is-open span:nth-child(1) {
                animation: barOrbitIn1 0.28s cubic-bezier(0.36, 0, 0.2, 1) forwards;
            }
            .menu-btn.is-open span:nth-child(2) {
                animation: barOrbitIn2 0.28s cubic-bezier(0.36, 0, 0.2, 1) 0.03s forwards;
            }
            .menu-btn.is-open span:nth-child(3) {
                animation: barOrbitIn3 0.28s cubic-bezier(0.36, 0, 0.2, 1) 0.06s forwards;
            }
            .menu-btn.is-open .menu-diamond-icon {
                animation: diamondGrowIn 0.2s cubic-bezier(0.22, 1.35, 0.36, 1) 0.24s forwards;
            }

            @keyframes barOrbitIn1 {
                0%   { transform: translate(0, 0) rotate(0deg) scaleX(1); opacity: 1; }
                30%  { transform: translate(12px, -10px) rotate(90deg) scaleX(0.6); opacity: 0.95; }
                70%  { transform: translate(-10px, -6px) rotate(220deg) scaleX(0.4); opacity: 0.85; }
                100% { transform: translate(0, 8px) rotate(360deg) scaleX(0); opacity: 0; }
            }
            @keyframes barOrbitIn2 {
                0%   { transform: translate(0, 0) rotate(0deg) scaleX(1); opacity: 1; }
                30%  { transform: translate(14px, 10px) rotate(-90deg) scaleX(0.6); opacity: 0.95; }
                70%  { transform: translate(-10px, 6px) rotate(-220deg) scaleX(0.4); opacity: 0.85; }
                100% { transform: translate(0, 0) rotate(-360deg) scaleX(0); opacity: 0; }
            }
            @keyframes barOrbitIn3 {
                0%   { transform: translate(0, 0) rotate(0deg) scaleX(1); opacity: 1; }
                30%  { transform: translate(12px, -8px) rotate(90deg) scaleX(0.6); opacity: 0.95; }
                70%  { transform: translate(-10px, -8px) rotate(220deg) scaleX(0.4); opacity: 0.85; }
                100% { transform: translate(0, -8px) rotate(360deg) scaleX(0); opacity: 0; }
            }
            @keyframes diamondGrowIn {
                0%   { opacity: 0; transform: scale(0) rotate(-40deg); }
                70%  { opacity: 1; transform: scale(1.12) rotate(5deg); }
                100% { opacity: 1; transform: scale(1) rotate(0deg); }
            }

            /* === ĐÓNG SIDEBAR (NHANH ~0.34s): sao 4 cánh tách cánh -> chuyển lại 3 gạch === */
            .menu-btn.is-closing .menu-diamond-icon {
                opacity: 1;
                transform: scale(1);
                animation: diamondFadeOut 0.22s ease forwards;
            }
            .menu-btn.is-closing .d-wing-top {
                animation: wingSplitTop 0.22s cubic-bezier(0.32, 0, 0.2, 1) forwards;
            }
            .menu-btn.is-closing .d-wing-right {
                animation: wingSplitRight 0.22s cubic-bezier(0.32, 0, 0.2, 1) forwards;
            }
            .menu-btn.is-closing .d-wing-bottom {
                animation: wingSplitBottom 0.22s cubic-bezier(0.32, 0, 0.2, 1) forwards;
            }
            .menu-btn.is-closing .d-wing-left {
                animation: wingSplitLeft 0.22s cubic-bezier(0.32, 0, 0.2, 1) forwards;
            }
            .menu-btn.is-closing span:nth-child(1) {
                animation: barReform1 0.22s cubic-bezier(0.22, 1.25, 0.36, 1) 0.08s both;
            }
            .menu-btn.is-closing span:nth-child(2) {
                animation: barReform2 0.22s cubic-bezier(0.22, 1.25, 0.36, 1) 0.11s both;
            }
            .menu-btn.is-closing span:nth-child(3) {
                animation: barReform3 0.22s cubic-bezier(0.22, 1.25, 0.36, 1) 0.14s both;
            }

            @keyframes diamondFadeOut {
                0%   { opacity: 1; transform: scale(1); }
                100% { opacity: 0; transform: scale(0.75); }
            }
            @keyframes wingSplitTop {
                0%   { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { transform: translate(0, -10px) scaleX(2) scaleY(0.35); opacity: 0; }
            }
            @keyframes wingSplitRight {
                0%   { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { transform: translate(8px, 0) rotate(90deg) scaleX(1.5) scaleY(0.3); opacity: 0; }
            }
            @keyframes wingSplitBottom {
                0%   { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { transform: translate(0, 10px) scaleX(2) scaleY(0.35); opacity: 0; }
            }
            @keyframes wingSplitLeft {
                0%   { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { transform: translate(-8px, 0) rotate(-90deg) scaleX(1.5) scaleY(0.3); opacity: 0; }
            }
            @keyframes barReform1 {
                0%   { transform: translateY(-6px) scaleX(0.25); opacity: 0; }
                100% { transform: translateY(0) scaleX(1); opacity: 1; }
            }
            @keyframes barReform2 {
                0%   { transform: scaleX(0.2); opacity: 0; }
                100% { transform: scaleX(1); opacity: 1; }
            }
            @keyframes barReform3 {
                0%   { transform: translateY(6px) scaleX(0.25); opacity: 0; }
                100% { transform: translateY(0) scaleX(1); opacity: 1; }
            }

            .settings-btn {
                background: none; border: none; cursor: pointer; font-size: 18px; color: #4a6741;
                padding: 5px 8px; display: inline-flex; align-items: center; justify-content: center;
                text-decoration: none; transition: 0.3s;
            }
            .settings-btn:hover { transform: rotate(45deg) scale(1.1); color: #d35400; }

            /* --- BỐ CỤC THANH BÊN (SIDEBAR): ẨN HOÀN TOÀN MẶC ĐỊNH + ANIMATION TRƯỢT MƯỢT --- */
            .left-sidebar {
                position: fixed !important;
                top: 70px !important;
                left: 0 !important;
                height: calc(100vh - 70px) !important;
                height: calc(100dvh - 70px) !important;
                max-height: calc(100dvh - 70px) !important;
                display: flex !important;
                flex-direction: column !important;
                overflow: hidden !important;
                box-sizing: border-box !important;
                z-index: 9998 !important;
                /* Ẩn hoàn toàn khi chưa mở */
                transform: translateX(-105%) !important;
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                            opacity 0.22s ease,
                            visibility 0s linear 0.28s !important;
            }
            .left-sidebar.open {
                transform: translateX(0) !important;
                opacity: 1 !important;
                visibility: visible !important;
                pointer-events: auto !important;
                transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                            opacity 0.22s ease,
                            visibility 0s linear 0s !important;
            }
            #sidebar-overlay {
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: opacity 0.25s ease, visibility 0s linear 0.25s;
            }
            #sidebar-overlay.active {
                opacity: 1;
                visibility: visible;
                pointer-events: auto;
                transition: opacity 0.25s ease, visibility 0s linear 0s;
            }
            .left-sidebar .sidebar-nav {
                flex: 1 1 auto !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
                -webkit-overflow-scrolling: touch;
                margin: 0 !important;
                padding: 10px 0 24px 0 !important;
                list-style: none !important;
                box-sizing: border-box !important;
            }
            .left-sidebar .sidebar-nav > li {
                margin: 0 !important;
                padding: 0 !important;
            }
            .left-sidebar .sidebar-nav > li > a,
            .left-sidebar .sidebar-nav .submenu-header {
                padding: 10px 16px !important;
                line-height: 1.35 !important;
                display: flex !important;
                align-items: center !important;
                gap: 8px !important;
                box-sizing: border-box !important;
            }
            .left-sidebar .sidebar-nav .submenu-header {
                justify-content: space-between !important;
            }
            .left-sidebar .sidebar-nav .submenu-header .submenu-label {
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }
            .left-sidebar .sidebar-nav .submenu {
                margin: 0 !important;
                padding: 0 !important;
                list-style: none !important;
            }
            .left-sidebar .sidebar-nav .submenu li a {
                padding: 8px 16px 8px 34px !important;
                line-height: 1.3 !important;
                display: block !important;
                box-sizing: border-box !important;
            }
            .left-sidebar .sidebar-nav::-webkit-scrollbar {
                width: 5px;
            }
            .left-sidebar .sidebar-nav::-webkit-scrollbar-thumb {
                background: rgba(127, 140, 141, 0.35);
                border-radius: 4px;
            }
            .left-sidebar .sidebar-nav::-webkit-scrollbar-track {
                background: transparent;
            }

            /* --- HỆ THỐNG THÔNG BÁO (NOTIFICATION BELL & DROPDOWN) --- */
            .notif-wrapper {
                position: relative;
                display: inline-flex;
                align-items: center;
            }
            .notif-bell-btn {
                background: none; border: none; cursor: pointer;
                font-size: 18px; color: #4a6741;
                padding: 5px 8px; position: relative;
                display: inline-flex; align-items: center; justify-content: center;
                transition: color 0.2s ease, transform 0.2s ease;
            }
            .notif-bell-btn:hover { color: #d35400; transform: scale(1.08); }
            #notif-badge {
                position: absolute; top: 0; right: 0;
                min-width: 17px; height: 17px; padding: 0 4px;
                background: #e74c3c; color: #fff;
                font-size: 10px; font-weight: 800; line-height: 17px;
                border-radius: 999px; border: 1.5px solid #fff;
                display: none; align-items: center; justify-content: center;
                box-sizing: border-box; pointer-events: none;
            }
            .notif-dropdown {
                display: none;
                position: absolute; top: calc(100% + 12px); right: -10px;
                width: 340px; max-width: calc(100vw - 20px);
                background: #ffffff; border: 1px solid #e0d9c5;
                border-radius: 14px; box-shadow: 0 12px 32px rgba(0,0,0,0.16);
                z-index: 10010; overflow: hidden;
                text-align: left;
            }
            .notif-dropdown.open { display: block; }
            .notif-header {
                display: flex; align-items: center; justify-content: space-between;
                padding: 12px 14px; background: #fdfaf3;
                border-bottom: 1px solid #e0d9c5;
            }
            .notif-header-title {
                font-size: 14px; font-weight: 800; color: #2c3e50;
                display: flex; align-items: center; gap: 6px;
            }
            .notif-mark-all-btn {
                background: none; border: none; color: #4a6741;
                font-size: 12px; font-weight: 700; cursor: pointer;
                padding: 4px 6px; border-radius: 6px;
                display: none; align-items: center; gap: 4px;
            }
            .notif-mark-all-btn:hover { background: rgba(74, 103, 65, 0.12); color: #d35400; }
            .notif-list {
                max-height: 380px; overflow-y: auto;
            }
            .notif-item {
                display: flex; align-items: flex-start; gap: 10px;
                padding: 11px 14px; border-bottom: 1px dashed #ece6d8;
                cursor: pointer; transition: background 0.2s ease;
                position: relative;
            }
            .notif-item:last-child { border-bottom: none; }
            .notif-item.is-unread { background: #fffaf0; }
            .notif-item.is-read { opacity: 0.68; }
            .notif-item:hover { background: #f4f1ea; opacity: 1; }
            .notif-item-icon {
                width: 34px; height: 34px; border-radius: 50%;
                background: #f4f1ea; display: flex; align-items: center; justify-content: center;
                font-size: 15px; flex-shrink: 0; margin-top: 2px;
            }
            .notif-item-body { flex: 1; min-width: 0; }
            .notif-item-title {
                font-size: 13px; font-weight: 700; color: #2c3e50;
                margin-bottom: 2px; line-height: 1.35;
            }
            .notif-item-msg {
                font-size: 12px; color: #555; line-height: 1.4;
                word-break: break-word;
            }
            .notif-item-time { font-size: 11px; color: #888; margin-top: 4px; }
            .notif-unread-dot {
                width: 8px; height: 8px; border-radius: 50%;
                background: #d35400; flex-shrink: 0; margin-top: 6px;
            }
            .notif-empty {
                padding: 26px 16px; text-align: center;
                font-size: 13px; color: #7f8c8d;
            }
            .notif-empty a { color: #d35400; font-weight: 700; text-decoration: none; }

            @media (max-width: 1050px) {
                .header-nav .nav-item { display: none !important; }
            }
            @media (max-width: 600px) {
                .index-header { padding: 0 10px !important; }
                .header-left { width: 44px !important; }
                .header-right { min-width: auto !important; width: auto !important; }
                .header-nav { gap: 4px !important; margin-right: 0 !important; }
                .header-center img { height: 34px !important; }
                .search-btn, .settings-btn, .cart-icon-container, .notif-bell-btn { padding: 6px !important; margin-left: 2px !important; font-size: 17px !important; }
                .notif-dropdown {
                    position: fixed; top: 68px; left: 10px; right: 10px;
                    width: auto; max-width: none;
                }
            }

            body { padding-top: 70px; transition: background-color 0.3s ease, color 0.3s ease; }

            /* --- CỠ CHỮ & HIỆU ỨNG PHÍM BẤM --- */
            html.fs-small { font-size: 90%; }
            html.fs-large { font-size: 114%; }

            body.btn-fx-enabled button,
            body.btn-fx-enabled .btn-channel,
            body.btn-fx-enabled .filter-btn,
            body.btn-fx-enabled .btn-buy {
                position: relative;
                overflow: hidden;
                transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, background-color 0.2s ease;
            }
            body.btn-fx-enabled .menu-btn {
                overflow: visible !important;
            }
            body.btn-fx-enabled button:active,
            body.btn-fx-enabled .btn-channel:active,
            body.btn-fx-enabled .filter-btn:active { transform: scale(0.95); }

            .wood-ripple {
                position: absolute; border-radius: 50%;
                background: rgba(255, 255, 255, 0.42);
                transform: scale(0);
                animation: wood-ripple-anim 0.55s ease-out forwards;
                pointer-events: none;
            }
            @keyframes wood-ripple-anim { to { transform: scale(4); opacity: 0; } }

            /* --- RƯƠNG KHO BÁU SĂN GIFTCODE --- */
            #mystery-gift-chest {
                position: fixed; bottom: 22px; left: 18px; z-index: 9995;
                width: 54px; height: 54px; border-radius: 50%;
                background: linear-gradient(135deg, #f39c12, #d35400);
                color: #fff; border: 2px solid #fff3cd;
                box-shadow: 0 6px 20px rgba(211, 84, 0, 0.45);
                cursor: pointer; display: flex; align-items: center; justify-content: center;
                font-size: 23px; animation: chest-bounce 2.2s infinite ease-in-out;
            }
            #mystery-gift-chest::after {
                content: 'QUÀ!'; position: absolute; top: -8px; right: -6px;
                background: #e74c3c; color: #fff; font-size: 9px; font-weight: 800;
                padding: 2px 5px; border-radius: 8px; border: 1px solid #fff;
            }
            @keyframes chest-bounce {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                40% { transform: translateY(-7px) rotate(-6deg); }
                60% { transform: translateY(-4px) rotate(6deg); }
            }
            #mystery-gift-modal {
                display: none; position: fixed; inset: 0;
                background: rgba(0, 0, 0, 0.65); backdrop-filter: blur(4px);
                z-index: 10005; align-items: center; justify-content: center; padding: 16px;
            }
            .gift-modal-card {
                background: #fff; border: 2px solid #f1c40f; border-radius: 18px;
                padding: 26px 22px; max-width: 390px; width: 100%; text-align: center;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3); position: relative;
            }
            .gift-close-btn {
                position: absolute; top: 12px; right: 14px; background: none;
                border: none; font-size: 22px; color: #888; cursor: pointer;
            }
            .gift-code-pill {
                background: #fdfaf3; border: 2px dashed #d35400; color: #d35400;
                font-family: monospace; font-size: 22px; font-weight: 900;
                letter-spacing: 2px; padding: 12px 16px; border-radius: 10px;
                margin: 14px 0; user-select: all;
            }
            .gift-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
            .gift-actions button, .gift-actions a {
                flex: 1; padding: 11px 14px; color: #fff; border: none; border-radius: 10px;
                font-weight: bold; cursor: pointer; text-decoration: none;
                display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-size: 13px;
            }

            /* --- THANH TÌM KIẾM GỢI Ý TOÀN CỤC --- */
            #search-bar-container {
                position: fixed; top: 70px; left: 0; width: 100%;
                background: #ffffff; padding: 15px 20px;
                display: flex; flex-direction: column; align-items: center;
                box-shadow: 0 8px 25px rgba(0,0,0,0.12); z-index: 9990; box-sizing: border-box;
            }
            #search-bar-container.search-bar-hidden { display: none !important; }
            .global-search-row { width: 100%; max-width: 560px; display: flex; gap: 10px; }
            .global-search-row input {
                flex: 1; padding: 10px 16px; border: 2px solid #4a6741;
                border-radius: 25px; outline: none; font-size: 14px; font-family: inherit;
            }
            .global-search-row button {
                padding: 9px 20px; background: #4a6741; color: #fff;
                border: none; border-radius: 25px; cursor: pointer; font-weight: bold;
            }
            #global-search-results {
                width: 100%; max-width: 560px; max-height: 360px; overflow-y: auto;
                margin-top: 10px; background: #fdfaf3; border: 1px solid #e0d9c5;
                border-radius: 12px; display: none; box-shadow: 0 6px 20px rgba(0,0,0,0.08);
            }
            .gs-group-title {
                font-size: 11px; font-weight: 800; text-transform: uppercase; color: #4a6741;
                padding: 8px 14px 4px 14px; background: #f4f1ea; border-bottom: 1px solid #e0d9c5;
            }
            .gs-item {
                display: flex; align-items: center; gap: 12px; padding: 10px 14px;
                text-decoration: none; color: #2c3e50; border-bottom: 1px dashed #e0d9c5; transition: background 0.2s;
            }
            .gs-item:last-child { border-bottom: none; }
            .gs-item:hover { background: #fff3e0; }
            .gs-item img, .gs-item-icon {
                width: 38px; height: 38px; border-radius: 6px; flex-shrink: 0;
            }
            .gs-item img { object-fit: contain; background: #fff; border: 1px solid #eee; }
            .gs-item-icon {
                background: #edf3eb; color: #4a6741; display: flex; align-items: center; justify-content: center;
            }
            .gs-item-info { flex: 1; min-width: 0; }
            .gs-item-title { font-weight: bold; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .gs-item-sub { font-size: 12px; color: #7f8c8d; }
            .gs-empty { padding: 15px; text-align: center; font-size: 13px; color: #888; }

            /* --- FOOTER --- */
            .main-footer {
                background: #1a252f !important; color: #ecf0f1 !important;
                padding: 60px 20px 20px 20px !important; margin-top: 60px;
                font-family: 'Montserrat', sans-serif; position: relative; z-index: 10;
            }
            .footer-container {
                display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 40px; max-width: 1200px; margin: 0 auto;
            }
            .footer-column h3 {
                color: #f1c40f; font-size: 18px; border-bottom: 2px solid #4a6741;
                padding-bottom: 12px; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 1px;
            }
            .footer-links { list-style: none; padding: 0; margin: 0; }
            .footer-links li { margin-bottom: 15px; }
            .footer-links a {
                color: #bdc3c7; text-decoration: none; transition: all 0.3s ease;
                display: flex; align-items: center; gap: 10px; font-size: 14px;
            }
            .footer-links a i { font-size: 18px; width: 20px; text-align: center; }
            .footer-links a:hover { color: #f1c40f; transform: translateX(8px); }
            .footer-bottom {
                text-align: center; padding-top: 30px; margin-top: 40px;
                border-top: 1px solid #34495e; color: #7f8c8d; font-size: 13px;
            }

            /* --- CHẾ ĐỘ RỪNG ĐÊM (DARK MODE) --- */
            body.dark-theme { background-color: #121b16 !important; color: #ecf0f1 !important; background-image: none !important; }
            body.dark-theme .index-header { background: rgba(18, 27, 22, 0.95) !important; border-bottom: 1px solid #2c3e50 !important; }
            body.dark-theme .header-nav .nav-item,
            body.dark-theme .cart-icon-container,
            body.dark-theme .search-btn,
            body.dark-theme .settings-btn,
            body.dark-theme .notif-bell-btn { color: #ecf0f1 !important; }
            body.dark-theme .header-nav .nav-item:hover,
            body.dark-theme .cart-icon-container:hover,
            body.dark-theme .search-btn:hover,
            body.dark-theme .settings-btn:hover,
            body.dark-theme .notif-bell-btn:hover { color: #f1c40f !important; }
            body.dark-theme #notif-badge { border-color: #121b16 !important; }
            body.dark-theme .notif-dropdown {
                background: #1a252f !important; border-color: #2c3e50 !important;
                box-shadow: 0 12px 32px rgba(0,0,0,0.6) !important;
            }
            body.dark-theme .notif-header { background: #121b16 !important; border-bottom-color: #2c3e50 !important; }
            body.dark-theme .notif-header-title, body.dark-theme .notif-item-title { color: #f1c40f !important; }
            body.dark-theme .notif-mark-all-btn { color: #dce4ec !important; }
            body.dark-theme .notif-mark-all-btn:hover { background: #23313d !important; color: #f1c40f !important; }
            body.dark-theme .notif-item { border-bottom-color: #2c3e50 !important; }
            body.dark-theme .notif-item.is-unread { background: #23313d !important; }
            body.dark-theme .notif-item:hover { background: #2a3b49 !important; }
            body.dark-theme .notif-item-icon { background: #121b16 !important; }
            body.dark-theme .notif-item-msg { color: #dce4ec !important; }
            body.dark-theme .notif-item-time, body.dark-theme .notif-empty { color: #95a5a6 !important; }
            body.dark-theme .menu-btn span { background-color: #ecf0f1 !important; }

            body.dark-theme .faction-frame, body.dark-theme .tasks-section, body.dark-theme .wheel-section,
            body.dark-theme .admin-container, body.dark-theme .cart-section, body.dark-theme .checkout-section,
            body.dark-theme .account-sidebar, body.dark-theme .order-history-section, body.dark-theme .filter-section,
            body.dark-theme .player-card, body.dark-theme .product-card, body.dark-theme .modal-content,
            body.dark-theme .review-card, body.dark-theme .review-form-box, body.dark-theme .stat-bar-bg,
            body.dark-theme .form-section, body.dark-theme .shipping-note-box, body.dark-theme .rules-content,
            body.dark-theme .rules-toc, body.dark-theme .auth-container, body.dark-theme .order-card,
            body.dark-theme .legend-container, body.dark-theme .tabs-header, body.dark-theme .custom-alert-box,
            body.dark-theme .popup-box, body.dark-theme .components-detail-box, body.dark-theme #global-search-results,
            body.dark-theme .gift-modal-card {
                background: #1a252f !important; border-color: #2c3e50 !important; box-shadow: 0 5px 15px rgba(0,0,0,0.5) !important; color: #ecf0f1 !important;
            }
            body.dark-theme .gift-modal-card { border-color: #f1c40f !important; }
            body.dark-theme .gift-code-pill { background: #121b16 !important; color: #f1c40f !important; border-color: #f1c40f !important; }
            body.dark-theme .gs-group-title { background: #121b16 !important; color: #f1c40f !important; border-color: #2c3e50 !important; }
            body.dark-theme .gs-item { color: #ecf0f1 !important; border-color: #2c3e50 !important; }
            body.dark-theme .gs-item:hover { background: #23313d !important; }

            body.dark-theme h1, body.dark-theme h2, body.dark-theme h3, body.dark-theme h4,
            body.dark-theme .main-title, body.dark-theme .section-title, body.dark-theme .p-name,
            body.dark-theme .r-name, body.dark-theme .task-info h4, body.dark-theme .cart-item-title,
            body.dark-theme .rule-block h3, body.dark-theme .rules-toc h4, body.dark-theme .reach-header,
            body.dark-theme .note-title, body.dark-theme .comp-item h4, body.dark-theme .hl-content h3 { color: #f1c40f !important; }

            body.dark-theme p, body.dark-theme li, body.dark-theme label, body.dark-theme .sub-title,
            body.dark-theme .p-info, body.dark-theme .note-item, body.dark-theme .r-text,
            body.dark-theme .author-info, body.dark-theme .stat-label, body.dark-theme .breadcrumb,
            body.dark-theme .cart-item-variant, body.dark-theme .breakdown-row, body.dark-theme .total-row,
            body.dark-theme .account-email, body.dark-theme .order-id, body.dark-theme .legend-text,
            body.dark-theme .faction-slogan, body.dark-theme .comp-item ul { color: #dce4ec !important; }

            body.dark-theme strong, body.dark-theme b, body.dark-theme #subtotal-amount,
            body.dark-theme #shipping-amount, body.dark-theme .breadcrumb strong { color: #ffffff !important; }

            body.dark-theme .cart-item, body.dark-theme .rule-block, body.dark-theme .author-row,
            body.dark-theme .order-header, body.dark-theme .order-footer, body.dark-theme .price-breakdown,
            body.dark-theme .total-row, body.dark-theme .rules-toc nav a { border-color: #34495e !important; }
            body.dark-theme .rules-toc nav a { color: #bdc3c7 !important; }
            body.dark-theme .rules-toc nav a:hover { color: #f1c40f !important; }

            body.dark-theme .qty-controls, body.dark-theme .allocation-box, body.dark-theme .task-item,
            body.dark-theme .voucher-box, body.dark-theme .p-note, body.dark-theme .advanced-fields,
            body.dark-theme #review-login-prompt, body.dark-theme .admin-note-box,
            body.dark-theme .time-tags-container label, body.dark-theme .region-btn,
            body.dark-theme .filter-btn, body.dark-theme .variant-btn, body.dark-theme .lang-btn,
            body.dark-theme .components-toggle-btn, body.dark-theme .btn-channel {
                background: #23313d !important; border-color: #34495e !important; color: #ecf0f1 !important;
            }
            body.dark-theme .qty-controls button, body.dark-theme .btn-channel i { color: #f1c40f !important; }
            body.dark-theme .filter-btn.active, body.dark-theme .region-btn.active,
            body.dark-theme .variant-btn.active, body.dark-theme .lang-btn.active {
                background: #4a6741 !important; color: #ffffff !important; border-color: #f1c40f !important;
            }

            body.dark-theme .prize-alloc-row, body.dark-theme .voucher-item { background: #1a252f !important; border-color: #2c3e50 !important; color: #f1c40f !important; }
            body.dark-theme .voucher-item.selected { background: #d35400 !important; color: #ffffff !important; }
            body.dark-theme .btn-alloc { background: #2c3e50 !important; color: #ecf0f1 !important; border-color: #34495e !important; }

            body.dark-theme .tab-btn { color: #bdc3c7 !important; }
            body.dark-theme .tab-btn.active { background: #23313d !important; color: #f1c40f !important; border-bottom-color: #f1c40f !important; }
            body.dark-theme .tab-content { background: radial-gradient(circle, #1e2b37 0%, #121b16 100%) !important; }

            body.dark-theme .input-group input, body.dark-theme .form-group input, body.dark-theme .form-group textarea,
            body.dark-theme .form-group select, body.dark-theme .search-wrapper input,
            body.dark-theme .review-textarea, body.dark-theme .search-task-box input,
            body.dark-theme .filter-controls select, body.dark-theme .global-search-row input {
                background: #121b16 !important; color: #f1c40f !important; border-color: #34495e !important;
            }

            body.dark-theme .left-sidebar, body.dark-theme #search-bar-container { background: #1a252f !important; color: #ecf0f1 !important; border-right: 1px solid #34495e; }
            body.dark-theme .submenu { background: #121b16 !important; }
            body.dark-theme .sidebar-nav a, body.dark-theme .submenu-header { color: #ecf0f1 !important; }
            body.dark-theme .sidebar-nav a:hover, body.dark-theme .submenu-header:hover { background: #2c3e50 !important; color: #f1c40f !important; }

            body.dark-theme .wheel-section { border-color: #f1c40f !important; }
            body.dark-theme .btn-more { background: #1a252f !important; border-color: #f1c40f !important; color: #f1c40f !important; }
            body.dark-theme .hl-image-wrapper { background: radial-gradient(circle, #2c3e50 0%, #1a252f 100%) !important; }
            body.dark-theme .lock-screen { background: rgba(26, 37, 47, 0.95) !important; }
            body.dark-theme .empty-cart, body.dark-theme .no-reviews, body.dark-theme .no-orders { color: #95a5a6 !important; }

            /* --- HIỆU ỨNG LÁ RƠI --- */
            #woodland-env-container {
                position: fixed; inset: 0; pointer-events: none; z-index: 9998; overflow: hidden;
            }
            .woodland-leaf-wrapper {
                position: absolute; top: -10%; user-select: none;
                animation: leaf-fall linear infinite;
                transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
            }
            .woodland-leaf {
                display: inline-block; animation: leaf-sway ease-in-out infinite alternate;
                filter: drop-shadow(0px 2px 3px rgba(0,0,0,0.15));
            }
            @keyframes leaf-fall { 0% { top: -10%; } 100% { top: 110%; } }
            @keyframes leaf-sway { 0% { transform: translateX(-30px) rotate(-15deg); } 100% { transform: translateX(30px) rotate(45deg); } }
        `;
        document.head.appendChild(style);
    }

    // 2. GẮN HEADER, SIDEBAR, FOOTER
    const headerEl = document.getElementById('global-header');
    if (headerEl) {
        headerEl.innerHTML = `
            <div class="header-left">
                <button class="menu-btn" onclick="window.toggleSidebarMenu()" aria-label="Menu">
                    <span></span><span></span><span></span>
                    <div class="menu-diamond-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path class="d-wing d-wing-top" d="M9.2 9.2 L12 2 L14.8 9.2" />
                            <path class="d-wing d-wing-right" d="M14.8 9.2 L22 12 L14.8 14.8" />
                            <path class="d-wing d-wing-bottom" d="M14.8 14.8 L12 22 L9.2 14.8" />
                            <path class="d-wing d-wing-left" d="M9.2 14.8 L2 12 L9.2 9.2" />
                        </svg>
                    </div>
                </button>
            </div>
            <div class="header-center">
                <a href="index.html">
                    <img src="images/logo.png" alt="ROOT VN" style="height: 42px; vertical-align: middle;" onerror="this.style.display='none'">
                </a>
            </div>
            <div class="header-right">
                <nav class="header-nav">
                    <a href="index.html" class="nav-item">Trang chủ</a>
                    <a href="tong-hop-phe.html" class="nav-item">Tổng hợp phe</a>
                    <a href="san-pham.html" class="nav-item">ShopNhaNhimm</a>
                    <a href="set-keo.html" class="nav-item" style="color:#d35400;"><i class="fas fa-handshake"></i> Set Kèo</a>
                    <a href="cai-dat.html" class="settings-btn" title="Cài đặt chung"><i class="fas fa-cog"></i></a>
                    <div id="notif-wrapper" class="notif-wrapper">
                        <button type="button" id="notif-bell-btn" class="notif-bell-btn" title="Thông báo" aria-label="Thông báo">
                            <i class="fas fa-bell"></i>
                            <span id="notif-badge">0</span>
                        </button>
                        <div id="notif-dropdown" class="notif-dropdown" role="menu">
                            <div class="notif-header">
                                <span class="notif-header-title"><i class="fas fa-bell"></i> Thông báo</span>
                                <button type="button" id="notif-mark-all-btn" class="notif-mark-all-btn">
                                    <i class="fas fa-check-double"></i> Đánh dấu tất cả đã đọc
                                </button>
                            </div>
                            <div id="notif-list" class="notif-list">
                                <div class="notif-empty">Đang tải thông báo...</div>
                            </div>
                        </div>
                    </div>
                    <button class="search-btn" onclick="window.toggleSearch()" style="background:none; border:none; font-size:18px; color:#4a6741; cursor:pointer;" title="Tìm kiếm">
                        <i class="fas fa-search"></i>
                    </button>
                    <div class="cart-icon-container" onclick="window.location.href='gio-hang.html'" style="color: #2c3e50; font-size:18px; cursor:pointer; position:relative; margin-left:6px;">
                        <i class="fas fa-shopping-cart cart-icon"></i>
                        <span id="cart-count" style="position:absolute; top:-8px; right:-10px; background:#ff4757; color:white; font-size:10px; padding:2px 6px; border-radius:10px; font-weight:bold;">0</span>
                    </div>
                </nav>
            </div>
        `;
    }

    const sidebarEl = document.getElementById('left-sidebar');
    if (sidebarEl) {
        // Đảm bảo luôn ẩn hoàn toàn khi mới tải trang
        sidebarEl.classList.remove('open');
        const overlayInit = document.getElementById('sidebar-overlay');
        if (overlayInit) overlayInit.classList.remove('active');

        sidebarEl.innerHTML = `
            <ul class="sidebar-nav">
                <li><a href="index.html">🏠 Trang chủ</a></li>
                <li><a href="tong-hop-phe.html">🐾 Tổng hợp phe</a></li>
                <li><a href="san-pham.html">🛒 Mua sắm</a></li>
                <li><a href="set-keo.html" style="color:#d35400; font-weight:bold;">🤝 Tìm người chơi (Set Kèo)</a></li>
                <li class="has-submenu">
                    <div class="submenu-header" onclick="window.toggleSubmenu(this)"><span class="submenu-label">🎲 Công cụ Boardgame</span> <span class="arrow">▼</span></div>
                    <ul class="submenu">
                        <li><a href="cong-cu.html?tab=dice">· Đổ xúc xắc</a></li>
                        <li><a href="cong-cu.html?tab=first">· Chọn người đi đầu</a></li>
                        <li><a href="setup.html">· Setup bàn chơi</a></li>
                    </ul>
                </li>
                <li><a href="quiz.html">❓ Quiz về FAQ</a></li>
                <li class="has-submenu">
                    <div class="submenu-header" onclick="window.toggleSubmenu(this)"><span class="submenu-label">📜 Luật chơi</span> <span class="arrow">▼</span></div>
                    <ul class="submenu">
                        <li><a href="luat-choi-root.html">· Luật chơi ROOT</a></li>
                        <li><a href="luat-choi-fort.html">· Luật chơi Fort</a></li>
                        <li><a href="luat-choi-arcs.html">· Luật chơi Arcs</a></li>
                    </ul>
                </li>
                <li><a href="thong-tin.html">💬 Hỏi đáp &amp; FAQ</a></li>
                <li><a href="vong-quay.html">🎡 Vòng quay may mắn</a></li>
                <li><a href="cai-dat.html">⚙️ Cài đặt chung</a></li>
                <li><a href="ung-ho.html">🎁 Donate</a></li>
                <li style="margin-top:12px; border-top:1px dashed #ccc; padding-top:8px;">
                    <a href="dang-nhap.html" id="nav-auth-btn" style="color:#4a6741; font-weight:bold;"><i class="fas fa-user-circle"></i> Đăng nhập</a>
                </li>
            </ul>
        `;
    }

    const footerEl = document.getElementById('global-footer');
    if (footerEl) {
        footerEl.innerHTML = `
            <div class="footer-container">
                <div class="footer-column">
                    <h3>Về ROOT Việt Nam</h3>
                    <p style="font-size: 14px; line-height: 1.6; color: #bdc3c7;">
                        Cộng đồng chia sẻ đam mê, luật chơi, dịch thuật và cung cấp các sản phẩm Boardgame ROOT chất lượng cao tại Việt Nam.
                    </p>
                </div>
                <div class="footer-column">
                    <h3>Liên Kết Nhanh</h3>
                    <ul class="footer-links">
                        <li><a href="tong-hop-phe.html"><i class="fas fa-paw"></i> Tổng hợp Phe phái</a></li>
                        <li><a href="san-pham.html"><i class="fas fa-store"></i> Cửa hàng ShopNhaNhimm</a></li>
                        <li><a href="luat-choi-root.html"><i class="fas fa-book"></i> Luật chơi ROOT Tiếng Việt</a></li>
                        <li><a href="cai-dat.html"><i class="fas fa-cog"></i> Cài đặt giao diện &amp; âm thanh</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Kết Nối Cộng Đồng</h3>
                    <ul class="footer-links">
                        <li><a href="https://www.facebook.com/groups/rootvietnam" target="_blank" rel="noopener"><i class="fab fa-facebook"></i> Group Facebook ROOT VN</a></li>
                        <li><a href="https://zalo.me/0375772302" target="_blank" rel="noopener"><i class="fas fa-comment-dots"></i> Liên hệ Zalo Admin</a></li>
                        <li><a href="ung-ho.html"><i class="fas fa-heart"></i> Ủng hộ dự án dịch thuật</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                &copy; 2026 ROOT Việt Nam · Xây dựng bởi cộng đồng yêu thích Woodland.
            </div>
        `;
    }

    // 3. CẬP NHẬT GIỎ HÀNG & ĐIỀU KHIỂN SIDEBAR (3 GẠCH -> SAO 4 CÁNH -> MỞ SIDEBAR, BẤM LẠI -> ĐÓNG)
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const countEl = document.getElementById('cart-count');
        if (countEl) countEl.innerText = cart.reduce((sum, item) => sum + (item.soLuong || 0), 0);
    } catch (e) { }

    let menuAnimTimer = null;
    let sidebarOpenTimer = null;
    let isSidebarOpen = false;

    window.toggleSidebarMenu = function () {
        const sidebar = document.getElementById('left-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const menuBtn = document.querySelector('.menu-btn');
        if (!sidebar || !overlay) return;

        if (menuAnimTimer) {
            clearTimeout(menuAnimTimer);
            menuAnimTimer = null;
        }
        if (sidebarOpenTimer) {
            clearTimeout(sidebarOpenTimer);
            sidebarOpenTimer = null;
        }

        if (!isSidebarOpen) {
            isSidebarOpen = true;
            // Đổi 3 gạch thành sao 4 cánh trước
            if (menuBtn) {
                menuBtn.classList.remove('is-closing');
                void menuBtn.offsetWidth;
                menuBtn.classList.add('is-open');
            }
            // Sau khi sao 4 cánh hiện ra thì mới trượt mở sidebar
            sidebarOpenTimer = setTimeout(() => {
                sidebar.classList.add('open');
                overlay.classList.add('active');
            }, 260);
        } else {
            isSidebarOpen = false;
            // Ẩn sidebar ngay với animation trượt mượt
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            // Tách sao 4 cánh thành 3 gạch
            if (menuBtn) {
                menuBtn.classList.remove('is-open');
                void menuBtn.offsetWidth;
                menuBtn.classList.add('is-closing');
                menuAnimTimer = setTimeout(() => {
                    menuBtn.classList.remove('is-closing');
                }, 400);
            }
        }
    };

    if (typeof window.toggleSubmenu !== 'function') {
        window.toggleSubmenu = function (el) {
            el?.parentElement?.classList.toggle('open');
        };
    }

    // 4. ĐỒNG BỘ CÀI ĐẶT GIAO DIỆN (DARK MODE, CỠ CHỮ, HIỆU ỨNG NÚT)
    const isSavedDark = localStorage.getItem('theme') === 'dark';
    document.documentElement.classList.toggle('dark-theme', isSavedDark);
    document.body.classList.toggle('dark-theme', isSavedDark);

    const savedFontSize = localStorage.getItem('rootvn_font_size') || 'normal';
    document.documentElement.classList.remove('fs-small', 'fs-large');
    if (savedFontSize === 'small') document.documentElement.classList.add('fs-small');
    if (savedFontSize === 'large') document.documentElement.classList.add('fs-large');

    document.body.classList.toggle('btn-fx-enabled', localStorage.getItem('rootvn_btn_fx') !== 'off');

    // 5. ÂM THANH GÕ GỖ & HIỆU ỨNG GỢN SÓNG KHI BẤM NÚT
    let audioCtx = null;
    window.playWoodClickSfx = function () {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!audioCtx) audioCtx = new Ctx();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(520, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.045);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.055);
        } catch (e) { }
    };

    if (!window._woodRippleBound) {
        window._woodRippleBound = true;
        document.addEventListener('click', (e) => {
            const target = e.target.closest('button, .btn-channel, .filter-btn, .btn-buy');
            if (!target) return;

            if (localStorage.getItem('rootvn_sfx') === 'on') window.playWoodClickSfx();

            if (document.body.classList.contains('btn-fx-enabled') && !target.classList.contains('menu-btn')) {
                const rect = target.getBoundingClientRect();
                const ripple = document.createElement('span');
                ripple.className = 'wood-ripple';
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                target.appendChild(ripple);
                setTimeout(() => ripple.remove(), 580);
            }
        });
    }

    // 6. TRÌNH PHÁT NHẠC NỀN TỪ THƯ MỤC audio/
    let bgmAudio = null;
    window.syncWoodlandBgm = function (tryPlayNow = false, onErrorCallback = null) {
        const isOn = localStorage.getItem('rootvn_bgm') === 'on';
        const track = localStorage.getItem('rootvn_bgm_track') || 'audio/woodland.mp3';
        const vol = Math.min(1, Math.max(0, (parseInt(localStorage.getItem('rootvn_bgm_vol') || '40', 10)) / 100));

        if (!isOn) {
            if (bgmAudio) bgmAudio.pause();
            return;
        }
        if (!bgmAudio) {
            bgmAudio = new Audio(track);
            bgmAudio.loop = true;
            bgmAudio.onerror = () => {
                if (typeof onErrorCallback === 'function') onErrorCallback(track);
            };
        } else if (!bgmAudio.src.endsWith(track)) {
            bgmAudio.src = track;
        }
        bgmAudio.volume = vol;
        if (tryPlayNow) {
            bgmAudio.play().catch((err) => {
                if (err && err.name !== 'NotAllowedError' && typeof onErrorCallback === 'function') {
                    onErrorCallback(track);
                }
            });
        }
    };

    if (localStorage.getItem('rootvn_bgm') === 'on') {
        const startBgmOnce = () => {
            window.syncWoodlandBgm(true);
            document.removeEventListener('click', startBgmOnce);
        };
        document.addEventListener('click', startBgmOnce);
    }

    // 7. HIỆU ỨNG LÁ RƠI NÉ CHUỘT
    window.applyWoodlandLeaves = function (enabled) {
        const existing = document.getElementById('woodland-env-container');
        if (!enabled) {
            if (existing) existing.remove();
            return;
        }
        if (existing) return;

        const envContainer = document.createElement('div');
        envContainer.id = 'woodland-env-container';
        document.body.appendChild(envContainer);

        const leaves = ['🍂', '🍃', '🍁'];
        for (let i = 0; i < 6; i++) {
            const wrapper = document.createElement('div');
            wrapper.className = 'woodland-leaf-wrapper';

            const leaf = document.createElement('div');
            leaf.className = 'woodland-leaf';
            leaf.innerText = leaves[Math.floor(Math.random() * leaves.length)];

            wrapper.appendChild(leaf);
            wrapper.style.left = Math.random() * 100 + 'vw';
            wrapper.style.animationDuration = (Math.random() * 10 + 15) + 's';
            wrapper.style.animationDelay = (Math.random() * 10) + 's';

            leaf.style.animationDuration = (Math.random() * 3 + 4) + 's';
            leaf.style.fontSize = (Math.random() * 8 + 14) + 'px';
            leaf.style.opacity = Math.random() * 0.4 + 0.2;

            envContainer.appendChild(wrapper);
        }

        if (!window._leavesMouseBound) {
            window._leavesMouseBound = true;
            document.addEventListener('mousemove', (e) => {
                document.querySelectorAll('.woodland-leaf-wrapper').forEach(wrapper => {
                    const rect = wrapper.getBoundingClientRect();
                    const distX = e.clientX - (rect.left + rect.width / 2);
                    const distY = e.clientY - (rect.top + rect.height / 2);
                    const distance = Math.hypot(distX, distY);

                    if (distance < 100) {
                        const pushForce = (100 - distance) * 0.5;
                        const angle = Math.atan2(distY, distX);
                        wrapper.style.transform = `translate(${-Math.cos(angle) * pushForce}px, ${-Math.sin(angle) * pushForce}px)`;
                    } else {
                        wrapper.style.transform = 'translate(0px, 0px)';
                    }
                });
            });
        }
    };
    window.applyWoodlandLeaves(localStorage.getItem('rootvn_leaves') !== 'off');

    // 8. THANH TÌM KIẾM GỢI Ý TOÀN CỤC & RƯƠNG KHO BÁU
    initGlobalSearchBar();
    initMysteryGiftChest();

    // 9. TỰ ĐỘNG NẠP MODULE THÔNG BÁO NẾU TRANG CHƯA CÓ
    if (!document.querySelector('script[src*="notification-helper.js"]')) {
        const notifScript = document.createElement('script');
        notifScript.type = 'module';
        notifScript.src = 'notification-helper.js';
        document.body.appendChild(notifScript);
    }
}

function initGlobalSearchBar() {
    let searchContainer = document.getElementById('search-bar-container');
    if (searchContainer && (document.getElementById('product-search-input') || document.getElementById('faction-search-input'))) {
        return;
    }

    if (!searchContainer) {
        searchContainer = document.createElement('div');
        searchContainer.id = 'search-bar-container';
        searchContainer.className = 'search-bar-hidden';
        document.body.appendChild(searchContainer);
    }

    searchContainer.innerHTML = `
        <div class="global-search-row">
            <input type="text" id="global-search-input" placeholder="Tìm phe phái, sản phẩm, luật chơi...">
            <button type="button" id="global-search-btn"><i class="fas fa-search"></i> Tìm</button>
        </div>
        <div id="global-search-results"></div>
    `;

    const input = document.getElementById('global-search-input');
    const btn = document.getElementById('global-search-btn');
    const resultsBox = document.getElementById('global-search-results');

    window.toggleSearch = function () {
        searchContainer.classList.toggle('search-bar-hidden');
        if (!searchContainer.classList.contains('search-bar-hidden')) input.focus();
    };

    const renderSearchResults = (rawQuery) => {
        const q = (rawQuery || '').trim().toLowerCase();
        if (!q) {
            resultsBox.style.display = 'none';
            return;
        }

        let html = '';

        try {
            const facCache = JSON.parse(sessionStorage.getItem('rootvn_cache_factions') || 'null');
            const matchedFactions = (facCache?.data || []).filter(f =>
                f.ten?.toLowerCase().includes(q) || f.moTa?.toLowerCase().includes(q)
            ).slice(0, 4);

            if (matchedFactions.length > 0) {
                html += `<div class="gs-group-title"><i class="fas fa-paw"></i> Phe phái</div>`;
                html += matchedFactions.map(f => `
                    <a href="phe-chi-tiet.html?name=${encodeURIComponent(f.ten)}" class="gs-item">
                        <img src="${f.anh || 'https://placehold.co/60x60?text=ROOT'}" alt="${f.ten}">
                        <div class="gs-item-info">
                            <div class="gs-item-title">${f.ten}</div>
                            <div class="gs-item-sub">${f.taoBoi || 'Phe phái ROOT'}</div>
                        </div>
                    </a>
                `).join('');
            }
        } catch (e) { }

        try {
            const prodCache = JSON.parse(sessionStorage.getItem('rootvn_cache_products') || 'null');
            const matchedProds = (prodCache?.data || []).filter(sp =>
                sp.ten?.toLowerCase().includes(q) || sp.GioiThieu?.toLowerCase().includes(q)
            ).slice(0, 4);

            if (matchedProds.length > 0) {
                html += `<div class="gs-group-title"><i class="fas fa-store"></i> Sản phẩm cửa hàng</div>`;
                html += matchedProds.map(sp => `
                    <a href="san-pham.html" class="gs-item">
                        <img src="${sp.anh || 'https://placehold.co/60x60?text=SP'}" alt="${sp.ten}">
                        <div class="gs-item-info">
                            <div class="gs-item-title">${sp.ten}</div>
                            <div class="gs-item-sub">Xem trong ShopNhaNhimm</div>
                        </div>
                    </a>
                `).join('');
            }
        } catch (e) { }

        const quickLinks = [
            { title: 'Luật chơi ROOT Tiếng Việt', sub: 'Tra cứu luật cơ bản & nâng cao', url: 'luat-choi-root.html', icon: 'fa-book' },
            { title: 'Trình Tạo Bàn Chơi ROOT (Setup)', sub: 'Chia phe & tính Reach tự động', url: 'setup.html', icon: 'fa-chess-board' },
            { title: 'Vòng Quay May Mắn', sub: 'Săn voucher & đổi giftcode', url: 'vong-quay.html', icon: 'fa-dharmachakra' },
            { title: 'Cài Đặt Chung', sub: 'Giao diện tối, cỡ chữ, nhạc nền', url: 'cai-dat.html', icon: 'fa-cog' }
        ].filter(item => item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q));

        if (quickLinks.length > 0) {
            html += `<div class="gs-group-title"><i class="fas fa-compass"></i> Lối tắt nhanh</div>`;
            html += quickLinks.map(item => `
                <a href="${item.url}" class="gs-item">
                    <div class="gs-item-icon"><i class="fas ${item.icon}"></i></div>
                    <div class="gs-item-info">
                        <div class="gs-item-title">${item.title}</div>
                        <div class="gs-item-sub">${item.sub}</div>
                    </div>
                </a>
            `).join('');
        }

        resultsBox.innerHTML = html || `<div class="gs-empty">Không tìm thấy kết quả nhanh cho "<strong>${rawQuery}</strong>". Hãy thử mở <a href="tong-hop-phe.html" style="color:#4a6741; font-weight:bold;">Tổng hợp phe</a> hoặc <a href="san-pham.html" style="color:#d35400; font-weight:bold;">Cửa hàng</a>!</div>`;
        resultsBox.style.display = 'block';
    };

    input.addEventListener('input', () => renderSearchResults(input.value));
    btn.addEventListener('click', () => renderSearchResults(input.value));

    document.addEventListener('click', (e) => {
        if (!searchContainer.classList.contains('search-bar-hidden') &&
            !searchContainer.contains(e.target) &&
            !e.target.closest('.search-btn')) {
            searchContainer.classList.add('search-bar-hidden');
        }
    });
}

async function initMysteryGiftChest() {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (path.startsWith('admin') || ['cai-dat.html', 'gio-hang.html', 'dang-nhap.html'].includes(path)) return;

    if (Math.random() > 0.28) return;

    try {
        let activeCodes = [];
        const cachedRaw = sessionStorage.getItem('rootvn_cache_giftcodes');
        if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw);
            if (parsed && Date.now() - parsed.timestamp < 5 * 60 * 1000) {
                activeCodes = parsed.data || [];
            }
        }

        if (activeCodes.length === 0) {
            const [{ initializeApp, getApps, getApp }, { getFirestore, collection, getDocs }] = await Promise.all([
                import("https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js"),
                import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js")
            ]);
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
            const snap = await getDocs(collection(db, "gift-codes"));
            snap.forEach(d => {
                const data = d.data();
                const usedCount = Array.isArray(data.usedBy) ? data.usedBy.length : 0;
                const maxUses = parseInt(data.maxUses, 10) || 9999;
                if (data.active !== false && data.showRandomly === true && usedCount < maxUses) {
                    activeCodes.push({ id: d.id, ...data });
                }
            });
            sessionStorage.setItem('rootvn_cache_giftcodes', JSON.stringify({ timestamp: Date.now(), data: activeCodes }));
        }

        if (activeCodes.length === 0) return;
        const picked = activeCodes[Math.floor(Math.random() * activeCodes.length)];

        const chestBtn = document.createElement('button');
        chestBtn.id = 'mystery-gift-chest';
        chestBtn.type = 'button';
        chestBtn.title = 'Bạn tìm thấy Rương Kho Báu bí ẩn!';
        chestBtn.innerHTML = '<i class="fas fa-gift"></i>';

        const modal = document.createElement('div');
        modal.id = 'mystery-gift-modal';
        modal.innerHTML = `
            <div class="gift-modal-card">
                <button type="button" id="close-gift-modal" class="gift-close-btn">&times;</button>
                <div style="font-size:44px; color:#f39c12; margin-bottom:6px;"><i class="fas fa-gift"></i></div>
                <h3 style="margin:0 0 6px 0; color:#d35400; font-size:19px;">BẠN ĐÃ TÌM THẤY KHO BÁU!</h3>
                <p style="font-size:13px; margin:0; opacity:0.85;">Nhập mã dưới đây tại trang <strong>Vòng Quay</strong> hoặc <strong>Giỏ Hàng</strong> để nhận:</p>
                <div style="margin-top:8px; font-weight:800; color:#27ae60; font-size:15px;">🎁 ${picked.rewardName || 'Voucher Giảm Giá'}</div>
                <div class="gift-code-pill">${picked.code}</div>
                <div class="gift-actions">
                    <button type="button" id="copy-mystery-code" style="background:#4a6741;">
                        <i class="far fa-copy"></i> Sao chép mã
                    </button>
                    <a href="vong-quay.html" style="background:#d35400;">
                        <i class="fas fa-ticket-alt"></i> Đổi ngay
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(chestBtn);
        document.body.appendChild(modal);

        chestBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.id === 'close-gift-modal') modal.style.display = 'none';
        });
        document.getElementById('copy-mystery-code').addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            try {
                await navigator.clipboard.writeText(picked.code);
            } catch {
                const el = document.createElement('textarea');
                el.value = picked.code;
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
            }
            btn.innerHTML = '<i class="fas fa-check"></i> Đã sao chép!';
            setTimeout(() => { btn.innerHTML = '<i class="far fa-copy"></i> Sao chép mã'; }, 2000);
        });
    } catch (err) { }
}

document.addEventListener('DOMContentLoaded', setupGlobalLayout);
