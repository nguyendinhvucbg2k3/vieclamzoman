# Hướng dẫn kết nối Website Việc Làm Zô Man với Google Sheets (Miễn phí 100%)

Website đã được tích hợp sẵn cơ chế gửi hồ sơ công nhân ứng tuyển thẳng về **Google Sheets** thông qua **Google Apps Script**. Bạn chỉ cần làm theo 4 bước dưới đây (khoảng 3 phút):

## Bước 1: Tạo Google Sheet quản lý ứng viên
1. Mở [Google Sheets](https://sheets.google.com) và tạo một bảng tính mới (ví dụ đặt tên: **Quản lý Ứng viên - Việc Làm Zô Man**).
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.

## Bước 2: Dán mã xử lý vào Apps Script
1. Xóa toàn bộ đoạn code mặc định trong trình soạn thảo Apps Script.
2. Mở file [google-apps-script.js](file:///h:/My%20Drive/Bộ%20nhận%20diện%20Zô%20Man/website/google-apps-script.js), copy toàn bộ nội dung và dán vào Apps Script.
3. Bấm biểu tượng **Lưu (Ctrl + S)** và đặt tên project (ví dụ: `ZomanRecruitmentAPI`).

## Bước 3: Triển khai (Deploy) thành Web App
1. Bấm nút **Triển khai (Deploy)** ở góc trên bên phải → chọn **Tạo bản triển khai mới (New deployment)**.
2. Ở mục **Chọn loại (Select type)**, bấm biểu tượng bánh răng và chọn **Ứng dụng web (Web app)**.
3. Cấu hình quyền truy cập:
   - **Thực thi dưới danh nghĩa (Execute as):** `Tôi (Me)`
   - **Ai có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)` *(Bắt buộc chọn Anyone để khách vãng lai trên website gửi được form)*.
4. Bấm **Triển khai (Deploy)** → Cấp quyền truy cập Google Sheets cho script (nếu hiện cảnh báo chưa xác minh, chọn *Nâng cao (Advanced)* → *Đi tới... (unsafe)* → *Cho phép*).
5. Copy đường dẫn **URL ứng dụng web (Web app URL)** (có dạng `https://script.google.com/macros/s/AKfycb.../exec`).

## Bước 4: Gắn URL vào website
1. Mở file [data.js](file:///h:/My%20Drive/Bộ%20nhận diện Zô Man/website/data.js).
2. Tìm dòng `googleSheetWebhookUrl: ""` trong `SITE_CONFIG` và dán URL vừa copy vào:
   ```js
   googleSheetWebhookUrl: "https://script.google.com/macros/s/DÁN_MÃ_CỦA_BẠN/exec",
   ```
3. Lưu lại file `data.js`. Từ lúc này:
   - Mỗi khi công nhân bấm **"GỬI ĐĂNG KÝ ĐI LÀM"**, một dòng mới sẽ tự động xuất hiện trong sheet `DonUngTuyen` kèm thời gian, họ tên, SĐT (giữ nguyên số `0` đầu), nhà máy đã chọn, ghi chú/người giới thiệu và trạng thái *"Mới tiếp nhận"*.
   - Mỗi khi bạn đăng nhập **Chế độ Admin** ngay trên website và bấm **Lưu mức thưởng**, toàn bộ dữ liệu thưởng mới cũng được đồng bộ tự động lên sheet `CauHinhDuAn` để mọi ứng viên truy cập từ điện thoại hay máy tính khác đều thấy mức thưởng mới ngay lập tức.
