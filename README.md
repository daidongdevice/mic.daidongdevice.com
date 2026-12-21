# DaiDongShop Microsoft 365 Việt Nam (`mic.daidongdevice.com`)

Trang Landing Page giới thiệu và nhận báo giá các gói bản quyền **Microsoft 365 tại Việt Nam** (đối chiếu trực tiếp trang chính thức `microsoft.com/vi-vn` và đợt cập nhật giá thương mại toàn cầu **01/07/2026**, cập nhật ngày **21/12/2026**):

- **Trạng thái đối tác:** **CÔNG TY TNHH DAIDONG** đã được xác minh **Authorized** trên Microsoft Partner Center (**CSP Associated Partner ID: `7218930`**; đã ký *Microsoft AI Cloud Partner Program agreement* 15/12/2026 & *Microsoft Partner Agreement (CSP)* 21/12/2026). *(Lưu ý: tuyệt đối không công khai Global Partner ID lên website theo quy định Microsoft.)*
- **Microsoft 365 Business (Có Teams — xác nhận live VN 21/12/2026):** Business Basic (`3,50 USD` / toàn cầu `7,00 USD`), Business Standard (`11,20 USD` / toàn cầu `14,00 USD`), Business Premium (`22,00 USD`), Business Standard with Copilot (`23,50 USD`), Business Premium with Copilot (`32,00 USD`), Microsoft 365 Apps for business (`10,00 USD`).
- **Business Không Teams:** Business Basic no Teams (`2,70 USD` tham khảo VN / Mỹ `5,40 USD`), Business Standard no Teams (`8,63 USD` tham khảo VN / Mỹ `10,79 USD`), Business Premium no Teams (`18,79 USD`).
- **Add-on (xác nhận live VN 21/12/2026):** Copilot Business add-on (**ưu đãi `18,00 USD`**, gốc `21,00 USD`), Microsoft Defender for Business (`2,40 USD`), Teams Phone Standard (`10,00 USD`), **Agent 365 (`15,00 USD`)**, **EMS E3 (`12,00 USD`)**, Microsoft 365 Copilot Enterprise (`30,00 USD`).
- **Enterprise (xác nhận live VN 21/12/2026):** Office 365 E1 (`10,00 USD`), **Apps for enterprise (`14,00 USD`)**, Office 365 E3 (`26,00 USD`), Office 365 E5 (`41,00 USD`), Microsoft 365 E3 (`39,00 USD`), Microsoft 365 E5 (`60,00 USD`), Microsoft 365 E7 — Bộ công cụ Frontier (`99,00 USD`), Teams Enterprise (`8,55 USD`).
- **Frontline (Mới bổ sung — tham khảo USD Mỹ 2026):** Microsoft 365 F1 (`3,00 USD` / no Teams `2,50 USD`), Microsoft 365 F3 (`10,00 USD` / no Teams `8,93 USD`).
- **GitHub Copilot (Dev AI — đối chiếu 21/12/2026 theo mô hình GitHub AI Credits, `1 credit = 0,01 USD`):** Business (`19,00 USD` / `1.900 credits`), Enterprise (`39,00 USD` / `3.900 credits`), tham khảo cá nhân Pro (`10,00 USD`), Pro+ (`39,00 USD`), Max (`100,00 USD`) *(có gói Free `0 USD` giới hạn)*.
- **Nhóm mở rộng (Tham khảo USD Mỹ 2026):** Entra ID P1 (`~7,00 USD`), Exchange Online P1 (`~4,00 USD`), Visio P2 (`~15,00 USD`), Planner & Project P3 (`~30,00 USD`), Intune, Purview, Dynamics, Power Platform — hiển thị **"Liên hệ báo giá VNĐ"**.

> **Lưu ý chính sách giá:** Các mức giá USD là giá niêm yết tham khảo (thanh toán theo năm, chưa gồm thuế). Landing page hiển thị **"Liên hệ báo giá"** và chưa đăng giá VNĐ cố định / chưa thu tiền trực tuyến trước khi hoàn tất liên kết nhà phân phối gián tiếp, hóa đơn điện tử và thông báo Bộ Công Thương (`online.gov.vn`).

## Hosting & Triển khai (GitHub Pages)

Trang `mic.daidongdevice.com` hiện được **host trực tiếp bằng GitHub Pages** (không dùng Cloudflare Workers):

- **Repository live:** `https://github.com/daidongdevice/mic.daidongdevice.com`
- **Branch triển khai:** `main`
- **DNS:** `mic.daidongdevice.com` → CNAME `daidongdevice.github.io`
- **Lưu ý file riêng trên repo Pages:** Giữ nguyên `.nojekyll` và `CNAME` (`mic.daidongdevice.com`); không cần đẩy `worker.js`, `build_worker.py`, `deploy.py`, `wrangler.toml`.
- Các file tĩnh cập nhật khi sửa nội dung/bảng giá: `index.html`, `config.js`, `data/services.json`, `data/services_data.js`, `dieu-khoan-su-dung.html`, `chinh-sach-bao-mat.html`, `chinh-sach-hoan-tien-ho-tro.html`, `README.md` (và `css/`, `js/`, `images/` nếu có thay đổi).

*(Các file `build_worker.py`, `deploy.py`, `worker.js`, `wrangler.toml` trong thư mục workspace chỉ còn là cấu hình cũ để tham khảo, không còn dùng để deploy `mic.daidongdevice.com`.)*
