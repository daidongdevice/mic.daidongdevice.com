// ========================================================
// CẤU HÌNH THÔNG TIN PHÁP NHÂN & DANH MỤC MICROSOFT 365 / GITHUB COPILOT
// Domain: mic.daidongdevice.com
// Cập nhật chế độ "Giá liên hệ": 22/12/2026
// ========================================================

const M365_CONFIG = {
  brandName: "DaiDongShop",
  brandTag: "M365 & COPILOT VN",
  domain: "mic.daidongdevice.com",
  brandTitle: "Danh Mục Giải Pháp Microsoft 365 & GitHub Copilot Cho Doanh Nghiệp",
  brandSubtitle: "CÔNG TY TNHH DAIDONG • MST: 3703044856 • Partner ID (CSP): 7218930",
  slogan: "Business (Có & Không Teams) • Copilot / Defender / Agent 365 • Enterprise E1–E7 • Frontline • GitHub Copilot • Domain & Tạo Tenant",

  // Thông tin pháp nhân đầy đủ theo quy định TMĐT
  legalEntity: {
    companyName: "CÔNG TY TNHH DAIDONG",
    taxCode: "3703044856",
    partnerId: "7218930",
    partnerStatus: "Authorized (Microsoft Partner Center — Đã ký MPA CSP 21/12/2026)",
    address: "201 Đường Hai Tháng Chín, Khu phố 3, Phường Bến Cát, TP Hồ Chí Minh, Việt Nam",
    email: "support@daidongdevice.com",
    hotline: "0818 757 306",
    commerceStatus: "Website giới thiệu giải pháp & tiếp nhận yêu cầu báo giá (chưa nhận đặt hàng/thanh toán trực tuyến)"
  },

  // Thông tin liên hệ
  hotline: "0818 757 306",
  hotlineDisplay: "0818 757 306",
  email: "support@daidongdevice.com",
  zaloPhone: "0818 757 306",
  zaloUrl: "https://zalo.me/0818757306",
  messengerUrl: "https://m.me/111950695114048",
  facebookPageUrl: "https://www.facebook.com/profile.php?id=100089377742658",
  supportHours: "Giờ hành chính (Thứ 2 – Thứ 6: 08:00 – 17:30; Thứ 7: 08:00 – 12:00). Ngoài giờ tiếp nhận qua Zalo/Messenger/Email và phản hồi theo điều kiện SLA hợp đồng.",
  address: "201 Đường Hai Tháng Chín, Khu phố 3, Phường Bến Cát, TP Hồ Chí Minh, Việt Nam",

  // Tham chiếu chính sách báo giá
  pricingMeta: {
    updatedDate: "22/12/2026",
    sourceUrl: "https://www.microsoft.com/vi-vn/microsoft-365/business/with-teams-plans-and-pricing",
    enterpriseSourceUrl: "https://www.microsoft.com/vi-vn/microsoft-365/enterprise/microsoft-365-plans-and-pricing",
    currencyNote: "Tất cả sản phẩm áp dụng hình thức Liên hệ báo giá theo số lượng user, chu kỳ thanh toán và nhu cầu triển khai thực tế.",
    vndPolicyNote: "Liên hệ báo giá — Báo giá chi tiết bằng VNĐ (kèm điều kiện thuế/tỷ giá và chương trình ưu đãi hiện hành) sẽ được gửi trực tiếp qua Zalo, Messenger hoặc Email."
  },

  // Danh mục gói Microsoft 365 & GitHub Copilot
  categories: [
    { id: "all", name: "Tất cả gói", icon: "fa-solid fa-layer-group" },
    { id: "business_teams", name: "Business (Có Teams)", icon: "fa-solid fa-briefcase" },
    { id: "business_no_teams", name: "Business (Không Teams)", icon: "fa-solid fa-box-open" },
    { id: "addon", name: "Add-on (Copilot / Defender / AI)", icon: "fa-solid fa-puzzle-piece" },
    { id: "enterprise", name: "Enterprise (O365 & M365)", icon: "fa-solid fa-building" },
    { id: "frontline", name: "Frontline (F1 / F3)", icon: "fa-solid fa-id-badge" },
    { id: "github_copilot", name: "GitHub Copilot (Dev AI)", icon: "fa-brands fa-github" },
    { id: "domain_tenant", name: "Domain & Tạo Tenant", icon: "fa-solid fa-globe" },
    { id: "extended", name: "Nhóm mở rộng", icon: "fa-solid fa-cubes" }
  ],

  // Mức số lượng người dùng gợi ý cho form cấu hình báo giá
  seatPresets: [
    { seats: 5, label: "5 Users", tag: "Nhóm nhỏ" },
    { seats: 10, label: "10 Users", tag: "Startup / SME" },
    { seats: 25, label: "25 Users", tag: "Doanh nghiệp" },
    { seats: 50, label: "50 Users", tag: "Phòng ban" },
    { seats: 100, label: "100 Users", tag: "Tăng trưởng" },
    { seats: 300, label: "300+ Users", tag: "Enterprise" }
  ],

  // Add-on tùy chọn kết hợp trong form yêu cầu báo giá (không niêm yết giá)
  calculatorAddons: [
    { id: "none", name: "Không kèm Add-on bổ sung", usdMonthly: null },
    { id: "addon-defender-business", name: "Microsoft Defender for Business (Liên hệ)", usdMonthly: null },
    { id: "addon-teams-phone", name: "Teams Phone Standard (Liên hệ)", usdMonthly: null },
    { id: "addon-ems-e3", name: "Enterprise Mobility + Security E3 (Liên hệ)", usdMonthly: null },
    { id: "addon-agent-365", name: "Agent 365 (Liên hệ)", usdMonthly: null },
    { id: "addon-copilot-business", name: "Microsoft 365 Copilot Business (Liên hệ)", usdMonthly: null },
    { id: "addon-copilot-enterprise", name: "Microsoft 365 Copilot Enterprise (Liên hệ)", usdMonthly: null },
    { id: "addon-domain-vn", name: "Đăng ký tên miền .vn / .com.vn & cấu hình DNS M365 (Liên hệ)", usdMonthly: null },
    { id: "addon-domain-intl", name: "Đăng ký tên miền quốc tế .com / .net & cấu hình DNS M365 (Liên hệ)", usdMonthly: null },
    { id: "addon-tenant-setup", name: "Dịch vụ khởi tạo Tenant & bảo mật DNS / MFA ban đầu (Liên hệ)", usdMonthly: null }
  ]
};
