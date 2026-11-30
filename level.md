# ĐẶC TẢ KỸ THUẬT: HỆ THỐNG CẤP BẬC (LEVEL), DANH HIỆU & KHUNG ẢNH ĐẠI DIỆN — ROOT VIỆT NAM

> **Mục tiêu tài liệu:** Cung cấp bản thiết kế dữ liệu, công thức tính toán, luồng nghiệp vụ và danh sách tác vụ kiểm thử (Checkbox) chuẩn xác để AI hoặc lập trình viên triển khai đồng bộ trên kiến trúc **Multi-Page HTML + Vanilla JS + Firebase Firestore** của dự án `ROOT Việt Nam`.

---

## 1. TỔNG QUAN KIẾN TRÚC & PHẠM VI TÁC ĐỘNG

* **Nền tảng lưu trữ:** Firebase Firestore (Collection chính: `tai-khoan`, `users-vong-quay`, `binh-luan-phe`, `faq-comments`, `set-keo`, `don-hang`, `phe-cho-duyet`).
* **Tệp dữ liệu/logic dùng chung mới đề xuất:** `gamification-helper.js` (chứa cấu hình Level, Danh hiệu, CSS Khung ảnh, hàm cộng EXP & kiểm tra lên cấp).
* **Các trang HTML chịu tác động trực tiếp:**
  * `tai-khoan.html`: Giao diện hồ sơ cá nhân, thanh EXP, tủ đồ (Avatar, Khung ảnh, Danh hiệu, Huy hiệu), lịch sử nhận EXP.
  * `admin-tai-khoan.html`: Công cụ Admin cộng/trừ EXP, gắn danh hiệu đặc biệt, mở khóa khung VIP/Ủng hộ.
  * `phe-chi-tiet.html`, `thong-tin.html`, `set-keo.html`: Hiển thị đồng bộ `Avatar + Khung ảnh + Level + Danh hiệu` cạnh tên người dùng.
  * `vong-quay.html` & `admin-quay.html`: Nhận +1 lượt quay khi lên cấp; thêm loại phần thưởng `"Khung ảnh hiếm"`.
  * `gio-hang.html`: Áp dụng ưu đãi giảm giá thành viên theo cấp bậc/chi tiêu & nhận Voucher mốc Cấp 10, Cấp 20.

---

## 2. MÔ HÌNH DỮ LIỆU FIRESTORE (DATA SCHEMA)

### 2.1. Mở rộng Document trong Collection `tai-khoan/{uid}`
```json
{
  "email": "player@example.com",
  "nickname": "Bá Tước Mèo Mun",
  "role": "user",
  "avatarUrl": "images/factionImage/nu-ba-tuoc-meo.png",
  "equippedFrame": "frame-leaf",
  "unlockedFrames": ["frame-wood", "frame-leaf"],
  "equippedTitle": "rank-auto",
  "specialTitles": ["Nhà Thiết Kế Tài Ba"],
  "badges": ["first-comment", "fanmade-creator"],
  "favoriteFaction": "Nữ Bá Tước Mèo",
  "playRegion": "Hải Phòng",
  "exp": 320,
  "level": 5,
  "totalSpent": 1250000,
  "lastCheckInDate": "2026-11-30",
  "expHistory": [
    {
      "action": "Điểm danh hằng ngày",
      "amount": 10,
      "timestamp": "2026-11-30T08:00:00.000Z"
    }
  ]
}
```

---

## 3. CÔNG THỨC TÍNH LEVEL, NGUỒN EXP & PHẦN THƯỞNG

### 3.1. Bảng nguồn nhận điểm EXP
| Hành động | Điều kiện kích hoạt | Điểm EXP | Giới hạn / Chống gian lận |
| :--- | :--- | :---: | :--- |
| **Điểm danh hằng ngày** | Bấm nút *"Điểm danh"* tại `tai-khoan.html` (hoặc tự động khi đăng nhập lần đầu trong ngày) | **+10 EXP** | Tối đa 1 lần / ngày (so sánh chuỗi `YYYY-MM-DD`) |
| **Bình luận / Mẹo chơi** | Gửi đánh giá ở `phe-chi-tiet.html` hoặc bình luận ở `thong-tin.html` (FAQ) | **+25 EXP** | Tối đa 3 lần nhận EXP / ngày để tránh spam |
| **Duyệt phe Fanmade** | Admin bấm duyệt bài trong `admin-them-phe.html` | **+100 EXP** | Cộng 1 lần duy nhất khi chuyển trạng thái sang Đã duyệt |
| **Mua hàng hoàn thành** | Admin chuyển trạng thái đơn hàng sang `"Hoàn thành"` trong `admin-don-hang.html` | **+10 EXP / 10.000đ** | Tính theo `Math.floor(tongTienThucTe / 10000) * 10`, đánh dấu `daCongExp: true` trên đơn hàng để không cộng trùng |

