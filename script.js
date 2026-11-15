function toggleSidebarMenu() {
    const sidebar = document.getElementById('left-sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('modal-open');
    }
}

function toggleSubmenu(element) {
    if (element && element.parentElement) {
        element.parentElement.classList.toggle('open');
    }
}