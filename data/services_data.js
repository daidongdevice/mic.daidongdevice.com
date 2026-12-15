// Dữ liệu Bảng giá Microsoft 365 tại Việt Nam — bản sửa 15/12/2026
// Nguồn: Microsoft Việt Nam (thanh toán theo năm, chưa gồm thuế)
// Lưu ý: Không đăng giá VNĐ cố định; hiển thị giá USD niêm yết tham khảo + "Liên hệ báo giá" VNĐ.

const M365_SERVICES = [
  // =====================================================
  // 1. MICROSOFT 365 BUSINESS (CÓ TEAMS)
  // =====================================================
  {
    id: "m365-business-basic",
    name: "Microsoft 365 Business Basic",
    category: "business_teams",
    badge: "Giá VN tối ưu (-50%)",
    highlight: false,
    usdMonthly: 3.50,
    globalUsdNote: "Giá Mỹ/toàn cầu: 7,00 USD — Giá Việt Nam chỉ 3,50 USD",
    priceDisplayUsd: "3,50 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Email doanh nghiệp tên miền riêng (50 GB), Microsoft Teams họp trực tuyến và bộ ứng dụng Office bản Web/Mobile cùng 1 TB OneDrive.",
    specs: [
      { label: "Nhóm gói", val: "Business (Có Teams)" },
      { label: "Ứng dụng Office", val: "Word, Excel, PowerPoint (Web & Mobile)" },
      { label: "Email & Lưu trữ", val: "Exchange 50 GB + OneDrive 1 TB" },
      { label: "Họp trực tuyến", val: "Microsoft Teams (tối đa 300 người)" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Giá niêm yết Việt Nam 3,50 USD (tiết kiệm 50% so với mức toàn cầu 7,00 USD)",
      "Email chuyên nghiệp @tencongty.vn chống spam, bảo mật cao",
      "Hỗ trợ tối đa 300 người dùng trên một Tenant doanh nghiệp",
      "Phù hợp nhân sự văn phòng làm việc trình duyệt & di động"
    ]
  },
  {
    id: "m365-business-standard",
    name: "Microsoft 365 Business Standard",
    category: "business_teams",
    badge: "Phổ biến nhất",
    highlight: true,
    usdMonthly: 11.20,
    globalUsdNote: "Giá toàn cầu: 14,00 USD — Giá Việt Nam chỉ 11,20 USD",
    priceDisplayUsd: "11,20 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Đầy đủ bộ ứng dụng Office cài đặt trên máy tính (Desktop), Email doanh nghiệp, Microsoft Teams, Clipchamp và cộng tác thời gian thực.",
    specs: [
      { label: "Nhóm gói", val: "Business (Có Teams)" },
      { label: "Ứng dụng Office", val: "Desktop (PC/Mac) + Web + Mobile" },
      { label: "Số thiết bị / user", val: "5 PC/Mac + 5 Tablet + 5 Phone" },
      { label: "Email & Lưu trữ", val: "Exchange 50 GB + OneDrive 1 TB" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Giá niêm yết Việt Nam 11,20 USD (tối ưu hơn mức 14,00 USD toàn cầu)",
      "Cài đặt đầy đủ Word, Excel, PowerPoint, Outlook bản Desktop chính hãng",
      "Bao gồm Microsoft Teams tổ chức hội thảo Webinar & ghi hình cuộc họp",
      "Công cụ thiết kế & chỉnh sửa video doanh nghiệp Microsoft Loop, Clipchamp"
    ]
  },
  {
    id: "m365-business-premium",
    name: "Microsoft 365 Business Premium",
    category: "business_teams",
    badge: "Bảo mật toàn diện",
    highlight: false,
    usdMonthly: 22.00,
    globalUsdNote: "Giá niêm yết Microsoft Việt Nam (có Teams)",
    priceDisplayUsd: "22,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Toàn bộ tính năng Business Standard cộng thêm quản trị thiết bị Intune, bảo vệ danh tính Entra ID P1 và chống mã độc Microsoft Defender.",
    specs: [
      { label: "Nhóm gói", val: "Business (Có Teams)" },
      { label: "Office & Teams", val: "Đầy đủ Desktop, Web, Mobile + Teams" },
      { label: "Bảo mật nâng cao", val: "Microsoft Defender for Business" },
      { label: "Quản trị MDM", val: "Microsoft Intune & Entra ID P1" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Chống ransomware, phishing, tệp đính kèm độc hại thời gian thực",
      "Quản lý thiết bị công ty từ xa (MDM/MAM) và xóa dữ liệu khi mất máy",
      "Phân loại, mã hóa tài liệu nhạy cảm bằng Microsoft Purview Information Protection",
      "Tối ưu cho doanh nghiệp 10–300 nhân sự yêu cầu tiêu chuẩn an toàn thông tin"
    ]
  },
  {
    id: "m365-business-standard-copilot",
    name: "Business Standard with Copilot",
    category: "business_teams",
    badge: "Tích hợp Copilot AI",
    highlight: false,
    usdMonthly: 23.50,
    globalUsdNote: "Gói gộp Business Standard + Microsoft 365 Copilot",
    priceDisplayUsd: "23,50 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Trọn bộ Microsoft 365 Business Standard kèm trợ lý AI Microsoft 365 Copilot tích hợp sâu trong Word, Excel, PowerPoint, Outlook và Teams.",
    specs: [
      { label: "Nhóm gói", val: "Business (Có Teams + Copilot)" },
      { label: "Ứng dụng", val: "Office Desktop + Teams + Copilot AI" },
      { label: "Email & Cloud", val: "Exchange 50 GB + OneDrive 1 TB" },
      { label: "AI hỗ trợ", val: "Tóm tắt họp Teams, phân tích Excel, soạn thảo" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Tự động ghi chú, tóm tắt biên bản và giao việc sau cuộc họp Microsoft Teams",
      "Tạo slide PowerPoint từ tài liệu Word và phân tích bảng dữ liệu Excel nhanh",
      "Bảo vệ dữ liệu doanh nghiệp chuẩn Enterprise (không dùng dữ liệu để train AI công cộng)",
      "Giải pháp trọn gói tiết kiệm chi phí so với mua rời từng thành phần"
    ]
  },
  {
    id: "m365-business-premium-copilot",
    name: "Business Premium with Copilot",
    category: "business_teams",
    badge: "AI + Bảo mật cao cấp",
    highlight: false,
    usdMonthly: 32.00,
    globalUsdNote: "Gói gộp Business Premium + Microsoft 365 Copilot",
    priceDisplayUsd: "32,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Gói Business cao cấp nhất kết hợp bảo mật đa lớp Microsoft Defender, quản trị Intune và sức mạnh AI Microsoft 365 Copilot toàn diện.",
    specs: [
      { label: "Nhóm gói", val: "Business (Có Teams + Copilot)" },
      { label: "Bảo mật & MDM", val: "Defender for Business + Intune + Entra ID P1" },
      { label: "Trí tuệ nhân tạo", val: "Microsoft 365 Copilot tích hợp toàn bộ" },
      { label: "Giới hạn user", val: "Tối đa 300 người dùng" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Kết hợp năng suất AI vượt trội và lớp khiên bảo mật dữ liệu doanh nghiệp",
      "Kiểm soát quyền truy cập có điều kiện (Conditional Access) trước khi AI truy xuất file",
      "Phù hợp Ban Giám đốc, tài chính, pháp chế và đội ngũ vận hành chuyên sâu",
      "Triển khai nhanh trên Tenant Microsoft 365 hiện hữu hoặc tạo mới"
    ]
  },
  {
    id: "m365-apps-for-business",
    name: "Microsoft 365 Apps for business",
    category: "business_teams",
    badge: "Thuần Office Desktop",
    highlight: false,
    usdMonthly: 10.00,
    globalUsdNote: "Không bao gồm Email Exchange & Microsoft Teams",
    priceDisplayUsd: "10,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Bộ ứng dụng Office bản quyền cài đặt trên máy tính (Word, Excel, PowerPoint, Outlook, Access) kèm 1 TB lưu trữ đám mây OneDrive.",
    specs: [
      { label: "Nhóm gói", val: "Business Apps" },
      { label: "Ứng dụng Desktop", val: "Word, Excel, PowerPoint, Outlook, Access" },
      { label: "Lưu trữ Cloud", val: "1 TB OneDrive for Business / user" },
      { label: "Email Exchange / Teams", val: "Không bao gồm (chỉ app Office)" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Cài đặt tối đa 5 PC/Mac, 5 máy tính bảng và 5 điện thoại cho mỗi người dùng",
      "Luôn cập nhật phiên bản Office mới nhất thay thế gói mua đứt cũ",
      "Lý tưởng cho doanh nghiệp đã có hệ thống Email/Chat riêng nhưng cần Office bản quyền",
      "Xuất hóa đơn VAT và chứng nhận bản quyền hợp pháp khi kiểm tra phần mềm"
    ]
  },

  // =====================================================
  // 2. BUSINESS KHÔNG TEAMS (GIÁ VIỆT NAM)
  // =====================================================
  {
    id: "m365-business-basic-no-teams",
    name: "Business Basic (no Teams)",
    category: "business_no_teams",
    badge: "Không gồm Teams",
    highlight: false,
    usdMonthly: 2.70,
    globalUsdNote: "Giá Việt Nam dành cho phiên bản không kèm Teams",
    priceDisplayUsd: "2,70 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Email doanh nghiệp Exchange Online 50 GB, 1 TB OneDrive và Office bản Web/Mobile với mức chi phí tối ưu nhất khi không cần Teams.",
    specs: [
      { label: "Nhóm gói", val: "Business không Teams (Giá VN)" },
      { label: "Ứng dụng Office", val: "Word, Excel, PowerPoint (Web & Mobile)" },
      { label: "Email & Cloud", val: "Exchange 50 GB + OneDrive 1 TB" },
      { label: "Microsoft Teams", val: "Không bao gồm (có thể mua rời nếu cần)" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Tiết kiệm chi phí bản quyền khi công ty đã dùng Zoom, Google Meet hoặc Zalo",
      "Đầy đủ hệ thống Email tên miền riêng chuẩn Microsoft Exchange Online",
      "Chia sẻ tài liệu, cộng tác trực tuyến trên SharePoint & OneDrive 1 TB",
      "Hỗ trợ tối đa 300 tài khoản trên cùng Tenant doanh nghiệp"
    ]
  },
  {
    id: "m365-business-standard-no-teams",
    name: "Business Standard (no Teams)",
    category: "business_no_teams",
    badge: "Tiết kiệm tối đa",
    highlight: true,
    usdMonthly: 8.63,
    globalUsdNote: "Giá Việt Nam — Tiết kiệm đáng kể so với bản có Teams (11,20 USD)",
    priceDisplayUsd: "8,63 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Đầy đủ Office Desktop (Word, Excel, PowerPoint, Outlook), Email 50 GB và 1 TB OneDrive, loại bỏ Teams để tối ưu ngân sách doanh nghiệp.",
    specs: [
      { label: "Nhóm gói", val: "Business không Teams (Giá VN)" },
      { label: "Ứng dụng Office", val: "Desktop (PC/Mac) + Web + Mobile" },
      { label: "Email & Cloud", val: "Exchange 50 GB + OneDrive 1 TB" },
      { label: "Microsoft Teams", val: "Không bao gồm" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Mức giá tham chiếu chỉ 8,63 USD/user/tháng so với 11,20 USD của bản có Teams",
      "Đáp ứng hoàn hảo nhu cầu Office cài máy và Email doanh nghiệp chuyên nghiệp",
      "Tạo lịch hẹn tự động Microsoft Bookings & không gian làm việc SharePoint",
      "Dễ dàng nâng cấp hoặc mua bổ sung Teams khi doanh nghiệp phát sinh nhu cầu"
    ]
  },
  {
    id: "m365-business-premium-no-teams",
    name: "Business Premium (no Teams)",
    category: "business_no_teams",
    badge: "Bảo mật không Teams",
    highlight: false,
    usdMonthly: 18.79,
    globalUsdNote: "Giá Việt Nam dành cho phiên bản không kèm Teams",
    priceDisplayUsd: "18,79 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Đầy đủ Office Desktop, Email doanh nghiệp và hệ sinh thái bảo mật Defender + Intune + Entra ID P1, tối ưu chi phí khi không dùng Teams.",
    specs: [
      { label: "Nhóm gói", val: "Business không Teams (Giá VN)" },
      { label: "Office & Email", val: "Office Desktop + Exchange 50 GB + 1 TB" },
      { label: "Bảo mật & MDM", val: "Defender for Business + Intune + Entra P1" },
      { label: "Microsoft Teams", val: "Không bao gồm" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Giảm hơn 3,20 USD/user/tháng so với Business Premium bản có Teams",
      "Bảo vệ toàn diện điểm cuối (Endpoint), email và dữ liệu doanh nghiệp",
      "Hỗ trợ Windows Autopilot, Azure Virtual Desktop và BitLocker quản trị tập trung",
      "Phù hợp doanh nghiệp chú trọng an ninh mạng nhưng đã chuẩn hóa nền tảng họp khác"
    ]
  },

  // =====================================================
  // 3. ADD-ON KIỂM TRA ĐƯỢC TRÊN TRANG VIỆT NAM
  // =====================================================
  {
    id: "addon-defender-business",
    name: "Microsoft Defender for Business",
    category: "addon",
    badge: "Giá VN 2,40 USD",
    highlight: false,
    usdMonthly: 2.40,
    globalUsdNote: "Giá Việt Nam: 2,40 USD (thay vì 3,00 USD giá toàn cầu)",
    priceDisplayUsd: "2,40 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Giải pháp bảo mật điểm cuối EDR cấp doanh nghiệp cho tối đa 5 thiết bị/người dùng (Windows, macOS, iOS, Android), chống mã độc tống tiền.",
    specs: [
      { label: "Nhóm gói", val: "Add-on Bảo mật (Giá VN)" },
      { label: "Số thiết bị", val: "Tối đa 5 thiết bị / người dùng" },
      { label: "Công nghệ", val: "EDR, Threat & Vulnerability Management" },
      { label: "Tích hợp", val: "Bổ sung cho Basic / Standard hoặc dùng độc lập" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Giá niêm yết Việt Nam 2,40 USD (thấp hơn mức 3,00 USD toàn cầu)",
      "Tự động phát hiện, cô lập và xử lý mối đe dọa ransomware trên máy trạm",
      "Tường lửa thế hệ mới và đánh giá lỗ hổng bảo mật theo thời gian thực",
      "Tiết kiệm hơn khi gắn kèm gói Business Basic / Standard"
    ]
  },
  {
    id: "addon-teams-phone-standard",
    name: "Teams Phone Standard",
    category: "addon",
    badge: "Tổng đài Cloud",
    highlight: false,
    usdMonthly: 10.00,
    globalUsdNote: "Add-on kiểm tra trên trang Microsoft Việt Nam",
    priceDisplayUsd: "10,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Biến Microsoft Teams thành hệ thống tổng đài doanh nghiệp trên nền tảng đám mây: định tuyến cuộc gọi, trả lời tự động (Auto Attendant) và thư thoại.",
    specs: [
      { label: "Nhóm gói", val: "Add-on Thoại (Teams Phone)" },
      { label: "Tính năng cốt lõi", val: "Cloud PBX, Call Queues, Auto Attendant" },
      { label: "Kết nối ngoài", val: "Hỗ trợ Direct Routing / SIP Trunk VN" },
      { label: "Yêu cầu nền", val: "Gói có Microsoft Teams hoặc Teams Enterprise" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Nghe gọi trực tiếp qua ứng dụng Teams trên PC, di động hoặc điện thoại bàn IP",
      "Chuyển tiếp cuộc gọi thông minh, ghi âm và phân tích chất lượng thoại",
      "Thay thế tổng đài phần cứng cồng kềnh với chi phí vận hành tối ưu",
      "Hỗ trợ tư vấn đấu nối Direct Routing với đầu số doanh nghiệp tại Việt Nam"
    ]
  },
  {
    id: "addon-copilot-business",
    name: "Copilot Business add-on",
    category: "addon",
    badge: "Ưu đãi Partner — Liên hệ",
    highlight: true,
    usdMonthly: 21.00,
    globalUsdNote: "Niêm yết 21,00 USD — Cần nhà phân phối xác nhận mức ưu đãi partner áp dụng tại VN",
    priceDisplayUsd: "21,00 USD",
    priceUnit: "/người dùng/tháng (Liên hệ kiểm tra ưu đãi partner tại VN)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Bổ sung trợ lý AI Microsoft 365 Copilot cho các gói Business (Basic, Standard, Premium) hiện có mà không cần đổi sang gói Enterprise.",
    specs: [
      { label: "Nhóm gói", val: "Add-on Copilot (Business)" },
      { label: "Giá niêm yết", val: "21,00 USD/user/tháng (Chưa thuế)" },
      { label: "Chương trình ưu đãi", val: "Liên hệ xác nhận áp dụng từ NPP VN" },
      { label: "Điều kiện gắn kèm", val: "Business Basic / Standard / Premium" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Cài đặt trực tiếp vào tài khoản Business đang sử dụng trên Tenant hiện tại",
      "Hỗ trợ soạn thảo Word, tạo công thức & biểu đồ Excel, thiết kế PowerPoint bằng AI",
      "Tóm tắt luồng email dài trên Outlook và biên bản cuộc họp trên Microsoft Teams",
      "Liên hệ DaiDongShop để kiểm tra điều kiện ưu đãi partner mới nhất tại Việt Nam"
    ]
  },
  {
    id: "addon-copilot-enterprise",
    name: "Microsoft 365 Copilot (Enterprise)",
    category: "addon",
    badge: "Enterprise AI",
    highlight: false,
    usdMonthly: 30.00,
    globalUsdNote: "Áp dụng cho nhóm gói Enterprise (O365 E3/E5, M365 E3/E5)",
    priceDisplayUsd: "30,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Trợ lý AI cấp độ tập đoàn với Microsoft Graph grounding, Copilot Studio và bảo mật tuân thủ chuẩn Enterprise cho hệ thống trên 300 người dùng.",
    specs: [
      { label: "Nhóm gói", val: "Add-on Copilot (Enterprise)" },
      { label: "Yêu cầu gói nền", val: "Office 365 E3/E5 hoặc Microsoft 365 E3/E5" },
      { label: "Tích hợp dữ liệu", val: "Microsoft Graph (SharePoint, Teams, Mail)" },
      { label: "Tuân thủ & Bảo mật", val: "Enterprise Data Protection & Audit Log" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Truy vấn tri thức nội bộ doanh nghiệp an toàn dựa trên phân quyền hiện hữu",
      "Xây dựng AI Agent tùy biến cho phòng ban với Microsoft Copilot Studio",
      "Tăng tốc xử lý văn bản, báo cáo quản trị và tổng hợp dữ liệu đa nguồn",
      "Không giới hạn số lượng người dùng trong tổ chức Enterprise"
    ]
  },

  // =====================================================
  // 4. ENTERPRISE (TRANG VIỆT NAM, CÙNG GIÁ TOÀN CẦU)
  // =====================================================
  {
    id: "o365-e1",
    name: "Office 365 E1",
    category: "enterprise",
    badge: "Enterprise Khởi đầu",
    highlight: false,
    usdMonthly: 10.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu (không giới hạn user)",
    priceDisplayUsd: "10,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Bộ dịch vụ đám mây cấp Enterprise cho tổ chức trên 300 nhân sự: Email Exchange Online 50 GB, Office Web/Mobile, SharePoint và OneDrive.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Office 365)" },
      { label: "Quy mô user", val: "Không giới hạn (trên 300+ nhân sự)" },
      { label: "Ứng dụng Office", val: "Phiên bản Web & Mobile (không Desktop)" },
      { label: "Email & Lưu trữ", val: "Exchange 50 GB + OneDrive 1 TB+" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Phù hợp tập đoàn, chuỗi bán lẻ hoặc nhân sự tuyến đầu dùng Web/Mobile",
      "Tích hợp Microsoft Stream, Planner, Power Automate & Power Apps cơ bản",
      "Quản trị tập trung, tuân thủ eDiscovery & lưu trữ pháp lý cơ bản",
      "Có thể kết hợp Teams Enterprise hoặc nâng cấp lên E3/E5 dễ dàng"
    ]
  },
  {
    id: "o365-e3",
    name: "Office 365 E3",
    category: "enterprise",
    badge: "Enterprise Tiêu chuẩn",
    highlight: false,
    usdMonthly: 26.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu",
    priceDisplayUsd: "26,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Đầy đủ Office Desktop cấp doanh nghiệp lớn, hộp thư 100 GB + lưu trữ mở rộng không giới hạn cùng tính năng DLP và tuân thủ pháp lý nâng cao.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Office 365)" },
      { label: "Ứng dụng Office", val: "Microsoft 365 Apps for Enterprise (Desktop)" },
      { label: "Email & Cloud", val: "Exchange 100 GB + OneDrive mở rộng" },
      { label: "Tuân thủ", val: "DLP, Litigation Hold, eDiscovery" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Hộp thư lớn 100 GB kèm tính năng tự động mở rộng dung lượng lưu trữ (Archiving)",
      "Chống thất thoát dữ liệu (DLP) cho Email và tệp SharePoint/OneDrive",
      "Hỗ trợ kích hoạt dùng chung máy tính (Shared Computer Activation / VDI)",
      "Đủ điều kiện gắn Add-on Microsoft 365 Copilot (Enterprise)"
    ]
  },
  {
    id: "o365-e5",
    name: "Office 365 E5",
    category: "enterprise",
    badge: "Office E5 Cao cấp",
    highlight: false,
    usdMonthly: 41.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu",
    priceDisplayUsd: "41,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Gói Office 365 cao cấp nhất tích hợp phân tích dữ liệu Power BI Pro, tổng đài thoại đám mây, Defender for Office 365 và quản trị rủi ro nâng cao.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Office 365)" },
      { label: "Office & Email", val: "Apps for Enterprise + Exchange 100 GB" },
      { label: "Phân tích BI", val: "Bao gồm sẵn Power BI Pro" },
      { label: "Bảo mật Email", val: "Defender for Office 365 Plan 2 + Customer Lockbox" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Bao gồm Power BI Pro giúp xây dựng Dashboard phân tích quản trị toàn công ty",
      "Audio Conferencing & Phone System phục vụ họp quy mô lớn",
      "Microsoft Purview Audit Premium, Insider Risk và eDiscovery nâng cao",
      "Chống tấn công lừa đảo có chủ đích (Safe Links / Safe Attachments)"
    ]
  },
  {
    id: "m365-e3",
    name: "Microsoft 365 E3",
    category: "enterprise",
    badge: "Enterprise Phổ biến",
    highlight: true,
    usdMonthly: 39.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu",
    priceDisplayUsd: "39,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Nền tảng làm việc hợp nhất cấp tập đoàn: Office 365 E3 + Windows Enterprise E3 + Enterprise Mobility & Security (EMS E3) toàn diện.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Microsoft 365)" },
      { label: "Năng suất", val: "Apps for Enterprise + Exchange 100 GB" },
      { label: "Hệ điều hành", val: "Windows 11 Enterprise E3" },
      { label: "Bảo mật & MDM", val: "Intune Plan 1 + Entra ID P1 + Defender P1" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Bộ chuẩn mực cho doanh nghiệp từ 300 nhân sự đến tập đoàn đa chi nhánh",
      "Quản lý thiết bị Intune, nâng cấp Windows Enterprise & bảo vệ danh tính Entra ID P1",
      "Tích hợp Defender for Endpoint Plan 1 bảo vệ máy trạm cấp độ Enterprise",
      "Sẵn sàng kết nối Copilot Enterprise (30 USD) và các giải pháp mở rộng"
    ]
  },
  {
    id: "m365-e5",
    name: "Microsoft 365 E5",
    category: "enterprise",
    badge: "Chuẩn Zero Trust",
    highlight: false,
    usdMonthly: 60.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu",
    priceDisplayUsd: "60,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Giải pháp bảo mật Zero Trust, quản trị tuân thủ Purview, Power BI Pro và tổng đài thoại toàn diện cho tập đoàn tài chính, sản xuất và đa quốc gia.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Microsoft 365)" },
      { label: "Bảo mật XDR", val: "Defender Suite (Endpoint P2, O365 P2, Identity)" },
      { label: "Danh tính & MDM", val: "Entra ID P2 + Intune + Defender for Cloud Apps" },
      { label: "BI & Thoại", val: "Power BI Pro + Teams Phone System" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Kiến trúc bảo mật Zero Trust toàn diện từ Danh tính, Thiết bị, Email đến Cloud Apps",
      "Tự động săn tìm mối đe dọa và phản ứng sự cố (Microsoft Defender XDR)",
      "Quản trị dữ liệu & tuân thủ GDPR/ISO với Microsoft Purview đầy đủ",
      "Tích hợp Power BI Pro cho phân tích dữ liệu quản trị cấp cao"
    ]
  },
  {
    id: "m365-e7",
    name: "Microsoft 365 E7",
    category: "enterprise",
    badge: "Cao cấp nhất",
    highlight: false,
    usdMonthly: 99.00,
    globalUsdNote: "Trang Việt Nam — Cùng giá toàn cầu",
    priceDisplayUsd: "99,00 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Gói Microsoft 365 thế hệ mới cao cấp nhất hợp nhất toàn bộ năng suất Enterprise, bảo mật nâng cao và năng lực AI/Agent quy mô tập đoàn.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Microsoft 365)" },
      { label: "Quy mô áp dụng", val: "Tập đoàn & Doanh nghiệp quy mô lớn" },
      { label: "Bộ tính năng", val: "Toàn bộ nền tảng M365 Enterprise thế hệ mới" },
      { label: "AI & Bảo mật", val: "Tích hợp AI, Quản trị & Bảo mật toàn diện" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Cấp độ cấp phép toàn diện nhất trong hệ sinh thái Microsoft 365 Enterprise",
      "Đơn giản hóa hợp đồng license cho tổ chức triển khai đồng bộ AI và bảo mật cao cấp",
      "Hỗ trợ tư vấn kiến trúc triển khai riêng từ đội ngũ kỹ sư DaiDongShop",
      "Báo giá VNĐ chi tiết theo số lượng seat và cam kết từ nhà phân phối"
    ]
  },
  {
    id: "teams-enterprise",
    name: "Teams Enterprise",
    category: "enterprise",
    badge: "Teams Độc lập",
    highlight: false,
    usdMonthly: 8.55,
    globalUsdNote: "Trang Việt Nam — Dành cho tổ chức tách rời Teams khỏi gói E1/E3/E5",
    priceDisplayUsd: "8,55 USD",
    priceUnit: "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Bản quyền Microsoft Teams độc lập cấp Enterprise phục vụ chat, họp trực tuyến, hội thảo lớn và cộng tác cho các doanh nghiệp dùng gói nền không Teams.",
    specs: [
      { label: "Nhóm gói", val: "Enterprise (Teams)" },
      { label: "Họp trực tuyến", val: "Họp 1.000 người + View-only 10.000 người" },
      { label: "Ghi hình & Lưu trữ", val: "Ghi âm/hình cuộc họp, phòng Breakout" },
      { label: "Khả năng kết hợp", val: "Ghép cùng Office 365 / M365 Enterprise" },
      { label: "Báo giá VNĐ", val: "Liên hệ báo giá (Xuất VAT)" }
    ],
    features: [
      "Triển khai Microsoft Teams chuẩn Enterprise cho tổ chức trên 300 người dùng",
      "Tích hợp bảo mật, lưu giữ dữ liệu (Retention) và chính sách quản trị Teams",
      "Phụ đề trực tiếp, chia phòng họp nhóm (Breakout Rooms) và Webinar",
      "Báo giá VNĐ chính thức theo số lượng license khi liên hệ tư vấn"
    ]
  },

  // =====================================================
  // 5. NHÓM MỞ RỘNG (CHƯA ĐỐI CHIẾU RIÊNG GIÁ VN - LIÊN HỆ BÁO GIÁ)
  // =====================================================
  {
    id: "m365-extended-security-mgmt",
    name: "Entra ID • Intune • Purview",
    category: "extended",
    badge: "Liên hệ báo giá",
    highlight: false,
    usdMonthly: null,
    globalUsdNote: "Chưa đối chiếu riêng trang giá VN — Giữ giá USD toàn cầu làm tham khảo nội bộ",
    priceDisplayUsd: "Liên hệ báo giá",
    priceUnit: "Tham khảo USD toàn cầu • Báo giá VNĐ theo nhà phân phối",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Các gói mở rộng quản trị danh tính (Microsoft Entra ID P1/P2), quản lý thiết bị (Intune Plan 1/Suite) và quản trị tuân thủ dữ liệu (Purview).",
    specs: [
      { label: "Nhóm sản phẩm", val: "Danh tính, Thiết bị & Tuân thủ" },
      { label: "Sản phẩm gồm", val: "Entra ID, Intune, Purview..." },
      { label: "Đơn giá niêm yết", val: "Tham khảo USD toàn cầu" },
      { label: "Xác nhận giá VNĐ", val: "Chờ báo giá từ nhà phân phối" },
      { label: "Trạng thái", val: "Liên hệ báo giá" }
    ],
    features: [
      "Cấp phép linh hoạt theo từng phân hệ bảo mật hoặc bổ sung cho Tenant sẵn có",
      "Kiểm tra đối chiếu chính xác đơn giá VNĐ từ nhà phân phối trước khi chốt hợp đồng",
      "Không áp giá VNĐ cố định trước khi có xác nhận margin & tỷ giá chính thức",
      "Hỗ trợ tư vấn kỹ thuật cấu hình SSO, MFA, Conditional Access & MDM"
    ]
  },
  {
    id: "m365-extended-apps-dynamics",
    name: "Exchange • Visio • Project • Dynamics & Power",
    category: "extended",
    badge: "Liên hệ báo giá",
    highlight: false,
    usdMonthly: null,
    globalUsdNote: "Chưa đối chiếu riêng trang giá VN — Giữ giá USD toàn cầu làm tham khảo nội bộ",
    priceDisplayUsd: "Liên hệ báo giá",
    priceUnit: "Tham khảo USD toàn cầu • Báo giá VNĐ theo nhà phân phối",
    vndStatus: "Liên hệ báo giá VNĐ",
    description: "Các giải pháp chuyên biệt của Microsoft: Exchange Online Plan 1/2, Visio Plan 1/2, Project Plan 1/3/5, Dynamics 365 và Power Platform (Power BI / Apps).",
    specs: [
      { label: "Nhóm sản phẩm", val: "Ứng dụng & Nghiệp vụ chuyên sâu" },
      { label: "Email & Sơ đồ/Dự án", val: "Exchange Online, Visio, Project" },
      { label: "ERP / CRM / BI", val: "Dynamics 365, Power Platform" },
      { label: "Xác nhận giá VNĐ", val: "Theo báo giá nhà phân phối VN" },
      { label: "Trạng thái", val: "Liên hệ báo giá" }
    ],
    features: [
      "Đầy đủ các SKU bản quyền chuyên ngành cho phòng Kỹ thuật, PMO, Tài chính & Sales",
      "Mua bổ sung trực tiếp vào Tenant Microsoft 365 doanh nghiệp đang vận hành",
      "Cam kết báo giá VNĐ minh bạch sau khi xác nhận chính xác từ nhà phân phối",
      "Cung cấp hợp đồng, chứng nhận bản quyền và hóa đơn VAT doanh nghiệp 100%"
    ]
  }
];
