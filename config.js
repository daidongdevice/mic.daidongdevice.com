// ========================================================
// CẤU HÌNH THÔNG TIN LIÊN HỆ & BẢNG GIÁ MICROSOFT 365 VIỆT NAM
// Domain: mic.daidongdevice.com
// Cập nhật dữ liệu tham khảo: 15/12/2026
// ========================================================

const M365_CONFIG = {
  brandName: "DaiDongShop",
  brandTag: "MICROSOFT 365 VN",
  domain: "mic.daidongdevice.com",
  brandTitle: "Giải Pháp Microsoft 365 & Copilot Bản Quyền Doanh Nghiệp",
  brandSubtitle: "Tư Vấn • Cấp Phép Bản Quyền • Triển Khai Hệ Thống Microsoft 365 Tại Việt Nam",
  slogan: "Business (Có & Không Teams) • Enterprise E1/E3/E5/E7 • Defender & Copilot AI • Xuất Hóa Đơn VAT",

  // Thông tin liên hệ
  hotline: "0818 757 306",
  hotlineDisplay: "0818 757 306",
  zaloPhone: "0818 757 306",
  zaloUrl: "https://zalo.me/0818757306",
  supportHours: "24/7/365 (Phản hồi trong 1-3 phút / Hỗ trợ kỹ thuật Tenant)",
  address: "TP. Hồ Chí Minh, Hà Nội & Triển khai toàn quốc",

  // Thông tin thanh toán tài khoản công ty (MB Bank - VietQR)
  banking: {
    bankId: "MB",
    bankName: "MB Bank (Ngân hàng TMCP Quân Đội)",
    accountNo: "838556868",
    accountName: "CONG TY TNHH DAIDONG",
    qrImage: "./images/qr_mbbank.jpg"
  },

  // Tham chiếu nguồn bảng giá
  pricingMeta: {
    updatedDate: "15/12/2026",
    sourceUrl: "https://www.microsoft.com/vi-vn/microsoft-365/business/with-teams-plans-and-pricing",
    currencyNote: "Giá niêm yết tham khảo USD/người dùng/tháng, thanh toán theo năm, chưa gồm thuế.",
    vndPolicyNote: "Liên hệ báo giá — Chưa đăng giá VNĐ cố định trước khi nhà phân phối xác nhận tỷ giá & margin."
  },

  // Danh mục gói Microsoft 365 theo đúng cấu trúc bảng giá 15/12/2026
  categories: [
    { id: "all", name: "Tất cả gói", icon: "fa-solid fa-layer-group" },
    { id: "business_teams", name: "Business (Có Teams)", icon: "fa-solid fa-briefcase" },
    { id: "business_no_teams", name: "Business (Không Teams)", icon: "fa-solid fa-box-open" },
    { id: "addon", name: "Add-on (Copilot / Defender)", icon: "fa-solid fa-puzzle-piece" },
    { id: "enterprise", name: "Enterprise (O365 & M365)", icon: "fa-solid fa-building" },
    { id: "extended", name: "Nhóm mở rộng (Tham khảo)", icon: "fa-solid fa-cubes" }
  ],

  // Mức số lượng người dùng gợi ý cho bộ dự toán
  seatPresets: [
    { seats: 5, label: "5 Users", tag: "Nhóm nhỏ" },
    { seats: 10, label: "10 Users", tag: "Startup / SME" },
    { seats: 25, label: "25 Users", tag: "Doanh nghiệp" },
    { seats: 50, label: "50 Users", tag: "Phòng ban" },
    { seats: 100, label: "100 Users", tag: "Tăng trưởng" },
    { seats: 300, label: "300+ Users", tag: "Enterprise" }
  ],

  // Add-on tùy chọn kết hợp trong bộ dự toán
  calculatorAddons: [
    { id: "none", name: "Không kèm Add-on bổ sung", usdMonthly: 0 },
    { id: "addon-defender-business", name: "Microsoft Defender for Business (2,40 USD/user/tháng)", usdMonthly: 2.40 },
    { id: "addon-teams-phone", name: "Teams Phone Standard (10,00 USD/user/tháng)", usdMonthly: 10.00 },
    { id: "addon-copilot-business", name: "Copilot Business add-on (21,00 USD/user/tháng — Liên hệ ưu đãi)", usdMonthly: 21.00 },
    { id: "addon-copilot-enterprise", name: "Microsoft 365 Copilot Enterprise (30,00 USD/user/tháng)", usdMonthly: 30.00 }
  ]
};