### 3.2. Công thức tính mốc EXP theo Cấp độ (Level Formula)
* **EXP cần để vượt qua Cấp $L$ (từ $L \rightarrow L+1$):**
  $$\text{EXP}_{\text{next}}(L) = L \times 100$$
  *(Ví dụ: Cấp 1 lên 2 cần `100 EXP`; Cấp 4 lên 5 cần `400 EXP`; Cấp 5 lên 6 cần `500 EXP`).*
* **Tổng EXP tích lũy tối thiểu để đạt Cấp $L$:**
  $$\text{EXP}_{\text{total}}(L) = 50 \times L \times (L - 1)$$
* **Tính phần trăm thanh tiến trình (Progress Bar):**
  $$\text{Progress (\%)} = \min\left(100, \left\lfloor \frac{\text{EXP}_{\text{currentInLevel}}}{\text{EXP}_{\text{next}}(L)} \times 100 \right\rfloor\right)$$

### 3.3. Quyền lợi tự động khi Lên Cấp (Level Up Triggers)
* **Mỗi lần tăng +1 Level:** Tự động cộng `+1` vào trường `luotQuay` trong collection `users-vong-quay/{uid}` và ghi thông báo chúc mừng.
* **Mở khóa Khung ảnh & Danh hiệu:** Tự động thêm ID khung tương ứng vào mảng `unlockedFrames` của `tai-khoan/{uid}`.
* **Mốc Cấp 10:** Tự động thêm Voucher `"GIAM10_LV10"` (Giảm 10% tối đa 50.000đ) vào kho quà `users-vong-quay/{uid}.gifts`.
* **Mốc Cấp 20:** Tự động thêm Voucher `"GIAM15_LV20"` (Giảm 15% tối đa 100.000đ) vào kho quà `users-vong-quay/{uid}.gifts`.
* **Ưu đãi mua sắm theo hạng chi tiêu (`totalSpent`):**
  * Tổng chi tiêu $\ge 500.000\text{đ}$: Giảm thêm **3%** hóa đơn tại `gio-hang.html`.
  * Tổng chi tiêu $\ge 1.500.000\text{đ}$: Giảm thêm **5%** hóa đơn tại `gio-hang.html`.
  * Tổng chi tiêu $\ge 3.000.000\text{đ}$: Giảm thêm **8%** hóa đơn tại `gio-hang.html`.

---

## 4. DANH MỤC DANH HIỆU, AVATAR & KHUNG ẢNH CSS

### 4.1. Danh hiệu Woodland (Rank Titles)
* **Tự động theo Cấp độ:**
  * Cấp `1 – 4`: **Cư Dân**
  * Cấp `5 – 9`: **Vagabond**
  * Cấp `10 – 19`: **Chiến binh**
  * Cấp `20 – 29`: **Lãnh đạo**
  * Cấp `30+`: **Bá tước**
* **Danh hiệu đặc biệt (Admin gắn thủ công hoặc mở khóa qua sự kiện):**
  * `Nhà Thiết Kế Tài Ba` (Tự động mở khóa khi có phe Fanmade được duyệt).
  * `Mạnh Thường Quân` (Admin gắn cho người ủng hộ qua `ung-ho.html`).
  * `Quản Trị Viên` (Dành riêng cho tài khoản Admin).

### 4.2. Bộ sưu tập Avatar & Khung ảnh (CSS Effects)
* **Avatar Phe phái:** Đọc danh sách ảnh từ thư mục `images/factionImage/` (kết hợp danh sách phe từ `factions.js` / Firestore) để người dùng chọn 1 làm ảnh đại diện.
* **Danh sách Khung ảnh (Avatar Frames):**
  1. `frame-wood` (**Khung Gỗ Mộc Mạc** — Mở khóa mặc định Cấp 1): Viền nâu gỗ sồi tĩnh (`#8d6e63`), đổ bóng nhẹ.
  2. `frame-leaf` (**Khung Lá Rừng** — Mở khóa Cấp 5): Viền xanh lá (`#2ecc71`), hiệu ứng nhịp thở phát sáng (`@keyframes pulseGlow`).
  3. `frame-bronze` (**Khung Đồng Cổ Điển** — Mở khóa Cấp 10): Viền ánh kim đồng (`#cd7f32`), hiệu ứng vệt sáng quét chéo (`shimmer`).
  4. `frame-gold` (**Khung Vàng Hoàng Gia** — Mở khóa Cấp 20): Viền vàng kim xoay hào quang (`conic-gradient` + `spin`).
  5. `frame-diamond` (**Khung Kim Cương Woodland** — Mở khóa Cấp 30): Viền xanh ngọc bích đa sắc chuyển màu liên tục + tia sáng lấp lánh.
  6. `frame-event-fire` (**Khung Lửa Rừng Hiếm** — Trúng từ `vong-quay.html`): Hiệu ứng viền lửa cam đỏ chuyển động rực rỡ.
  7. `frame-vip-patron` (**Khung Mạnh Thường Quân VIP** — Admin cấp tay): Viền tím hoàng gia kèm vương miện nhỏ phía trên avatar.

