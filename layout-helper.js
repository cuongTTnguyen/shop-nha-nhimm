function setupGlobalLayout() {
    // 0. ĐẢM BẢO FONT AWESOME ĐƯỢC NẠP ĐỂ HIỂN THỊ ICON
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // 1. CHÈN CSS LÀM ĐẸP HEADER, FOOTER, MÔI TRƯỜNG, GLOBAL SEARCH VÀ DARK MODE
    if (!document.getElementById('global-beautiful-styles')) {
        const style = document.createElement('style');
        style.id = 'global-beautiful-styles';
        style.innerHTML = `
            /* --- HEADER CAO CẤP (Kính mờ) --- */
            .index-header {
                position: fixed !important;
                top: 0; left: 0; width: 100%;
                z-index: 9999 !important;
                background: rgba(255, 255, 255, 0.85) !important;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                box-shadow: 0 4px 20px rgba(0,0,0,0.06) !important;
                border-bottom: 1px solid rgba(255,255,255,0.3);
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0 20px;
                height: 70px;
                box-sizing: border-box;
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
                width: 0; height: 3px;
                bottom: -2px; left: 0;
                background-color: #d35400;
                transition: width 0.3s ease;
                border-radius: 2px;
            }
            .header-nav .nav-item:hover::after { width: 100%; }
            .header-nav .nav-item:hover { color: #d35400 !important; }

            .menu-btn {
                background: none; border: none; cursor: pointer; padding: 10px;
                display: flex; flex-direction: column; gap: 5px; position: relative; z-index: 10000;
            }
            .menu-btn span { width: 25px; height: 3px; background: #4a6741; border-radius: 2px; transition: 0.3s; }

            @media (max-width: 1050px) {
                .header-nav .nav-item { display: none !important; }
            }
            @media (max-width: 600px) {
                .index-header { padding: 0 10px !important; }
                .header-left { width: 44px !important; }
                .header-right { min-width: auto !important; width: auto !important; }
                .header-nav { gap: 4px !important; margin-right: 0 !important; }
                .header-center img { height: 34px !important; }
                .search-btn, .settings-btn, .cart-icon-container { padding: 6px !important; margin-left: 2px !important; font-size: 17px !important; }
            }

            body { padding-top: 70px; transition: background-color 0.3s ease, color 0.3s ease; }

            /* --- CỠ CHỮ ĐỌC NỘI DUNG --- */
            html.fs-small { font-size: 90%; }
            html.fs-large { font-size: 114%; }

            /* --- HIỆU ỨNG PHÍM BẤM (NẢY & GỢN SÓNG) --- */
            body.btn-fx-enabled button,
            body.btn-fx-enabled .btn-channel,
            body.btn-fx-enabled .filter-btn,
            body.btn-fx-enabled .btn-buy {
                position: relative;
                overflow: hidden;
                transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, background-color 0.2s ease;
            }
            body.btn-fx-enabled button:active,
            body.btn-fx-enabled .btn-channel:active,
            body.btn-fx-enabled .filter-btn:active {
                transform: scale(0.95);
            }
            .wood-ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.42);
                transform: scale(0);
                animation: wood-ripple-anim 0.55s ease-out forwards;
                pointer-events: none;
            }
            @keyframes wood-ripple-anim {
                to { transform: scale(4); opacity: 0; }
            }

            /* --- NÚT CÀI ĐẶT TRÊN HEADER --- */
            .settings-btn {
                background: none; border: none; cursor: pointer; font-size: 18px; color: #4a6741;
                padding: 5px 8px; display: inline-flex; align-items: center; justify-content: center;
                text-decoration: none; transition: 0.3s;
            }
            .settings-btn:hover { transform: rotate(45deg) scale(1.1); color: #d35400; }

            /* --- RƯƠNG KHO BÁU SĂN GIFTCODE (KIỂU A) --- */
            #mystery-gift-chest {
                position: fixed;
                bottom: 22px;
                left: 18px;
                z-index: 9995;
                width: 54px;
                height: 54px;
                border-radius: 50%;
                background: linear-gradient(135deg, #f39c12, #d35400);
                color: #fff;
                border: 2px solid #fff3cd;
                box-shadow: 0 6px 20px rgba(211, 84, 0, 0.45);
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 23px;
                animation: chest-bounce 2.2s infinite ease-in-out;
            }
            #mystery-gift-chest::after {
                content: 'QUÀ!';
                position: absolute;
                top: -8px;
                right: -6px;
                background: #e74c3c;
                color: #fff;
                font-size: 9px;
                font-weight: 800;
                padding: 2px 5px;
                border-radius: 8px;
                border: 1px solid #fff;
            }
            @keyframes chest-bounce {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                40% { transform: translateY(-7px) rotate(-6deg); }
                60% { transform: translateY(-4px) rotate(6deg); }
            }
            #mystery-gift-modal {
                display: none;
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.65);
                backdrop-filter: blur(4px);
                z-index: 10005;
                align-items: center;
                justify-content: center;
                padding: 16px;
            }
            .gift-modal-card {
                background: #fff;
                border: 2px solid #f1c40f;
                border-radius: 18px;
                padding: 26px 22px;
                max-width: 390px;
                width: 100%;
                text-align: center;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
                position: relative;
            }
            body.dark-theme .gift-modal-card {
                background: #1a252f;
                color: #ecf0f1;
                border-color: #f1c40f;
            }
            .gift-code-pill {
                background: #fdfaf3;
                border: 2px dashed #d35400;
                color: #d35400;
                font-family: monospace;
                font-size: 22px;
                font-weight: 900;
                letter-spacing: 2px;
                padding: 12px 16px;
                border-radius: 10px;
                margin: 14px 0;
                user-select: all;
            }
            body.dark-theme .gift-code-pill {
                background: #121b16;
                color: #f1c40f;
                border-color: #f1c40f;
            }

            /* --- THANH TÌM KIẾM GỢI Ý TOÀN CỤC --- */
            #search-bar-container {
                position: fixed;
                top: 70px; left: 0; width: 100%;
                background: #ffffff;
                padding: 15px 20px;
                display: flex;
                flex-direction: column;
                align-items: center;
                box-shadow: 0 8px 25px rgba(0,0,0,0.12);
                z-index: 9990;
                box-sizing: border-box;
            }
            .global-search-row {
                width: 100%;
                max-width: 560px;
                display: flex;
                gap: 10px;
            }
            .global-search-row input {
                flex: 1;
                padding: 10px 16px;
                border: 2px solid #4a6741;
                border-radius: 25px;
                outline: none;
                font-size: 14px;
                font-family: inherit;
            }
            .global-search-row button {
                padding: 9px 20px;
                background: #4a6741;
                color: #fff;
                border: none;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
            }
            #global-search-results {
                width: 100%;
                max-width: 560px;
                max-height: 360px;
                overflow-y: auto;
                margin-top: 10px;
                background: #fdfaf3;
                border: 1px solid #e0d9c5;
                border-radius: 12px;
                display: none;
                box-shadow: 0 6px 20px rgba(0,0,0,0.08);
            }
            .gs-group-title {
                font-size: 11px;
                font-weight: 800;
                text-transform: uppercase;
                color: #4a6741;
                padding: 8px 14px 4px 14px;
                background: #f4f1ea;
                border-bottom: 1px solid #e0d9c5;
            }
            .gs-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 10px 14px;
                text-decoration: none;
                color: #2c3e50;
                border-bottom: 1px dashed #e0d9c5;
                transition: background 0.2s;
            }
            .gs-item:last-child { border-bottom: none; }
            .gs-item:hover { background: #fff3e0; }
            .gs-item img {
                width: 38px; height: 38px;
                object-fit: contain;
                border-radius: 6px;
                background: #fff;
                border: 1px solid #eee;
                flex-shrink: 0;
            }
            .gs-item-info { flex: 1; min-width: 0; }
            .gs-item-title { font-weight: bold; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .gs-item-sub { font-size: 12px; color: #7f8c8d; }
            .gs-empty { padding: 15px; text-align: center; font-size: 13px; color: #888; }

            /* --- FOOTER SANG TRỌNG --- */
            .main-footer {
                background: #1a252f !important;
                color: #ecf0f1 !important;
                padding: 60px 20px 20px 20px !important;
                margin-top: 60px;
                font-family: 'Montserrat', sans-serif;
                position: relative; z-index: 10;
            }
            .footer-container {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 40px;
                max-width: 1200px;
                margin: 0 auto;
            }
            .footer-column h3 {
                color: #f1c40f;
                font-size: 18px;
                border-bottom: 2px solid #4a6741;
                padding-bottom: 12px;
                margin-top: 0;
                margin-bottom: 20px;
                text-transform: uppercase;
                letter-spacing: 1px;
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
            body.dark-theme .header-nav .nav-item { color: #ecf0f1 !important; }
            body.dark-theme .header-nav .nav-item:hover { color: #f1c40f !important; }

            body.dark-theme .cart-icon-container, body.dark-theme .search-btn, body.dark-theme .settings-btn { color: #ecf0f1 !important; }
            body.dark-theme .cart-icon-container:hover, body.dark-theme .search-btn:hover, body.dark-theme .settings-btn:hover { color: #f1c40f !important; }
            body.dark-theme .menu-btn span { background-color: #ecf0f1 !important; }

            body.dark-theme .faction-frame, body.dark-theme .tasks-section, body.dark-theme .wheel-section,
            body.dark-theme .admin-container, body.dark-theme .cart-section, body.dark-theme .checkout-section,
            body.dark-theme .account-sidebar, body.dark-theme .order-history-section, body.dark-theme .filter-section,
            body.dark-theme .player-card, body.dark-theme .product-card, body.dark-theme .modal-content,
            body.dark-theme .review-card, body.dark-theme .review-form-box, body.dark-theme .stat-bar-bg,
            body.dark-theme .form-section, body.dark-theme .shipping-note-box, body.dark-theme .rules-content,
            body.dark-theme .rules-toc, body.dark-theme .auth-container, body.dark-theme .order-card,
            body.dark-theme .legend-container, body.dark-theme .tabs-header, body.dark-theme .custom-alert-box,
            body.dark-theme .popup-box, body.dark-theme .components-detail-box, body.dark-theme #global-search-results {
                background: #1a252f !important; border-color: #2c3e50 !important; box-shadow: 0 5px 15px rgba(0,0,0,0.5) !important; color: #ecf0f1 !important;
            }
            body.dark-theme .gs-group-title { background: #121b16 !important; color: #f1c40f !important; border-color: #2c3e50 !important; }
            body.dark-theme .gs-item { color: #ecf0f1 !important; border-color: #2c3e50 !important; }
            body.dark-theme .gs-item:hover { background: #23313d !important; }

            body.dark-theme h1, body.dark-theme h2, body.dark-theme h3, body.dark-theme h4,
            body.dark-theme .main-title, body.dark-theme .section-title, body.dark-theme .p-name,
            body.dark-theme .r-name, body.dark-theme .task-info h4, body.dark-theme .cart-item-title,
            body.dark-theme .rule-block h3, body.dark-theme .rules-toc h4, body.dark-theme .reach-header,
            body.dark-theme .note-title, body.dark-theme .comp-item h4 { color: #f1c40f !important; }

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
            body.dark-theme .components-toggle-btn {
                background: #23313d !important; border-color: #34495e !important; color: #ecf0f1 !important;
            }
            body.dark-theme .qty-controls button { color: #f1c40f !important; }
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
            body.dark-theme .search-bar-hidden input { background: #1a252f !important; color: #fff !important; }

            body.dark-theme .left-sidebar, body.dark-theme #search-bar-container { background: #1a252f !important; color: #ecf0f1 !important; border-right: 1px solid #34495e; }
            body.dark-theme .sidebar-header { background: #121b16 !important; border-bottom-color: #2c3e50 !important; }
            body.dark-theme .sidebar-nav a, body.dark-theme .submenu-header { color: #ecf0f1 !important; }
            body.dark-theme .sidebar-nav a:hover, body.dark-theme .submenu-header:hover { background: #2c3e50 !important; color: #f1c40f !important; }
            body.dark-theme .submenu { background: #121b16 !important; }

            body.dark-theme .wheel-section { border-color: #f1c40f !important; }
            body.dark-theme .btn-more { background: #1a252f !important; border-color: #f1c40f !important; color: #f1c40f !important; }
            body.dark-theme .btn-channel { background: #2c3e50 !important; color: #ecf0f1 !important; border-color: #34495e !important; }
            body.dark-theme .btn-channel i { color: #f1c40f !important; }
            body.dark-theme .btn-channel:hover { background: #34495e !important; border-color: #f1c40f !important; }

            body.dark-theme .hl-content h3 { color: #f1c40f !important; }
            body.dark-theme .hl-image-wrapper { background: radial-gradient(circle, #2c3e50 0%, #1a252f 100%) !important; }

            body.dark-theme .lock-screen { background: rgba(26, 37, 47, 0.95) !important; }
            body.dark-theme .empty-cart, body.dark-theme .no-reviews, body.dark-theme .no-orders { color: #95a5a6 !important; }

            .theme-toggle-btn {
                background: none; border: none; cursor: pointer; font-size: 18px; color: #4a6741;
                padding: 5px 10px; display: flex; align-items: center; justify-content: center; min-width: 40px; transition: 0.3s;
            }
            .theme-toggle-btn:hover { transform: scale(1.1) rotate(15deg); color: #d35400; }

            /* --- HIỆU ỨNG LÁ RƠI MÔI TRƯỜNG --- */
            #woodland-env-container {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                pointer-events: none; z-index: 9998; overflow: hidden;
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

    // 2. TẠO HTML CHO HEADER
    const headerHtml = `
        <div class="header-left">
            <button class="menu-btn" onclick="if(window.toggleSidebarMenu) window.toggleSidebarMenu();">
                <span></span><span></span><span></span>
            </button>
        </div>
        <div class="header-center">
            <a href="index.html" class="logo-link">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUasrlZDK2aoQln8Y41Occ8yWOU5hq39ciRQ&s" alt="ROOT Logo" style="height: 40px;">
            </a>
        </div>
        <div class="header-right">
            <nav class="header-nav">
                <a href="index.html" class="nav-item">Trang chủ</a>
                <a href="tong-hop-phe.html" class="nav-item">Tổng hợp phe</a>
                <a href="san-pham.html" class="nav-item">ShopNhaNhimm</a>
                <a href="set-keo.html" class="nav-item" style="color:#d35400;"><i class="fas fa-handshake"></i> Set Kèo</a>

                <a href="cai-dat.html" class="settings-btn" title="Cài đặt chung">
                    <i class="fas fa-cog"></i>
                </a>
                <button class="search-btn" onclick="window.toggleSearch()" style="background:none; border:none; font-size:18px; color:#4a6741; cursor:pointer;" title="Tìm kiếm toàn trang">
                    <i class="fas fa-search"></i>
                </button>
                <div class="cart-icon-container" onclick="window.location.href='gio-hang.html'" style="color: #2c3e50; font-size:18px; cursor:pointer; position:relative; margin-left:6px;">
                    <i class="fas fa-shopping-cart cart-icon"></i>
                    <span id="cart-count" style="position:absolute; top:-8px; right:-10px; background:#ff4757; color:white; font-size:10px; padding:2px 6px; border-radius:10px; font-weight:bold;">0</span>
                </div>
            </nav>
        </div>
    `;

    // 3. TẠO HTML CHO SIDEBAR
    const sidebarHtml = `
        <div class="sidebar-header">
            <span class="sidebar-title">MENU</span>
            <button class="close-sidebar" onclick="if(window.toggleSidebarMenu) window.toggleSidebarMenu();">&times;</button>
        </div>
        <ul class="sidebar-nav">
            <li><a href="index.html">🏠 Trang chủ</a></li>
            <li><a href="tong-hop-phe.html">🐾 Tổng hợp phe</a></li>
            <li><a href="san-pham.html">🛒 Mua sắm</a></li>
            <li><a href="set-keo.html" style="color:#d35400; font-weight:bold;">🤝 Tìm người chơi (Set Kèo)</a></li>
            <li class="has-submenu">
                <div class="submenu-header" onclick="window.toggleSidebarSubmenu(this)">🎲 Công cụ Boardgame <span class="arrow">▼</span></div>
                <ul class="submenu">
                    <li><a href="cong-cu.html?tab=dice">· Đổ xúc xắc</a></li>
                    <li><a href="cong-cu.html?tab=first">· Chọn người đi đầu</a></li>
                    <li><a href="setup.html">· Setup bàn chơi</a></li>
                </ul>
            </li>
            <li class="has-submenu">
                <div class="submenu-header" onclick="window.toggleSidebarSubmenu(this)">📜 Luật chơi <span class="arrow">▼</span></div>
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
            <li style="margin-top:20px; border-top:1px dashed #ccc; padding-top:15px;"><a href="dang-nhap.html" id="nav-auth-btn" style="color:#4a6741; font-weight:bold;"><i class="fas fa-user-circle"></i> Đăng nhập</a></li>
        </ul>
    `;

    // 4. TẠO HTML CHO FOOTER
    const footerHtml = `
        <div class="footer-container">
            <div class="footer-column">
                <h3>THÔNG TIN LIÊN HỆ</h3>
                <ul class="footer-links">
                    <li><a href="https://www.facebook.com/cuong.nguyen.687207" target="_blank"><i class="fab fa-facebook" style="color:#3498db;"></i> Facebook: Cường Nguyễn</a></li>
                    <li><a href="https://zalo.me/0375772302" target="_blank"><i class="fas fa-comment-dots" style="color:#2ecc71;"></i> Zalo: 0375772302</a></li>
                    <li><a href="https://www.youtube.com/@Meo_Munn" target="_blank"><i class="fab fa-youtube" style="color:#e74c3c;"></i> Youtube: Bá Tước Mèo Mun</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h3>HỖ TRỢ KHÁCH HÀNG</h3>
                <ul class="footer-links">
                    <li><a href="huong-dan-mua-hang.html"><i class="fas fa-clipboard-list"></i> Hướng dẫn mua hàng</a></li>
                    <li><a href="huong-dan-thanh-toan.html"><i class="fas fa-credit-card"></i> Hướng dẫn thanh toán</a></li>
                    <li><a href="dieu-khoan-dich-vu.html"><i class="fas fa-balance-scale"></i> Điều khoản dịch vụ</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h3>ĐÓNG GÓP & PHÁT TRIỂN</h3>
                <ul class="footer-links">
                    <li><a href="ung-ho.html"><i class="fas fa-gift" style="color:#e67e22;"></i> Donate / Ủng hộ Admin</a></li>
                    <li><a href="dang-ky-phe.html"><i class="fas fa-upload" style="color:#9b59b6;"></i> Đăng tải Phe Fanmade</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Database ROOT Việt Nam. Nơi thỏa sức đắm chìm trong cánh rừng Woodland.</p>
        </div>
    `;

    // 5. CHÈN VÀO DOM (VÀ TỰ ĐỘNG TẠO SIDEBAR + GLOBAL SEARCH NẾU TRANG THIẾU)
    const headerEl = document.getElementById('global-header');
    if (headerEl) {
        headerEl.innerHTML = headerHtml;
        headerEl.classList.add('index-header');

        if (!document.getElementById('sidebar-overlay')) {
            const overlay = document.createElement('div');
            overlay.id = 'sidebar-overlay';
            overlay.className = 'sidebar-overlay';
            overlay.onclick = () => { if (window.toggleSidebarMenu) window.toggleSidebarMenu(); };
            headerEl.insertAdjacentElement('afterend', overlay);
        }

        if (!document.getElementById('left-sidebar')) {
            const sidebar = document.createElement('div');
            sidebar.id = 'left-sidebar';
            sidebar.className = 'left-sidebar';
            headerEl.insertAdjacentElement('afterend', sidebar);
        }

        // Khởi tạo hoặc nâng cấp thanh tìm kiếm toàn cục
        let searchBar = document.getElementById('search-bar-container');
        if (!searchBar) {
            searchBar = document.createElement('div');
            searchBar.id = 'search-bar-container';
            searchBar.className = 'search-bar-hidden';
            headerEl.insertAdjacentElement('afterend', searchBar);
        }

        // Chỉ thay thế thành Global Search nếu trang chưa có ô tìm kiếm nội bộ chuyên biệt (#faction-search-input hoặc #product-search-input)
        const hasSpecializedSearch = searchBar.querySelector('#faction-search-input, #product-search-input');
        if (!hasSpecializedSearch) {
            searchBar.innerHTML = `
                <div class="global-search-row">
                    <input type="text" id="global-search-input" placeholder="Tìm nhanh phe phái, sản phẩm, luật chơi..." autocomplete="off">
                    <button type="button" id="global-search-btn"><i class="fas fa-search"></i></button>
                </div>
                <div id="global-search-results"></div>
            `;
            setupGlobalLiveSearch();
        }
    }

    const sidebarEl = document.getElementById('left-sidebar');
    if (sidebarEl) sidebarEl.innerHTML = sidebarHtml;

    const footerEl = document.getElementById('global-footer');
    if (footerEl) footerEl.innerHTML = footerHtml;

    // 6. CẬP NHẬT GIỎ HÀNG
    const gioHang = JSON.parse(localStorage.getItem('cart')) || [];
    const tongSoLuong = gioHang.reduce((total, item) => total + (item.soLuong || 0), 0);
    const countElement = document.getElementById('cart-count');
    if (countElement) countElement.innerText = tongSoLuong;

    // 7. KHỞI TẠO DARK MODE, CỠ CHỮ & HIỆU ỨNG PHÍM BẤM TỪ CÀI ĐẶT
    const isSavedDark = localStorage.getItem('theme') === 'dark';
    document.documentElement.classList.toggle('dark-theme', isSavedDark);
    document.body.classList.toggle('dark-theme', isSavedDark);

    const savedFontSize = localStorage.getItem('rootvn_font_size') || 'normal';
    document.documentElement.classList.remove('fs-small', 'fs-large');
    if (savedFontSize === 'small') document.documentElement.classList.add('fs-small');
    if (savedFontSize === 'large') document.documentElement.classList.add('fs-large');

    const btnFxEnabled = localStorage.getItem('rootvn_btn_fx') !== 'off';
    document.body.classList.toggle('btn-fx-enabled', btnFxEnabled);

    // Giữ lại hàm dự phòng cho các trang cũ nếu có gọi
    window.toggleDarkMode = function() {
        const isDark = document.body.classList.toggle('dark-theme');
        document.documentElement.classList.toggle('dark-theme', isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    // Hàm mở/đóng submenu an toàn (dùng được trên mọi trang kể cả không có script.js)
    window.toggleSidebarSubmenu = function(el) {
        if (el && el.parentElement) el.parentElement.classList.toggle('open');
    };
    if (typeof window.toggleSubmenu !== 'function') {
        window.toggleSubmenu = window.toggleSidebarSubmenu;
    }

    // 7B. HIỆU ỨNG GỢN SÓNG & ÂM THANH BẤM PHÍM NHẸ (WEB AUDIO)
    let audioCtx = null;
    window.playWoodClickSfx = function() {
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
        } catch (e) {}
    };

    if (!window._woodRippleBound) {
        window._woodRippleBound = true;
        document.addEventListener('click', (e) => {
            const target = e.target.closest('button, .btn-channel, .filter-btn, .btn-buy');
            if (!target) return;

            if (localStorage.getItem('rootvn_sfx') === 'on') {
                window.playWoodClickSfx();
            }
            if (document.body.classList.contains('btn-fx-enabled')) {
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

    // 7C. TRÌNH PHÁT NHẠC NỀN: GIỮ VỊ TRÍ KHI CHUYỂN TRANG, RESET SAU 5 PHÚT KHÔNG HOẠT ĐỘNG
    // Lưu ý: website hiện dùng nhiều file HTML riêng nên trình phát Audio bị tạo lại khi tải trang.
    // Ta lưu thời điểm phát vào sessionStorage để trang kế tiếp khôi phục đúng đoạn nhạc.
    if (!window.__rootvnBgmControllerInitialized) {
        window.__rootvnBgmControllerInitialized = true;

        const BGM_IDLE_LIMIT = 5 * 60 * 1000;
        const BGM_TIME_KEY = 'rootvn_bgm_time';
        const BGM_TRACK_KEY = 'rootvn_bgm_saved_track';
        const BGM_ACTIVITY_KEY = 'rootvn_bgm_last_activity';
        let bgmAudio = null;
        let activeAudioTrack = '';
        let inactivityTimer = null;
        let restoredTime = 0;
        let restoredTrack = '';

        function getBgmTrack() {
            return localStorage.getItem('rootvn_bgm_track') || 'audio/woodland.mp3';
        }

        function getLastActivity() {
            return Number(sessionStorage.getItem(BGM_ACTIVITY_KEY) || 0);
        }

        function resetBgmPosition() {
            restoredTime = 0;
            sessionStorage.setItem(BGM_TIME_KEY, '0');
            sessionStorage.setItem(BGM_TRACK_KEY, getBgmTrack());
            if (bgmAudio) {
                bgmAudio.pause();
                try { bgmAudio.currentTime = 0; } catch (e) {}
            }
        }

        function saveBgmPosition() {
            if (bgmAudio && Number.isFinite(bgmAudio.currentTime)) {
                sessionStorage.setItem(BGM_TIME_KEY, String(bgmAudio.currentTime));
                sessionStorage.setItem(BGM_TRACK_KEY, getBgmTrack());
            }
        }

        function checkInactivity() {
            const lastActivity = getLastActivity();
            if (lastActivity && Date.now() - lastActivity >= BGM_IDLE_LIMIT) {
                resetBgmPosition();
                return true;
            }
            return false;
        }

        function scheduleInactivityReset() {
            if (inactivityTimer) clearTimeout(inactivityTimer);
            const lastActivity = getLastActivity();
            if (!lastActivity) return;
            const remaining = BGM_IDLE_LIMIT - (Date.now() - lastActivity);
            if (remaining <= 0) {
                resetBgmPosition();
                return;
            }
            inactivityTimer = setTimeout(() => {
                resetBgmPosition();
            }, remaining);
        }

        function markBgmActivity() {
            // Kiểm tra trước khi cập nhật: nếu đã quá 5 phút thì phải reset, không khôi phục đoạn cũ.
            checkInactivity();
            sessionStorage.setItem(BGM_ACTIVITY_KEY, String(Date.now()));
            scheduleInactivityReset();
            if (bgmAudio && bgmAudio.paused && localStorage.getItem('rootvn_bgm') === 'on') {
                window.syncWoodlandBgm(true);
            }
        }

        function ensureBgmAudio() {
            const track = getBgmTrack();
            const vol = Math.min(1, Math.max(0, (parseInt(localStorage.getItem('rootvn_bgm_vol') || '40', 10)) / 100));

            if (restoredTrack !== track) {
                restoredTrack = track;
                restoredTime = 0;
                sessionStorage.setItem(BGM_TIME_KEY, '0');
                sessionStorage.setItem(BGM_TRACK_KEY, track);
            }

            if (!bgmAudio) {
                bgmAudio = new Audio();
                bgmAudio.loop = true;
                bgmAudio.preload = 'auto';
                bgmAudio.src = track;
                activeAudioTrack = track;
                bgmAudio.addEventListener('loadedmetadata', () => {
                    if (restoredTrack === track && restoredTime > 0) {
                        try {
                            bgmAudio.currentTime = Math.min(restoredTime, Math.max(0, bgmAudio.duration - 0.5));
                        } catch (e) {}
                    }
                }, { once: true });
                bgmAudio.load();
            } else if (activeAudioTrack !== track) {
                bgmAudio.pause();
                bgmAudio.src = track;
                activeAudioTrack = track;
                bgmAudio.load();
            }

            bgmAudio.volume = vol;
            return bgmAudio;
        }

        // Khôi phục vị trí đã lưu nếu bài hát không bị bỏ không quá 5 phút.
        const currentTrack = getBgmTrack();
        const previousTrack = sessionStorage.getItem(BGM_TRACK_KEY) || '';
        const idleExpired = checkInactivity();
        restoredTrack = currentTrack;
        restoredTime = (!idleExpired && previousTrack === currentTrack)
            ? Math.max(0, parseFloat(sessionStorage.getItem(BGM_TIME_KEY) || '0') || 0)
            : 0;
        if (previousTrack !== currentTrack || idleExpired) {
            sessionStorage.setItem(BGM_TIME_KEY, '0');
            sessionStorage.setItem(BGM_TRACK_KEY, currentTrack);
        }

        window.syncWoodlandBgm = function(tryPlayNow = false) {
            const isOn = localStorage.getItem('rootvn_bgm') === 'on';
            if (!isOn) {
                if (bgmAudio) bgmAudio.pause();
                sessionStorage.setItem(BGM_TIME_KEY, '0');
                return;
            }

            const audio = ensureBgmAudio();
            if (tryPlayNow) {
                checkInactivity();
                const playFrom = restoredTime;
                const startPlayback = () => {
                    if (playFrom > 0 && audio.currentTime < 0.1) {
                        try { audio.currentTime = Math.min(playFrom, Math.max(0, audio.duration - 0.5)); } catch (e) {}
                    }
                    audio.play().catch(() => {});
                };
                if (audio.readyState >= 1) startPlayback();
                else audio.addEventListener('loadedmetadata', startPlayback, { once: true });
            }
        };

        // Ghi lại vị trí trước khi trình duyệt rời tài liệu hiện tại.
        window.addEventListener('pagehide', saveBgmPosition);
        window.addEventListener('beforeunload', saveBgmPosition);

        // Hoạt động của người dùng làm mới mốc 5 phút.
        ['pointerdown', 'keydown', 'touchstart', 'wheel', 'click'].forEach(eventName => {
            document.addEventListener(eventName, markBgmActivity, { passive: true });
        });
        scheduleInactivityReset();

        // Trình duyệt thường yêu cầu thao tác người dùng trước khi cho phép phát âm thanh.
        if (localStorage.getItem('rootvn_bgm') === 'on') {
            const startBgmOnce = () => {
                window.syncWoodlandBgm(true);
                document.removeEventListener('click', startBgmOnce);
                document.removeEventListener('keydown', startBgmOnce);
                document.removeEventListener('pointerdown', startBgmOnce);
                document.removeEventListener('touchstart', startBgmOnce);
            };
            document.addEventListener('click', startBgmOnce);
            document.addEventListener('keydown', startBgmOnce);
            document.addEventListener('pointerdown', startBgmOnce);
            document.addEventListener('touchstart', startBgmOnce);

            // Thử tự phát ngay khi trang được tải lại. Nếu trình duyệt chặn autoplay,
            // các listener phía trên vẫn được giữ để phát ngay ở thao tác đầu tiên.
            window.syncWoodlandBgm(true);
        }
    }

    // 8. KHỞI TẠO HIỆU ỨNG LÁ RƠI NÉ CHUỘT (THEO CÀI ĐẶT)
    window.applyWoodlandLeaves = function(enabled) {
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
        const leafCount = 6;

        for (let i = 0; i < leafCount; i++) {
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
                const wrappers = document.querySelectorAll('.woodland-leaf-wrapper');
                wrappers.forEach(wrapper => {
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

    // 8B. KHỞI TẠO RƯƠNG KHO BÁU SĂN GIFTCODE NGẪU NHIÊN (KIỂU A)
    initMysteryGiftChest();

    // 9. HÀM DỰ PHÒNG TOGGLE MENU & TÌM KIẾM
    if (typeof window.toggleSidebarMenu !== 'function') {
        window.toggleSidebarMenu = function() {
            const sb = document.getElementById('left-sidebar');
            const ov = document.getElementById('sidebar-overlay');
            if (sb && ov) {
                sb.classList.toggle('active');
                ov.classList.toggle('active');
                document.body.classList.toggle('modal-open');
            }
        };
    }

    if (typeof window.toggleSearch !== 'function') {
        window.toggleSearch = function() {
            const sb = document.getElementById('search-bar-container');
            if (sb) {
                sb.classList.toggle('search-bar-hidden');
                const input = sb.querySelector('input');
                if (input && !sb.classList.contains('search-bar-hidden')) {
                    input.focus();
                }
            }
        };
    }
}

// =========================================================================
// BỘ TÌM KIẾM GỢI Ý TOÀN CỤC (GLOBAL LIVE SEARCH)
// =========================================================================
function setupGlobalLiveSearch() {
    const input = document.getElementById('global-search-input');
    const btn = document.getElementById('global-search-btn');
    const resultsBox = document.getElementById('global-search-results');
    if (!input || !resultsBox) return;

    let cachedData = null;
    let isFetching = false;

    const RULE_TOPICS = [
        { title: "1. Quy tắc Vàng & Xung đột luật", sub: "Ưu tiên lá bài, cấu trúc lượt Birdsong/Daylight/Evening", url: "luat-choi-root.html#section-1" },
        { title: "2. Các Khái niệm Then chốt", sub: "Bài Ambush, Dominance, Thống trị vùng đất, Sông & Rừng", url: "luat-choi-root.html#section-2" },
        { title: "3. Điều kiện Chiến thắng (30 điểm & Dominance)", sub: "Cách ghi điểm và kích hoạt bài Thống trị", url: "luat-choi-root.html#section-3" },
        { title: "4. Các Hành động Chính (Chế tạo, Di chuyển, Chiến đấu)", sub: "Đổ xúc xắc, Phục kích, Gây đòn đánh", url: "luat-choi-root.html#section-4" }
    ];

    async function ensureSearchIndex() {
        if (cachedData) return cachedData;

        // Ưu tiên lấy từ sessionStorage (đã lưu ở trang Phe phái / Sản phẩm)
        let factions = [];
        let products = [];
        try {
            const fRaw = JSON.parse(sessionStorage.getItem('rootvn_cache_factions'));
            if (fRaw && Array.isArray(fRaw.data)) factions = fRaw.data;
            const pRaw = JSON.parse(sessionStorage.getItem('rootvn_cache_products'));
            if (pRaw && Array.isArray(pRaw.data)) products = pRaw.data;
        } catch (e) {}

        if (factions.length > 0 && products.length > 0) {
            cachedData = { factions, products };
            return cachedData;
        }

        // Nếu người dùng vào thẳng từ Trang chủ / Luật chơi mà chưa mở trang Phe hay Shop -> Tải 1 lần từ Firestore
        if (!isFetching) {
            isFetching = true;
            try {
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

                const [fSnap, pSnap] = await Promise.all([
                    factions.length ? Promise.resolve(null) : getDocs(collection(db, "phe-phai")),
                    products.length ? Promise.resolve(null) : getDocs(collection(db, "san-pham"))
                ]);

                if (fSnap) {
                    fSnap.forEach(d => factions.push({ id: d.id, ...d.data() }));
                    sessionStorage.setItem('rootvn_cache_factions', JSON.stringify({ timestamp: Date.now(), data: factions }));
                }
                if (pSnap) {
                    pSnap.forEach(d => products.push({ id: d.id, ...d.data() }));
                    sessionStorage.setItem('rootvn_cache_products', JSON.stringify({ timestamp: Date.now(), data: products }));
                }
                cachedData = { factions, products };
            } catch (e) {
                console.log("Lỗi nạp chỉ mục tìm kiếm:", e);
            } finally {
                isFetching = false;
            }
        }
        return cachedData || { factions, products };
    }

    async function renderSearchResults(rawKeyword) {
        const kw = rawKeyword.trim().toLowerCase();
        if (!kw) {
            resultsBox.style.display = 'none';
            resultsBox.innerHTML = '';
            return;
        }

        resultsBox.style.display = 'block';
        if (!cachedData) {
            resultsBox.innerHTML = `<div class="gs-empty"><i class="fas fa-spinner fa-spin"></i> Đang tìm kiếm...</div>`;
        }

        const { factions, products } = await ensureSearchIndex();

        const matchedFactions = factions.filter(f =>
            (f.ten && f.ten.toLowerCase().includes(kw)) ||
            (f.tenGoc && f.tenGoc.toLowerCase().includes(kw)) ||
            (f.taoBoi && f.taoBoi.toLowerCase().includes(kw))
        ).slice(0, 4);

        const matchedProducts = products.filter(p =>
            (p.ten && p.ten.toLowerCase().includes(kw)) ||
            (p.ThanhPhan && p.ThanhPhan.toLowerCase().includes(kw))
        ).slice(0, 4);

        const matchedRules = RULE_TOPICS.filter(r =>
            r.title.toLowerCase().includes(kw) || r.sub.toLowerCase().includes(kw)
        ).slice(0, 3);

        let html = '';

        if (matchedFactions.length > 0) {
            html += `<div class="gs-group-title"><i class="fas fa-paw"></i> Phe phái (${matchedFactions.length})</div>`;
            html += matchedFactions.map(f => `
                <a class="gs-item" href="phe-chi-tiet.html?name=${encodeURIComponent(f.ten || '')}">
                    <img src="${f.anh || 'https://placehold.co/40x40?text=PHE'}" onerror="this.src='https://placehold.co/40x40?text=PHE'">
                    <div class="gs-item-info">
                        <div class="gs-item-title">${f.ten}</div>
                        <div class="gs-item-sub">Tạo bởi: ${f.taoBoi || 'Đang cập nhật'}</div>
                    </div>
                </a>
            `).join('');
        }

        if (matchedProducts.length > 0) {
            html += `<div class="gs-group-title"><i class="fas fa-store"></i> Sản phẩm cửa hàng (${matchedProducts.length})</div>`;
            html += matchedProducts.map(p => {
                const firstPrice = (p.bienTheGia && p.bienTheGia[0]) ? p.bienTheGia[0].soTien : '';
                return `
                    <a class="gs-item" href="san-pham.html">
                        <img src="${p.anh || 'https://placehold.co/40x40?text=SP'}" onerror="this.src='https://placehold.co/40x40?text=SP'">
                        <div class="gs-item-info">
                            <div class="gs-item-title">${p.ten}</div>
                            <div class="gs-item-sub">${firstPrice ? 'Giá từ: ' + firstPrice : 'Xem chi tiết trong Shop'}</div>
                        </div>
                    </a>
                `;
            }).join('');
        }

        if (matchedRules.length > 0) {
            html += `<div class="gs-group-title"><i class="fas fa-scroll"></i> Luật chơi ROOT</div>`;
            html += matchedRules.map(r => `
                <a class="gs-item" href="${r.url}">
                    <div class="gs-item-info">
                        <div class="gs-item-title">${r.title}</div>
                        <div class="gs-item-sub">${r.sub}</div>
                    </div>
                </a>
            `).join('');
        }

        if (!html) {
            html = `<div class="gs-empty">Không tìm thấy kết quả phù hợp cho "<strong>${rawKeyword}</strong>"</div>`;
        }

        resultsBox.innerHTML = html;
    }

    input.addEventListener('input', (e) => renderSearchResults(e.target.value));
    input.addEventListener('focus', (e) => {
        if (e.target.value.trim()) renderSearchResults(e.target.value);
    });
    if (btn) {
        btn.addEventListener('click', () => renderSearchResults(input.value));
    }
}

document.addEventListener('DOMContentLoaded', setupGlobalLayout);

async function initMysteryGiftChest() {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    // Không hiện ở các trang Admin, Cài đặt, Giỏ hàng, Đăng nhập
    if (path.startsWith('admin') || ['cai-dat.html', 'gio-hang.html', 'dang-nhap.html'].includes(path)) return;

    // Tỉ lệ 28% xuất hiện mỗi lần chuyển trang để tạo bất ngờ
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
        chestBtn.innerHTML = '<i class="fas fa-treasure-chest"></i><i class="fas fa-gift"></i>';
        // Fallback icon vì fa-treasure-chest là Pro
        chestBtn.innerHTML = '<i class="fas fa-gift"></i>';

        const modal = document.createElement('div');
        modal.id = 'mystery-gift-modal';
        modal.innerHTML = `
            <div class="gift-modal-card">
                <button type="button" id="close-gift-modal" style="position:absolute; top:12px; right:14px; background:none; border:none; font-size:22px; color:#888; cursor:pointer;">&times;</button>
                <div style="font-size:44px; color:#f39c12; margin-bottom:6px;"><i class="fas fa-gift"></i></div>
                <h3 style="margin:0 0 6px 0; color:#d35400; font-size:19px;">BẠN ĐÃ TÌM THẤY KHO BÁU!</h3>
                <p style="font-size:13px; margin:0; opacity:0.85;">Nhập mã dưới đây tại trang <strong>Vòng Quay</strong> hoặc <strong>Giỏ Hàng</strong> để nhận:</p>
                <div style="margin-top:8px; font-weight:800; color:#27ae60; font-size:15px;">🎁 ${picked.rewardName || 'Voucher Giảm Giá'}</div>
                <div class="gift-code-pill" id="mystery-code-text">${picked.code}</div>
                <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                    <button type="button" id="copy-mystery-code" style="flex:1; padding:11px 14px; background:#4a6741; color:#fff; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">
                        <i class="far fa-copy"></i> Sao chép mã
                    </button>
                    <a href="vong-quay.html" style="flex:1; padding:11px 14px; background:#d35400; color:#fff; text-decoration:none; border-radius:10px; font-weight:bold; display:inline-flex; align-items:center; justify-content:center; gap:6px;">
                        <i class="fas fa-ticket-alt"></i> Đổi ngay
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(chestBtn);
        document.body.appendChild(modal);

        chestBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.id === 'close-gift-modal') {
                modal.style.display = 'none';
            }
        });
        document.getElementById('copy-mystery-code').addEventListener('click', (e) => {
            navigator.clipboard?.writeText(picked.code).catch(() => {});
            e.currentTarget.innerHTML = '<i class="fas fa-check"></i> Đã sao chép!';
            setTimeout(() => {
                e.currentTarget.innerHTML = '<i class="far fa-copy"></i> Sao chép mã';
            }, 2000);
        });
    } catch (err) {
        console.log('Bỏ qua rương kho báu:', err);
    }
}

document.addEventListener('DOMContentLoaded', setupGlobalLayout);