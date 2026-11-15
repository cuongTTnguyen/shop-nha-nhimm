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

            body { padding-top: 70px; transition: background-color 0.4s ease, color 0.4s ease; }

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

            body.dark-theme .cart-icon-container, body.dark-theme .search-btn, body.dark-theme .theme-toggle-btn { color: #ecf0f1 !important; }
            body.dark-theme .cart-icon-container:hover, body.dark-theme .search-btn:hover, body.dark-theme .theme-toggle-btn:hover { color: #f1c40f !important; }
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

                <button class="theme-toggle-btn" onclick="window.toggleDarkMode()" title="Chuyển chế độ Sáng/Tối">
                    <i class="fas fa-moon" id="theme-icon"></i>
                </button>
                <button class="search-btn" onclick="window.toggleSearch()" style="background:none; border:none; font-size:18px; color:#4a6741; cursor:pointer;" title="Tìm kiếm toàn trang">
                    <i class="fas fa-search"></i>
                </button>
                <div class="cart-icon-container" onclick="window.location.href='gio-hang.html'" style="color: #2c3e50; font-size:18px; cursor:pointer; position:relative; margin-left:10px;">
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
            <li><a href="cong-cu.html">🎲 Công cụ</a></li>
            <li><a href="setup.html" style="color:#c85a17; font-weight:bold;"><i class="fas fa-wand-magic-sparkles"></i> Setup</a></li>
            <li class="has-submenu">
                <div class="submenu-header" onclick="if(typeof toggleSubmenu === 'function') toggleSubmenu(this)">📜 Luật chơi <span class="arrow">▼</span></div>
                <ul class="submenu">
                    <li><a href="luat-choi-root.html">· Luật chơi ROOT</a></li>
                    <li><a href="luat-choi-fort.html">· Luật chơi Fort</a></li>
                    <li><a href="luat-choi-arcs.html">· Luật chơi Arcs</a></li>
                </ul>
            </li>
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

    // 7. KHỞI TẠO & CHUYỂN ĐỔI DARK MODE
    const updateThemeIcon = (isDark) => {
        const icon = document.getElementById('theme-icon');
        if (icon) {
            icon.classList.toggle('fa-sun', isDark);
            icon.classList.toggle('fa-moon', !isDark);
        }
    };

    const isSavedDark = localStorage.getItem('theme') === 'dark';
    if (isSavedDark) document.body.classList.add('dark-theme');
    updateThemeIcon(document.body.classList.contains('dark-theme'));

    window.toggleDarkMode = function() {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark);
    };

    // 8. KHỞI TẠO HIỆU ỨNG LÁ RƠI NÉ CHUỘT
    if (!document.getElementById('woodland-env-container')) {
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