---

## 5. VÍ DỤ INPUT / OUTPUT CHUẨN ĐỂ KIỂM THỬ LOGIC

### Ví dụ 1: Cộng EXP từ đơn hàng hoàn thành & Kích hoạt Lên cấp
* **Input:**
  * User hiện tại: `{ level: 4, exp: 350, totalSpent: 400000, unlockedFrames: ["frame-wood"] }`
  * Sự kiện: Admin chuyển đơn hàng trị giá `150.000đ` sang trạng thái `"Hoàn thành"`.
* **Xử lý:**
  1. `expEarned = Math.floor(150000 / 10000) * 10 = +150 EXP`.
  2. `newExp = 350 + 150 = 500 EXP`.
  3. Mốc Cấp 4 $\rightarrow$ 5 cần `4 * 100 = 400 EXP`. Vì `500 >= 400`, user thăng lên **Cấp 5**, EXP dư trong cấp mới là `500 - 400 = 100 / 500 EXP` (`20%`).
  4. `newTotalSpent = 400000 + 150000 = 550.000đ` ($\ge 500.000\text{đ} \rightarrow$ mở khóa chiết khấu thành viên **3%**).
* **Output (Dữ liệu cập nhật lên Firestore):**
  * `tai-khoan/{uid}`: `{ level: 5, exp: 100, totalSpent: 550000, unlockedFrames: ["frame-wood", "frame-leaf"] }`
  * `users-vong-quay/{uid}`: `luotQuay` tăng thêm `+1`.
  * Giao diện `tai-khoan.html`: Thanh tiến trình hiển thị `Level 5 — 100 / 500 EXP (20%)`, danh hiệu tự động đổi thành **Vagabond**, mở khóa **Khung Lá Rừng**.

### Ví dụ 2: Render thẻ người dùng đồng bộ tại Bình luận / Set Kèo
* **Input:**
  ```json
  {
    "nickname": "Cường Nguyễn",
    "avatarUrl": "images/factionImage/vuong-trieu-to-chim.png",
    "equippedFrame": "frame-gold",
    "level": 22,
    "equippedTitle": "Quản Trị Viên",
    "favoriteFaction": "Vương Triều Tổ Chim",
    "playRegion": "Hải Phòng"
  }
  ```
* **Output (HTML Component render ra giao diện):**
  ```html
  <div class="user-profile-badge">
    <div class="avatar-wrapper frame-gold">
      <img src="images/factionImage/vuong-trieu-to-chim.png" alt="Cường Nguyễn">
      <span class="level-pill">Lv.22</span>
    </div>
    <div class="user-meta">
      <div class="user-name-row">
        <strong>Cường Nguyễn</strong>
        <span class="rank-tag special-title">👑 Quản Trị Viên</span>
      </div>
      <div class="user-sub-info">
        <span>🦅 Vương Triều Tổ Chim</span> • <span>📍 Hải Phòng</span>
      </div>
    </div>
  </div>
  ```

### Ví dụ 3: Trúng Khung ảnh hiếm trên Vòng quay may mắn
* **Input:** User quay trúng ô phần thưởng có cấu hình `{ type: "frame", frameId: "frame-event-fire", label: "Khung Lửa Rừng Hiếm" }`.
* **Xử lý:** Kiểm tra mảng `unlockedFrames` của user:
  * *Trường hợp A (Chưa sở hữu):* Thêm `"frame-event-fire"` vào `unlockedFrames` và thông báo *"Chúc mừng! Bạn đã mở khóa vĩnh viễn Khung Lửa Rừng Hiếm"*.
  * *Trường hợp B (Đã sở hữu trùng):* Tự động quy đổi thành `+50 EXP` (hoặc `+1 lượt quay`) để người chơi không bị mất quyền lợi.

