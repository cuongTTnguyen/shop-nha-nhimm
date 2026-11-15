function parseGiaSo(gia) {
    if (typeof gia === 'number') return gia;
    return parseInt(String(gia).replace(/\./g, '').replace('đ', '')) || 0;
}

function renderGioHang() {
    const gioHang = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-list');
    const emptyMessage = document.getElementById('cart-empty-message');
    const summary = document.getElementById('cart-summary');

    if (!container) return;

    if (gioHang.length === 0) {
        container.innerHTML = "";
        if (emptyMessage) emptyMessage.style.display = "block";
        if (summary) summary.style.display = "none";
        return;
    }

    if (emptyMessage) emptyMessage.style.display = "none";
    if (summary) summary.style.display = "block";

    let html = "";
    let tongTien = 0;

    gioHang.forEach((item, index) => {
        const giaSo = parseGiaSo(item.gia);
        const thanhTien = giaSo * item.soLuong;
        tongTien += thanhTien;

        html += `
            <div class="cart-item">
                <img src="${item.anh}" alt="${item.ten}">
                <div class="item-info">
                    <h3>${item.ten}</h3>
                    <p>Loại: <strong>${item.loai}</strong></p>
                    <p>Ngôn ngữ: <strong>${item.ngonNgu || 'Tiếng Việt'}</strong></p>
                    <p>Giá: ${item.gia}</p>
                    <div class="qty-control">
                        Số lượng: <strong>${item.soLuong}</strong>
                    </div>
                </div>
                <div class="item-actions">
                    <p class="subtotal">${thanhTien.toLocaleString('vi-VN')}đ</p>
                    <button class="btn-delete" onclick="xoaSanPham(${index})">Xóa</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    const totalEl = document.getElementById('total-amount');
    if (totalEl) totalEl.innerText = tongTien.toLocaleString('vi-VN') + 'đ';
}

function xoaSanPham(index) {
    const gioHang = JSON.parse(localStorage.getItem('cart')) || [];
    gioHang.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(gioHang));
    renderGioHang();
}

function xoaToanBoGio() {
    if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
        localStorage.removeItem('cart');
        renderGioHang();
    }
}

function openInfoModal() {
    const gioHang = JSON.parse(localStorage.getItem('cart')) || [];
    if (gioHang.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        return;
    }
    const modal = document.getElementById('info-modal');
    if (modal) modal.style.display = 'block';
}

function closeInfoModal() {
    const modal = document.getElementById('info-modal');
    if (modal) modal.style.display = 'none';
}

function sendToMessenger() {
    const name = document.getElementById('cus-name').value.trim();
    const phone = document.getElementById('cus-phone').value.trim();
    const address = document.getElementById('cus-address').value.trim();

    if (!name || !phone || !address) {
        alert("Vui lòng điền đầy đủ thông tin để Shop giao hàng nhé!");
        return;
    }

    const gioHang = JSON.parse(localStorage.getItem('cart')) || [];
    let message = `Mình là: ${name}\n📞 SĐT: ${phone}\n📍 Địa chỉ: ${address}\nMình muốn đặt:\n`;

    let tongTien = 0;
    gioHang.forEach((item, index) => {
        const giaSo = parseGiaSo(item.gia);
        tongTien += giaSo * item.soLuong;
        message += `${index + 1}. ${item.ten} [${item.ngonNgu || 'Tiếng Việt'}]\n   Loại: ${item.loai} - SL: ${item.soLuong}\n`;
    });

    message += `\n💰 TỔNG CỘNG: ${tongTien.toLocaleString('vi-VN')}đ`;

    navigator.clipboard.writeText(message).then(() => {
        alert("Đã sao chép đơn hàng và thông tin! Bạn chỉ cần 'Dán' vào Messenger.");
        window.open("https://m.me/cuong.nguyen.687207", '_blank');
        closeInfoModal();
    });
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeInfoModal();
    }
};

window.addEventListener('load', renderGioHang);