// ========================================================
// CẤU HÌNH THÔNG TIN PHÁP NHÂN & BẢNG GIÁ THAM KHẢO MICROSOFT 365 VN
// Domain: mic.daidongdevice.com
// Cập nhật đối chiếu trực tiếp Microsoft Việt Nam: 21/12/2026
// ========================================================

const M365_CONFIG = {
  brandName: "DaiDongShop",
  brandTag: "THAM KHẢO M365 VN",
  domain: "mic.daidongdevice.com",
  brandTitle: "Thông Tin Bảng Giá Tham Khảo Microsoft 365 Tại Việt Nam",
  brandSubtitle: "CÔNG TY TNHH DAIDONG • MST: 3703044856 • Partner ID (CSP): 7218930",
  slogan: "Business (Có & Không Teams) • Add-on Copilot / Defender / Agent 365 • Enterprise E1–E7 • Frontline F1–F3 • GitHub Copilot",

  // Thông tin pháp nhân đầy đủ theo quy định TMĐT
  legalEntity: {
    companyName: "CÔNG TY TNHH DAIDONG",
    taxCode: "3703044856",
    partnerId: "7218930",
    partnerStatus: "Authorized (Microsoft Partner Center — Đã ký MPA CSP 21/12/2026)",
    address: "201 Đường Hai Tháng Chín, Khu phố 3, Phường Bến Cát, TP Hồ Chí Minh, Việt Nam",
    email: "support@daidongdevice.com",
    hotline: "0818 757 306",
    commerceStatus: "Website giới thiệu thông tin tham khảo & tiếp nhận tư vấn (chưa nhận đặt hàng/thanh toán trực tuyến)"
  },

  // Thông tin liên hệ
  hotline: "0818 757 306",
  hotlineDisplay: "0818 757 306",
  email: "support@daidongdevice.com",
  zaloPhone: "0818 757 306",
  zaloUrl: "https://zalo.me/0818757306",
  messengerUrl: "https://m.me/111950695114048",
  facebookPageUrl: "https://www.facebook.com/profile.php?id=100089377742658",
  supportHours: "Giờ hành chính (Thứ 2 – Thứ 6: 08:00 – 17:30; Thứ 7: 08:00 – 12:00). Ngoài giờ tiếp nhận qua Zalo/Email và phản hồi theo điều kiện SLA hợp đồng.",
  address: "201 Đường Hai Tháng Chín, Khu phố 3, Phường Bến Cát, TP Hồ Chí Minh, Việt Nam",

  // Tham chiếu nguồn bảng giá
  pricingMeta: {
    updatedDate: "21/12/2026",
    sourceUrl: "https://www.microsoft.com/vi-vn/microsoft-365/business/with-teams-plans-and-pricing",
    enterpriseSourceUrl: "https://www.microsoft.com/vi-vn/microsoft-365/enterprise/microsoft-365-plans-and-pricing",
    currencyNote: "Giá niêm yết tham khảo USD/người dùng/tháng, thanh toán theo năm, chưa gồm thuế (đối chiếu sau đợt cập nhật giá thương mại toàn cầu 01/07/2026).",
    vndPolicyNote: "Liên hệ báo giá — Chưa đăng giá VNĐ cố định và chưa nhận thanh toán trực tuyến trước khi hoàn tất liên kết nhà phân phối gián tiếp, hóa đơn điện tử & thông báo Bộ Công Thương."
  },

  // Danh mục gói Microsoft 365 theo đúng cấu trúc bảng giá 21/12/2026
  categories: [
    { id: "all", name: "Tất cả gói", icon: "fa-solid fa-layer-group" },
    { id: "business_teams", name: "Business (Có Teams)", icon: "fa-solid fa-briefcase" },
    { id: "business_no_teams", name: "Business (Không Teams)", icon: "fa-solid fa-box-open" },
    { id: "addon", name: "Add-on (Copilot / Defender / AI)", icon: "fa-solid fa-puzzle-piece" },
    { id: "enterprise", name: "Enterprise (O365 & M365)", icon: "fa-solid fa-building" },
    { id: "frontline", name: "Frontline (F1 / F3)", icon: "fa-solid fa-id-badge" },
    { id: "github_copilot", name: "GitHub Copilot (Dev AI)", icon: "fa-brands fa-github" },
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
    { id: "addon-ems-e3", name: "Enterprise Mobility + Security E3 (12,00 USD/user/tháng)", usdMonthly: 12.00 },
    { id: "addon-agent-365", name: "Agent 365 (15,00 USD/user/tháng)", usdMonthly: 15.00 },
    { id: "addon-copilot-business", name: "Microsoft 365 Copilot Business (18,00 USD ưu đãi — gốc 21,00 USD)", usdMonthly: 18.00 },
    { id: "addon-copilot-enterprise", name: "Microsoft 365 Copilot Enterprise (30,00 USD/user/tháng)", usdMonthly: 30.00 }
  ]
};
