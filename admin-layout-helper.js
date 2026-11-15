document.addEventListener('DOMContentLoaded', () => {
    // 0. Đảm bảo Font Awesome 6.4.0 được nạp
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // 1. Chèn CSS cho Sidebar, Responsive Mobile Drawer & Dark Mode toàn cục Admin
    if (!document.getElementById('admin-sidebar-styles')) {
        const style = document.createElement('style');
        style.id = 'admin-sidebar-styles';
        style.innerHTML = `
            /* --- SIDEBAR & LAYOUT CƠ BẢN --- */
            .admin-sidebar {
                width: 250px;
                background: #2c3e50;
                color: white;
                display: flex;
                flex-direction: column;
                position: fixed;
                height: 100vh;
                left: 0;
                top: 0;
                box-shadow: 2px 0 12px rgba(0,0,0,0.15);
                z-index: 2000;
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                overflow-y: auto;
            }
            .admin-main {
                transition: margin-left 0.3s ease, width 0.3s ease, background-color 0.3s ease;
                box-sizing: border-box;
                min-width: 0;
            }
            .admin-sidebar.is-hidden {
                transform: translateX(-100%);
            }
            .admin-main.is-expanded {
                margin-left: 0 !important;
                width: 100% !important;
            }

            /* Lớp phủ mờ trên điện thoại khi mở Sidebar */
            .admin-sidebar-overlay {
                display: none;
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.55);
                backdrop-filter: blur(2px);
                z-index: 1999;
            }
            .admin-sidebar-overlay.active {
                display: block;
            }

            /* Nút thu gọn góc trên phải của Sidebar */
            .btn-hide-sidebar {
                position: absolute;
                top: 15px;
                right: 12px;
                background: rgba(255,255,255,0.12);
                color: #ecf0f1;
                border: none;
                width: 32px;
                height: 32px;
                border-radius: 6px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: 0.2s;
                z-index: 10;
            }
            .btn-hide-sidebar:hover {
                background: #e74c3c;
                color: white;
            }

            /* Nút nổi gọi lại menu khi Sidebar đang ẩn */
            .btn-show-sidebar {
                position: fixed;
                top: 14px;
                left: 14px;
                background: #2c3e50;
                color: white;
                border: 2px solid #4a6741;
                width: 42px;
                height: 42px;
                border-radius: 10px;
                cursor: pointer;
                z-index: 1998;
                display: none;
                box-shadow: 0 4px 12px rgba(0,0,0,0.25);
                font-size: 18px;
                transition: 0.2s;
            }
            .btn-show-sidebar:hover {
                background: #4a6741;
            }
            .btn-show-sidebar.is-visible {
                display: flex;
                align-items: center;
                justify-content: center;
            }

            /* Khi nút mở menu hiện ra, đẩy nhẹ nội dung admin-header sang phải để không đè chữ */
            .admin-main.is-expanded .admin-header {
                padding-left: 55px !important;
            }

            /* Nút Chuyển chế độ Sáng / Tối trong Sidebar */
            .admin-theme-toggle {
                margin: 10px 15px;
                padding: 12px 15px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.15);
                color: #f1c40f;
                border-radius: 8px;
                cursor: pointer;
                font-weight: bold;
                font-size: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                transition: 0.2s;
                font-family: inherit;
            }
            .admin-theme-toggle:hover {
                background: rgba(241, 196, 15, 0.2);
                border-color: #f1c40f;
            }

            /* --- TỐI ƯU GIAO DIỆN ĐIỆN THOẠI (MOBILE RESPONSIVE) --- */
            @media (max-width: 768px) {
                .admin-main {
                    margin-left: 0 !important;
                    width: 100% !important;
                    padding: 12px !important;
                    height: auto !important;
                }
                .admin-header {
                    padding: 12px 15px 12px 52px !important;
                    flex-wrap: wrap;
                    gap: 8px;
                }
                .admin-header h1 {
                    font-size: 16px !important;
                }
                .admin-container, .admin-card {
                    padding: 18px 14px !important;
                }
                .data-table-container {
                    -webkit-overflow-scrolling: touch;
                }
                .modal-content {
                    width: 95% !important;
                    padding: 20px 15px !important;
                    max-height: 92vh !important;
                }
            }

            /* --- CHẾ ĐỘ TỐI (DARK MODE) CHO ADMIN --- */
            body.dark-theme {
                background-color: #121b16 !important;
                color: #ecf0f1 !important;
                background-image: none !important;
            }
            body.dark-theme .admin-sidebar {
                background: #141e27 !important;
                border-right: 1px solid #2c3e50;
            }
            body.dark-theme .admin-logo {
                background: #0d141a !important;
                border-bottom-color: #2c3e50 !important;
                color: #f1c40f !important;
            }
            body.dark-theme .admin-header,
            body.dark-theme .toolbar,
            body.dark-theme .admin-container,
            body.dark-theme .admin-card,
            body.dark-theme .data-table-container,
            body.dark-theme .data-table,
            body.dark-theme .modal-content,
            body.dark-theme .manage-item-card {
                background: #1a252f !important;
                color: #ecf0f1 !important;
                border-color: #2c3e50 !important;
                box-shadow: 0 4px 15px rgba(0,0,0,0.4) !important;
            }
            body.dark-theme .admin-header h1,
            body.dark-theme .admin-title,
            body.dark-theme .list-section-title,
            body.dark-theme .admin-card h3,
            body.dark-theme .form-section h3,
            body.dark-theme .manage-item-name {
                color: #f1c40f !important;
                border-color: #34495e !important;
            }
            body.dark-theme .form-section,
            body.dark-theme .variant-box,
            body.dark-theme .components-grid,
            body.dark-theme .edit-product-list,
            body.dark-theme .data-item,
            body.dark-theme .tags-container,
            body.dark-theme .custom-input-box {
                background: #23313d !important;
                border-color: #34495e !important;
                color: #ecf0f1 !important;
            }
            body.dark-theme .data-table th {
                background: #141e27 !important;
                color: #f1c40f !important;
                border-color: #2c3e50 !important;
            }
            body.dark-theme .data-table td {
                border-color: #2c3e50 !important;
                color: #ecf0f1 !important;
            }
            body.dark-theme .data-table tbody tr:hover {
                background: #23313d !important;
            }
            body.dark-theme tr.order-start td {
                border-top: 4px solid #f1c40f !important;
            }
            body.dark-theme tr.deadline-danger td {
                background-color: rgba(231, 76, 60, 0.18) !important;
            }
            body.dark-theme tr.deadline-warning td {
                background-color: rgba(241, 196, 15, 0.14) !important;
            }
            body.dark-theme tr.order-xong td {
                background-color: rgba(52, 152, 219, 0.22) !important;
            }
            body.dark-theme .tracking-box,
            body.dark-theme .delivery-box {
                background: #141e27 !important;
            }
            body.dark-theme input:not([type="color"]),
            body.dark-theme select,
            body.dark-theme textarea {
                background: #121b16 !important;
                color: #ecf0f1 !important;
                border-color: #34495e !important;
            }
            body.dark-theme .form-group label,
            body.dark-theme .cus-info,
            body.dark-theme .col-prod {
                color: #bdc3c7 !important;
            }
            body.dark-theme .time-tags-container label {
                background: #141e27 !important;
                border-color: #34495e !important;
                color: #bdc3c7 !important;
            }
            body.dark-theme .time-tags-container label:has(input[type="checkbox"]:checked) {
                background: #2c3e50 !important;
                border-color: #f1c40f !important;
            }
        `;
        document.head.appendChild(style);
    }

    // 2. Khởi tạo trạng thái Dark Mode đã lưu
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }

    // 3. Chèn HTML của Sidebar & Overlay
    const sidebarContainer = document.getElementById('global-admin-sidebar');

    if (sidebarContainer) {
        const isDark = document.body.classList.contains('dark-theme');
        sidebarContainer.innerHTML = `
            <button id="btn-show-menu" class="btn-show-sidebar" onclick="window.toggleAdminSidebar()" title="Mở Menu"><i class="fas fa-bars"></i></button>
            <div id="admin-sidebar-overlay" class="admin-sidebar-overlay" onclick="window.toggleAdminSidebar()"></div>

            <aside class="admin-sidebar" id="admin-sidebar-panel">
                <button class="btn-hide-sidebar" onclick="window.toggleAdminSidebar()" title="Thu gọn Menu"><i class="fas fa-angle-double-left"></i></button>

                <div class="admin-logo">
                    <i class="fas fa-crown"></i> ADMIN NHÀ NHIMM
                </div>

                <button class="admin-theme-toggle" id="admin-theme-btn" onclick="window.toggleAdminDarkMode()">
                    <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}" id="admin-theme-icon"></i>
                    <span id="admin-theme-text">${isDark ? 'Chế độ Sáng' : 'Chế độ Tối'}</span>
                </button>

                <nav class="admin-nav">
                    <a href="admin-don-hang.html" class="admin-nav-item">
                        <i class="fas fa-shopping-bag"></i> <span>Quản lý Đơn hàng</span>
                    </a>
                    <a href="admin-them-phe.html" class="admin-nav-item">
                        <i class="fas fa-paw"></i> <span>Thông tin Phe Phái</span>
                    </a>
                    <a href="admin-san-pham.html" class="admin-nav-item">
                        <i class="fas fa-box-open"></i> <span>Thông tin Sản Phẩm</span>
                    </a>
                    <a href="admin-thanh-phan.html" class="admin-nav-item">
                        <i class="fas fa-puzzle-piece"></i> <span>Cấu trúc Thành phần</span>
                    </a>
                    <a href="admin-soan-don.html" class="admin-nav-item">
                        <i class="fas fa-tasks"></i> <span>Bảng Soạn Đơn</span>
                    </a>
                    <a href="admin-tai-khoan.html" class="admin-nav-item">
                        <i class="fas fa-users-cog"></i> <span>Quản lý Tài Khoản</span>
                    </a>
                    <a href="admin-set-keo.html" class="admin-nav-item">
                        <i class="fas fa-handshake"></i> <span>Quản lý Set Kèo</span>
                    </a>
                    <a href="admin-quay.html" class="admin-nav-item">
                        <i class="fas fa-dharmachakra"></i> <span>Quản lý Vòng Quay</span>
                    </a>
                    <a href="index.html" class="admin-nav-item" style="margin-top: auto; border-top: 1px solid #34495e;">
                        <i class="fas fa-home"></i> <span>Trở về Cửa hàng</span>
                    </a>
                </nav>
            </aside>
        `;

        // Đánh dấu active cho trang hiện tại
        const currentPath = window.location.pathname.split('/').pop() || 'admin-don-hang.html';
        const navItems = sidebarContainer.querySelectorAll('.admin-nav-item');

        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === currentPath);
        });

        // Trên màn hình điện thoại (<= 768px), mặc định thu gọn Sidebar để bảng dữ liệu hiển thị rộng rãi
        if (window.innerWidth <= 768) {
            const sidebar = document.getElementById('admin-sidebar-panel');
            const mainContent = document.querySelector('.admin-main');
            const showBtn = document.getElementById('btn-show-menu');
            if (sidebar && mainContent && showBtn) {
                sidebar.classList.add('is-hidden');
                mainContent.classList.add('is-expanded');
                showBtn.classList.add('is-visible');
            }
        }
    }
});

// 4. Hàm bật/tắt Menu Sidebar
window.toggleAdminSidebar = function() {
    const sidebar = document.getElementById('admin-sidebar-panel');
    const mainContent = document.querySelector('.admin-main');
    const showBtn = document.getElementById('btn-show-menu');
    const overlay = document.getElementById('admin-sidebar-overlay');

    if (sidebar && mainContent && showBtn) {
        const isHidden = sidebar.classList.toggle('is-hidden');
        mainContent.classList.toggle('is-expanded', isHidden);
        showBtn.classList.toggle('is-visible', isHidden);
        if (overlay) {
            overlay.classList.toggle('active', !isHidden && window.innerWidth <= 768);
        }
    }
};

// 5. Hàm bật/tắt Dark Mode trong Admin
window.toggleAdminDarkMode = function() {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    const icon = document.getElementById('admin-theme-icon');
    const text = document.getElementById('admin-theme-text');
    if (icon) {
        icon.className = `fas ${isDark ? 'fa-sun' : 'fa-moon'}`;
    }
    if (text) {
        text.innerText = isDark ? 'Chế độ Sáng' : 'Chế độ Tối';
    }
};