---

## 6. CHECKLIST TRIỂN KHAI TỪNG GIAI ĐOẠN (EXECUTION ROADMAP)

### Giai đoạn 1: Core Engine & CSS Hiệu ứng (`gamification-helper.js` & `style.css`)
- [ ] Tạo tệp `gamification-helper.js` chứa bảng cấu hình Level, Danh hiệu, Danh sách Khung ảnh và hàm `addUserExp(uid, actionName, expAmount)`.
- [ ] Xây dựng bộ class CSS cho 7 loại khung ảnh (`frame-wood`, `frame-leaf`, `frame-bronze`, `frame-gold`, `frame-diamond`, `frame-event-fire`, `frame-vip-patron`) hoạt động chuẩn trên cả Chế độ Sáng và Chế độ Tối (Dark Mode).
- [ ] Viết hàm `renderUserIdentity(userData, options)` dùng chung để xuất HTML hiển thị Avatar + Khung + Level + Danh hiệu ở mọi trang.

### Giai đoạn 2: Hồ sơ Tài khoản & Quản trị (`tai-khoan.html` & `admin-tai-khoan.html`)
- [ ] Nâng cấp `tai-khoan.html`: Thêm khu vực chỉnh sửa **Nickname**, **Phe yêu thích nhất**, **Khu vực chơi**.
- [ ] Thêm **Thanh tiến trình Level/EXP** trực quan và nút **Điểm danh hằng ngày (+10 EXP)**.
- [ ] Xây dựng **Tủ đồ cá nhân** gồm 3 tab: *Chọn Avatar Phe phái*, *Kho Khung ảnh (Trang bị / Tháo)*, và *Danh hiệu & Huy hiệu*.
- [ ] Thêm tab **Lịch sử nhận EXP** hiển thị 20 giao dịch điểm gần nhất.
- [ ] Nâng cấp `admin-tai-khoan.html`: Cho phép Admin cộng/trừ EXP thủ công, gắn Danh hiệu đặc biệt (`Mạnh Thường Quân`, `Nhà Thiết Kế Tài Ba`...) và mở khóa Khung ảnh VIP cho từng tài khoản.

### Giai đoạn 3: Tích hợp Cộng đồng & Duyệt nội dung (`phe-chi-tiet.html`, `thong-tin.html`, `set-keo.html`, `admin-them-phe.html`)
- [ ] Gắn hàm cộng `+25 EXP` (giới hạn 3 lần/ngày) khi người dùng đăng bình luận ở `phe-chi-tiet.html` và `thong-tin.html`.
- [ ] Hiển thị thẻ `Avatar + Khung ảnh + Level + Danh hiệu` tại danh sách bình luận và bài đăng tìm người chơi ở `set-keo.html` (kèm tag *Phe yêu thích* & *Khu vực chơi*).
- [ ] Gắn hàm cộng `+100 EXP` và mở khóa danh hiệu `"Nhà Thiết Kế Tài Ba"` trong `admin-them-phe.html` khi Admin bấm duyệt phe Fanmade.

### Giai đoạn 4: Tích hợp Cửa hàng & Vòng quay (`admin-don-hang.html`, `gio-hang.html`, `admin-quay.html`, `vong-quay.html`, `firestore.rules`)
- [ ] Cập nhật `admin-don-hang.html`: Khi Admin đổi trạng thái đơn hàng thành `"Hoàn thành"`, tự động cộng `+10 EXP / 10.000đ` và cộng dồn `totalSpent` cho khách hàng (có cờ chống cộng trùng).
- [ ] Cập nhật `gio-hang.html`: Tự động nhận diện mức chiết khấu thành viên (`3%`, `5%`, `8%`) theo `totalSpent` và trừ trực tiếp vào tổng thanh toán.
- [ ] Cập nhật `admin-quay.html` & `vong-quay.html`: Hỗ trợ cấu hình phần thưởng loại `"Khung ảnh hiếm"`, tự động mở khóa vào tủ đồ tài khoản khi quay trúng (hoặc hoàn `+50 EXP` nếu đã có).
- [ ] Cập nhật `firestore.rules`: Cho phép user cập nhật các trường hồ sơ cá nhân (`nickname`, `avatarUrl`, `equippedFrame`, `equippedTitle`, `favoriteFaction`, `playRegion`) và nhận EXP hợp lệ, đồng thời khóa chặt quyền tự sửa `role` hoặc tự gắn danh hiệu đặc biệt của Admin.