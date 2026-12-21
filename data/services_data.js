// Dữ liệu Bảng giá Microsoft 365 & GitHub Copilot tại Việt Nam — cập nhật 21/12/2026
// Nguồn: Đối chiếu live Microsoft Việt Nam (sau đợt cập nhật giá 01/07/2026) & GitHub.com
// Lưu ý: Không đăng giá VNĐ cố định; hiển thị giá USD niêm yết tham khảo + "Liên hệ báo giá VNĐ".

const M365_SERVICES = [
  {
    "id": "m365-business-basic",
    "name": "Microsoft 365 Business Basic",
    "category": "business_teams",
    "badge": "Giá VN tối ưu (-50%)",
    "highlight": false,
    "usdMonthly": 3.5,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 3,50 USD (giá toàn cầu sau 01/07/2026: 7,00 USD)",
    "priceDisplayUsd": "3,50 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Email doanh nghiệp tên miền riêng (Exchange Online), Microsoft Teams họp trực tuyến và bộ ứng dụng Office bản Web/Mobile cùng 1 TB OneDrive.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business (Có Teams)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Word, Excel, PowerPoint (Web & Mobile)"
      },
      {
        "label": "Email & Lưu trữ",
        "val": "Exchange 50 GB* + OneDrive 1 TB"
      },
      {
        "label": "Họp trực tuyến",
        "val": "Microsoft Teams (tối đa 300 người)"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Giá niêm yết Việt Nam giữ ở mức 3,50 USD (tiết kiệm 50% so với mức 7,00 USD toàn cầu sau 01/07/2026)",
      "Email chuyên nghiệp @tencongty.vn chống spam, tích hợp bảo vệ URL khi nhấp liên kết",
      "*Cập nhật 01/07/2026 toàn cầu bổ sung thêm 50 GB dung lượng hộp thư — xác nhận SKU thực tế khi cấp phép",
      "Hỗ trợ tối đa 300 người dùng trên một Tenant doanh nghiệp"
    ]
  },
  {
    "id": "m365-business-standard",
    "name": "Microsoft 365 Business Standard",
    "category": "business_teams",
    "badge": "Phổ biến nhất",
    "highlight": true,
    "usdMonthly": 11.2,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 11,20 USD (giá toàn cầu sau 01/07/2026: 14,00 USD)",
    "priceDisplayUsd": "11,20 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Đầy đủ bộ ứng dụng Office cài đặt trên máy tính (Desktop), Email doanh nghiệp, Microsoft Teams, Loop, Clipchamp và cộng tác thời gian thực.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business (Có Teams)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Desktop (PC/Mac) + Web + Mobile"
      },
      {
        "label": "Số thiết bị / user",
        "val": "5 PC/Mac + 5 Tablet + 5 Phone"
      },
      {
        "label": "Email & Lưu trữ",
        "val": "Exchange 50 GB* + OneDrive 1 TB"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Giá niêm yết Việt Nam 11,20 USD (tiết kiệm 20% so với mức 14,00 USD toàn cầu sau 01/07/2026)",
      "Cài đặt đầy đủ Word, Excel, PowerPoint, Outlook phiên bản Desktop",
      "Bao gồm Microsoft Teams tổ chức hội thảo Webinar, ghi hình cuộc họp & bảo vệ URL",
      "Tích hợp Microsoft Loop, Clipchamp, Bookings, Planner và Forms"
    ]
  },
  {
    "id": "m365-business-premium",
    "name": "Microsoft 365 Business Premium",
    "category": "business_teams",
    "badge": "Bảo mật toàn diện",
    "highlight": false,
    "usdMonthly": 22,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 22,00 USD (giữ nguyên sau đợt 01/07/2026)",
    "priceDisplayUsd": "22,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Toàn bộ tính năng Business Standard cộng thêm quản trị thiết bị Intune, bảo vệ danh tính Entra ID P1, Purview và chống mã độc Microsoft Defender.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business (Có Teams)"
      },
      {
        "label": "Office & Teams",
        "val": "Đầy đủ Desktop, Web, Mobile + Teams"
      },
      {
        "label": "Bảo mật nâng cao",
        "val": "Microsoft Defender for Business"
      },
      {
        "label": "Quản trị MDM",
        "val": "Microsoft Intune & Entra ID P1"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Giữ nguyên giá 22,00 USD sau đợt điều chỉnh 01/07/2026 — tối ưu khi nâng cấp từ Standard",
      "Chống ransomware, phishing, tệp đính kèm độc hại thời gian thực",
      "Quản lý thiết bị công ty từ xa (MDM/MAM) và xóa dữ liệu khi mất máy",
      "Khám phá, phân loại và mã hóa tài liệu nhạy cảm bằng Microsoft Purview"
    ]
  },
  {
    "id": "m365-business-standard-copilot",
    "name": "Business Standard with Copilot",
    "category": "business_teams",
    "badge": "Tích hợp Copilot AI",
    "highlight": false,
    "usdMonthly": 23.5,
    "globalUsdNote": "Gói gộp Business Standard + Microsoft 365 Copilot Business",
    "priceDisplayUsd": "23,50 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Trọn bộ Microsoft 365 Business Standard kèm trợ lý AI Microsoft 365 Copilot tích hợp sâu trong Word, Excel, PowerPoint, Outlook và Teams.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business (Có Teams + Copilot)"
      },
      {
        "label": "Ứng dụng",
        "val": "Office Desktop + Teams + Copilot AI"
      },
      {
        "label": "Email & Cloud",
        "val": "Exchange 50 GB* + OneDrive 1 TB"
      },
      {
        "label": "AI hỗ trợ",
        "val": "Tóm tắt họp Teams, phân tích Excel, soạn thảo"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Tự động ghi chú, tóm tắt biên bản và giao việc sau cuộc họp Microsoft Teams",
      "Tạo slide PowerPoint từ tài liệu Word và phân tích bảng dữ liệu Excel nhanh",
      "Bảo vệ dữ liệu doanh nghiệp chuẩn Enterprise (không dùng dữ liệu để train AI công cộng)",
      "Giải pháp trọn gói tiết kiệm chi phí so với mua rời từng thành phần"
    ]
  },
  {
    "id": "m365-business-premium-copilot",
    "name": "Business Premium with Copilot",
    "category": "business_teams",
    "badge": "AI + Bảo mật cao cấp",
    "highlight": false,
    "usdMonthly": 32,
    "globalUsdNote": "Gói gộp Business Premium + Microsoft 365 Copilot Business",
    "priceDisplayUsd": "32,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Gói Business cao cấp nhất kết hợp bảo mật đa lớp Microsoft Defender, quản trị Intune và sức mạnh AI Microsoft 365 Copilot toàn diện.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business (Có Teams + Copilot)"
      },
      {
        "label": "Bảo mật & MDM",
        "val": "Defender for Business + Intune + Entra ID P1"
      },
      {
        "label": "Trí tuệ nhân tạo",
        "val": "Microsoft 365 Copilot tích hợp toàn bộ"
      },
      {
        "label": "Giới hạn user",
        "val": "Tối đa 300 người dùng"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Kết hợp năng suất AI vượt trội và lớp khiên bảo mật dữ liệu doanh nghiệp",
      "Kiểm soát quyền truy cập có điều kiện (Conditional Access) trước khi AI truy xuất file",
      "Phù hợp Ban Giám đốc, tài chính, pháp chế và đội ngũ vận hành chuyên sâu",
      "Triển khai nhanh trên Tenant Microsoft 365 hiện hữu hoặc tạo mới"
    ]
  },
  {
    "id": "m365-apps-for-business",
    "name": "Microsoft 365 Apps for business",
    "category": "business_teams",
    "badge": "Thuần Office Desktop",
    "highlight": false,
    "usdMonthly": 10,
    "globalUsdNote": "Cam kết năm: 10,00 USD (gói tháng: 12,00 USD) — Không gồm Email & Teams",
    "priceDisplayUsd": "10,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bộ ứng dụng Office bản quyền cài đặt trên máy tính (Word, Excel, PowerPoint, Outlook, Access) kèm 1 TB lưu trữ đám mây OneDrive.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business Apps"
      },
      {
        "label": "Ứng dụng Desktop",
        "val": "Word, Excel, PowerPoint, Outlook, Access"
      },
      {
        "label": "Lưu trữ Cloud",
        "val": "1 TB OneDrive for Business / user"
      },
      {
        "label": "Email Exchange / Teams",
        "val": "Không bao gồm (chỉ app Office)"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Cài đặt tối đa 5 PC/Mac, 5 máy tính bảng và 5 điện thoại cho mỗi người dùng",
      "Luôn cập nhật phiên bản Office mới nhất thay thế gói mua đứt cũ",
      "Lý tưởng cho doanh nghiệp đã có hệ thống Email/Chat riêng nhưng cần Office bản quyền",
      "Báo giá VNĐ, hợp đồng và chứng từ áp dụng theo xác nhận kênh phân phối"
    ]
  },
  {
    "id": "m365-business-basic-no-teams",
    "name": "Business Basic (no Teams)",
    "category": "business_no_teams",
    "badge": "Không gồm Teams",
    "highlight": false,
    "usdMonthly": 2.7,
    "globalUsdNote": "Tham khảo VN 15/12/2026: 2,70 USD (giá Mỹ sau 01/07/2026: 5,40 USD)",
    "priceDisplayUsd": "2,70 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Email doanh nghiệp Exchange Online 50 GB, 1 TB OneDrive và Office bản Web/Mobile với mức chi phí tối ưu nhất khi không cần Teams.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business không Teams (Tham khảo VN)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Word, Excel, PowerPoint (Web & Mobile)"
      },
      {
        "label": "Email & Cloud",
        "val": "Exchange 50 GB* + OneDrive 1 TB"
      },
      {
        "label": "Microsoft Teams",
        "val": "Không bao gồm (có thể mua rời nếu cần)"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Tiết kiệm chi phí bản quyền khi công ty đã dùng Zoom, Google Meet hoặc Zalo",
      "Đầy đủ hệ thống Email tên miền riêng chuẩn Microsoft Exchange Online",
      "Chia sẻ tài liệu, cộng tác trực tuyến trên SharePoint & OneDrive 1 TB",
      "Hỗ trợ tối đa 300 tài khoản trên cùng Tenant doanh nghiệp"
    ]
  },
  {
    "id": "m365-business-standard-no-teams",
    "name": "Business Standard (no Teams)",
    "category": "business_no_teams",
    "badge": "Tiết kiệm tối đa",
    "highlight": true,
    "usdMonthly": 8.63,
    "globalUsdNote": "Tham khảo VN 15/12/2026: 8,63 USD (giá Mỹ sau 01/07/2026: 10,79 USD)",
    "priceDisplayUsd": "8,63 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Đầy đủ Office Desktop (Word, Excel, PowerPoint, Outlook), Email 50 GB và 1 TB OneDrive, loại bỏ Teams để tối ưu ngân sách doanh nghiệp.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business không Teams (Tham khảo VN)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Desktop (PC/Mac) + Web + Mobile"
      },
      {
        "label": "Email & Cloud",
        "val": "Exchange 50 GB* + OneDrive 1 TB"
      },
      {
        "label": "Microsoft Teams",
        "val": "Không bao gồm"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Mức giá tham chiếu chỉ 8,63 USD/user/tháng so với 11,20 USD của bản có Teams",
      "Đáp ứng hoàn hảo nhu cầu Office cài máy và Email doanh nghiệp chuyên nghiệp",
      "Tạo lịch hẹn tự động Microsoft Bookings & không gian làm việc SharePoint",
      "Dễ dàng nâng cấp hoặc mua bổ sung Teams khi doanh nghiệp phát sinh nhu cầu"
    ]
  },
  {
    "id": "m365-business-premium-no-teams",
    "name": "Business Premium (no Teams)",
    "category": "business_no_teams",
    "badge": "Bảo mật không Teams",
    "highlight": false,
    "usdMonthly": 18.79,
    "globalUsdNote": "Giá niêm yết không Teams: 18,79 USD (đồng nhất cả VN & Mỹ 2026)",
    "priceDisplayUsd": "18,79 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Đầy đủ Office Desktop, Email doanh nghiệp và hệ sinh thái bảo mật Defender + Intune + Entra ID P1, tối ưu chi phí khi không dùng Teams.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Business không Teams"
      },
      {
        "label": "Office & Email",
        "val": "Office Desktop + Exchange 50 GB + 1 TB"
      },
      {
        "label": "Bảo mật & MDM",
        "val": "Defender for Business + Intune + Entra P1"
      },
      {
        "label": "Microsoft Teams",
        "val": "Không bao gồm"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Giảm hơn 3,21 USD/user/tháng so với Business Premium bản có Teams (22,00 USD)",
      "Bảo vệ toàn diện điểm cuối (Endpoint), email và dữ liệu doanh nghiệp",
      "Hỗ trợ Windows Autopilot, Azure Virtual Desktop và BitLocker quản trị tập trung",
      "Phù hợp doanh nghiệp chú trọng an ninh mạng nhưng đã chuẩn hóa nền tảng họp khác"
    ]
  },
  {
    "id": "addon-copilot-business",
    "name": "Microsoft 365 Copilot Business (Add-on)",
    "category": "addon",
    "badge": "Ưu đãi VN: 18,00 USD",
    "highlight": true,
    "usdMonthly": 18,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: Ưu đãi 18,00 USD (giá gốc niêm yết 21,00 USD)",
    "priceDisplayUsd": "18,00 USD",
    "priceUnit": "/người dùng/tháng (Giá gốc 21,00 USD • Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bổ sung trợ lý AI Microsoft 365 Copilot cho các gói Business (Basic, Standard, Premium) hiện có mà không cần đổi sang gói Enterprise.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Copilot (Business)"
      },
      {
        "label": "Giá ưu đãi VN",
        "val": "18,00 USD (gốc 21,00 USD/user/tháng)"
      },
      {
        "label": "Lưu ý tính phí",
        "val": "Một số tính năng AI nâng cao tính theo mức dùng"
      },
      {
        "label": "Điều kiện gắn kèm",
        "val": "Business Basic / Standard / Premium"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ xác nhận thời hạn ưu đãi từ NPP"
      }
    ],
    "features": [
      "Ghi nhận trực tiếp trên trang Microsoft Việt Nam (21/12/2026): giảm từ 21,00 xuống 18,00 USD",
      "Hỗ trợ soạn thảo Word, tạo công thức & biểu đồ Excel, thiết kế PowerPoint bằng AI",
      "Tóm tắt luồng email dài trên Outlook và biên bản cuộc họp trên Microsoft Teams",
      "Điều kiện & thời hạn chương trình ưu đãi sẽ được đối chiếu lại khi lập báo giá VNĐ từ NPP"
    ]
  },
  {
    "id": "addon-defender-business",
    "name": "Microsoft Defender for Business",
    "category": "addon",
    "badge": "Giá VN 2,40 USD",
    "highlight": false,
    "usdMonthly": 2.4,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 2,40 USD (thay vì 3,00 USD giá toàn cầu)",
    "priceDisplayUsd": "2,40 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Giải pháp bảo mật điểm cuối EDR cấp doanh nghiệp cho tối đa 5 thiết bị/người dùng (Windows, macOS, iOS, Android), chống mã độc tống tiền.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Bảo mật (Giá VN)"
      },
      {
        "label": "Số thiết bị",
        "val": "Tối đa 5 thiết bị / người dùng"
      },
      {
        "label": "Công nghệ",
        "val": "EDR, Threat & Vulnerability Management"
      },
      {
        "label": "Tích hợp",
        "val": "Bổ sung cho Basic / Standard hoặc dùng độc lập"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Giá niêm yết Việt Nam 2,40 USD (thấp hơn mức 3,00 USD toàn cầu)",
      "Tự động phát hiện, cô lập và xử lý mối đe dọa ransomware trên máy trạm",
      "Tường lửa thế hệ mới và đánh giá lỗ hổng bảo mật theo thời gian thực",
      "Tiết kiệm hơn khi gắn kèm gói Business Basic / Standard"
    ]
  },
  {
    "id": "addon-teams-phone-standard",
    "name": "Teams Phone Standard",
    "category": "addon",
    "badge": "Tổng đài Cloud",
    "highlight": false,
    "usdMonthly": 10,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 10,00 USD (lên đến 300 user cho bản Business)",
    "priceDisplayUsd": "10,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Biến Microsoft Teams thành hệ thống tổng đài doanh nghiệp trên nền tảng đám mây: định tuyến cuộc gọi, trả lời tự động (Auto Attendant) và thư thoại.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Thoại (Teams Phone)"
      },
      {
        "label": "Tính năng cốt lõi",
        "val": "Cloud PBX, Call Queues, Auto Attendant"
      },
      {
        "label": "Kết nối ngoài",
        "val": "Hỗ trợ Direct Routing / SIP Trunk VN"
      },
      {
        "label": "Yêu cầu nền",
        "val": "Gói có Microsoft Teams hoặc Teams Enterprise"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Nghe gọi trực tiếp qua ứng dụng Teams trên PC, di động hoặc điện thoại bàn IP",
      "Chuyển tiếp cuộc gọi thông minh, ghi âm và phân tích chất lượng thoại",
      "Thay thế tổng đài phần cứng cồng kềnh với chi phí vận hành tối ưu",
      "Hỗ trợ tư vấn đấu nối Direct Routing với đầu số doanh nghiệp tại Việt Nam"
    ]
  },
  {
    "id": "addon-agent-365",
    "name": "Agent 365",
    "category": "addon",
    "badge": "Mới 2026 — AI Agent",
    "highlight": false,
    "usdMonthly": 15,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 15,00 USD (đã tích hợp sẵn trong Microsoft 365 E7)",
    "priceDisplayUsd": "15,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Nền tảng độc lập giám sát, bảo mật và quản trị các trợ lý ảo AI Agent ở quy mô doanh nghiệp lớn (được tích hợp sẵn trong gói Microsoft 365 E7).",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on AI Governance (Enterprise)"
      },
      {
        "label": "Hình thức",
        "val": "Độc lập (không gồm ứng dụng M365)"
      },
      {
        "label": "Tích hợp sẵn",
        "val": "Có sẵn trong gói Microsoft 365 E7"
      },
      {
        "label": "Chức năng",
        "val": "Giám sát, bảo mật & quản trị AI Agent"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Quản lý vòng đời, quyền truy cập và tuân thủ cho toàn bộ AI Agent trong tổ chức",
      "Giám sát rủi ro bảo mật khi Agent tương tác với dữ liệu Microsoft 365 nội bộ",
      "Phù hợp doanh nghiệp triển khai mở rộng Agent trên E3/E5 chưa nâng lên E7",
      "Xác nhận chính xác điều kiện cấp phép và đơn giá VNĐ từ nhà phân phối"
    ]
  },
  {
    "id": "addon-ems-e3",
    "name": "Enterprise Mobility + Security E3 (EMS E3)",
    "category": "addon",
    "badge": "Xác nhận live VN",
    "highlight": false,
    "usdMonthly": 12,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 12,00 USD (độc lập, không gồm ứng dụng M365)",
    "priceDisplayUsd": "12,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bộ giải pháp bảo mật di động & danh tính doanh nghiệp (Microsoft Entra ID P1, Intune Plan 1, Purview Information Protection) dạng độc lập.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Bảo mật & MDM"
      },
      {
        "label": "Bao gồm",
        "val": "Entra ID P1 + Intune P1 + Information Protection"
      },
      {
        "label": "Ứng dụng M365",
        "val": "Không bao gồm (được tích hợp trong M365 E3/E5/E7)"
      },
      {
        "label": "Phù hợp",
        "val": "Doanh nghiệp đang dùng Office 365 E1/E3/E5"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Bổ sung quản lý thiết bị MDM/MAM và đăng nhập một lần SSO cho hệ thống sẵn có",
      "Bảo vệ dữ liệu nhạy cảm trên email và tài liệu SharePoint/OneDrive",
      "Hỗ trợ Conditional Access và xác thực đa yếu tố MFA nâng cao",
      "Nâng cấp trực tiếp không gián đoạn lên kiến trúc Zero Trust"
    ]
  },
  {
    "id": "addon-copilot-enterprise",
    "name": "Microsoft 365 Copilot (Enterprise)",
    "category": "addon",
    "badge": "Enterprise AI",
    "highlight": false,
    "usdMonthly": 30,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 30,00 USD (cho gói Enterprise E3/E5)",
    "priceDisplayUsd": "30,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Trợ lý AI cấp độ tập đoàn với Microsoft Graph grounding, Copilot Studio và bảo mật tuân thủ chuẩn Enterprise cho hệ thống trên 300 người dùng.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Copilot (Enterprise)"
      },
      {
        "label": "Yêu cầu gói nền",
        "val": "Office 365 E3/E5 hoặc Microsoft 365 E3/E5"
      },
      {
        "label": "Tích hợp dữ liệu",
        "val": "Microsoft Graph (SharePoint, Teams, Mail)"
      },
      {
        "label": "Lưu ý tính phí",
        "val": "Một số tính năng AI nâng cao tính theo mức dùng"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Truy vấn tri thức nội bộ doanh nghiệp an toàn dựa trên phân quyền hiện hữu",
      "Xây dựng AI Agent tùy biến cho phòng ban với Microsoft Copilot Studio",
      "Tăng tốc xử lý văn bản, báo cáo quản trị và tổng hợp dữ liệu đa nguồn",
      "Không giới hạn số lượng người dùng trong tổ chức Enterprise"
    ]
  },
  {
    "id": "o365-e1",
    "name": "Office 365 E1",
    "category": "enterprise",
    "badge": "Enterprise Khởi đầu",
    "highlight": false,
    "usdMonthly": 10,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 10,00 USD (giữ nguyên sau đợt 01/07/2026)",
    "priceDisplayUsd": "10,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bộ dịch vụ đám mây cấp Enterprise cho tổ chức trên 300 nhân sự: Email Exchange Online 50 GB, Office Web/Mobile, SharePoint và OneDrive.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Office 365)"
      },
      {
        "label": "Quy mô user",
        "val": "Không giới hạn (mọi quy mô tổ chức)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Phiên bản Web & Mobile (không Desktop)"
      },
      {
        "label": "Email & Lưu trữ",
        "val": "Exchange 50 GB + OneDrive 1 TB+"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Phù hợp tập đoàn, chuỗi bán lẻ hoặc nhân sự tuyến đầu dùng Web/Mobile",
      "Tích hợp Microsoft Loop, Planner, Forms, To Do, Lists & Power Automate cơ bản",
      "Bảo vệ chống lừa đảo và mã độc tống tiền qua email cơ bản",
      "Có thể kết hợp Teams Enterprise hoặc nâng cấp lên E3/E5 dễ dàng"
    ]
  },
  {
    "id": "m365-apps-for-enterprise",
    "name": "Microsoft 365 Apps for enterprise",
    "category": "enterprise",
    "badge": "Mới bổ sung • Xác nhận VN",
    "highlight": false,
    "usdMonthly": 14,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 14,00 USD (Ứng dụng M365 dành cho DN lớn)",
    "priceDisplayUsd": "14,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bộ ứng dụng Office Desktop cao cấp nhất dành cho doanh nghiệp lớn (không giới hạn số người dùng), hỗ trợ kích hoạt dùng chung VDI/RDS và 1 TB OneDrive.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Office Apps)"
      },
      {
        "label": "Ứng dụng Desktop",
        "val": "Word, Excel, PowerPoint, Outlook, Access"
      },
      {
        "label": "Triển khai IT",
        "val": "Hỗ trợ Group Policy, VDI, Shared Activation"
      },
      {
        "label": "Email / Teams",
        "val": "Không bao gồm Exchange Online & Teams"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Cài đặt trên tối đa 5 PC/Mac, 5 Tablet và 5 Phone cho mỗi người dùng",
      "Không giới hạn quy mô user — thay thế Microsoft 365 Apps for business khi vượt 300 seat",
      "Tối ưu cho doanh nghiệp đã có hạ tầng Email on-premise hoặc hệ thống khác",
      "Cập nhật tính năng bảo mật & AI Office mới nhất liên tục từ Microsoft"
    ]
  },
  {
    "id": "o365-e3",
    "name": "Office 365 E3",
    "category": "enterprise",
    "badge": "Enterprise Tiêu chuẩn",
    "highlight": false,
    "usdMonthly": 26,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 26,00 USD (cập nhật từ 23,00 USD ngày 01/07/2026)",
    "priceDisplayUsd": "26,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Đầy đủ Office Desktop cấp doanh nghiệp lớn, hộp thư 100 GB + lưu trữ mở rộng cùng tính năng DLP, bảo vệ chống phishing và tuân thủ pháp lý nâng cao.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Office 365)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Microsoft 365 Apps for Enterprise (Desktop)"
      },
      {
        "label": "Email & Cloud",
        "val": "Exchange 100 GB + OneDrive mở rộng"
      },
      {
        "label": "Tuân thủ",
        "val": "DLP, Litigation Hold, eDiscovery, Purview"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Hộp thư lớn 100 GB kèm tính năng tự động mở rộng dung lượng lưu trữ (Archiving)",
      "Chống thất thoát dữ liệu (DLP) cho Email và tệp SharePoint/OneDrive",
      "Hỗ trợ kích hoạt dùng chung máy tính (Shared Computer Activation / VDI)",
      "Đủ điều kiện gắn Add-on Microsoft 365 Copilot (Enterprise)"
    ]
  },
  {
    "id": "o365-e5",
    "name": "Office 365 E5",
    "category": "enterprise",
    "badge": "Office E5 Cao cấp",
    "highlight": false,
    "usdMonthly": 41,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 41,00 USD (cập nhật từ 38,00 USD ngày 01/07/2026)",
    "priceDisplayUsd": "41,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Gói Office 365 cao cấp nhất tích hợp phân tích dữ liệu Power BI Pro, tổng đài thoại đám mây, Defender for Office 365 và quản trị rủi ro nâng cao.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Office 365)"
      },
      {
        "label": "Office & Email",
        "val": "Apps for Enterprise + Exchange 100 GB"
      },
      {
        "label": "Phân tích BI",
        "val": "Bao gồm sẵn Power BI Pro"
      },
      {
        "label": "Bảo mật Email",
        "val": "Defender for Office 365 Plan 2 + Purview"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Bao gồm Power BI Pro giúp xây dựng Dashboard phân tích quản trị toàn công ty",
      "Audio Conferencing & Phone System phục vụ họp quy mô lớn",
      "Microsoft Purview Audit Premium, Insider Risk và eDiscovery nâng cao",
      "Chống tấn công lừa đảo có chủ đích (Safe Links / Safe Attachments)"
    ]
  },
  {
    "id": "m365-e3",
    "name": "Microsoft 365 E3",
    "category": "enterprise",
    "badge": "Enterprise Phổ biến",
    "highlight": true,
    "usdMonthly": 39,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 39,00 USD (cập nhật từ 36,00 USD; bản không Teams ~30,45 USD Mỹ)",
    "priceDisplayUsd": "39,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Nền tảng làm việc hợp nhất cấp tập đoàn: Office 365 E3 + Windows Enterprise E3 + EMS E3, nay bổ sung bảo vệ Microsoft Defender for Office 365 Plan 1.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Microsoft 365)"
      },
      {
        "label": "Năng suất",
        "val": "Apps for Enterprise + Exchange 100 GB"
      },
      {
        "label": "Hệ điều hành",
        "val": "Windows 11 Enterprise E3"
      },
      {
        "label": "Bảo mật & MDM",
        "val": "Intune P1 + Entra ID P1 + Defender (O365 P1 / Endpoint P1)"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Bộ chuẩn mực cho doanh nghiệp từ 300 nhân sự đến tập đoàn đa chi nhánh",
      "Đợt cập nhật 01/07/2026 bổ sung thêm năng lực Defender for Office 365 Plan 1",
      "Quản lý thiết bị Intune, nâng cấp Windows Enterprise & bảo vệ danh tính Entra ID P1",
      "Sẵn sàng kết nối Copilot Enterprise (30 USD) và Agent 365 (15 USD)"
    ]
  },
  {
    "id": "m365-e5",
    "name": "Microsoft 365 E5",
    "category": "enterprise",
    "badge": "Chuẩn Zero Trust",
    "highlight": false,
    "usdMonthly": 60,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 60,00 USD (cập nhật từ 57,00 USD; bản không Teams ~51,45 USD Mỹ)",
    "priceDisplayUsd": "60,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Giải pháp bảo mật Zero Trust, quản trị tuân thủ Purview, Power BI Pro và tổng đài thoại toàn diện cho tập đoàn tài chính, sản xuất và đa quốc gia.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Microsoft 365)"
      },
      {
        "label": "Bảo mật XDR",
        "val": "Defender Suite (Endpoint P2, O365 P2, Identity)"
      },
      {
        "label": "Danh tính & MDM",
        "val": "Entra ID P2 + Intune + Defender for Cloud Apps"
      },
      {
        "label": "BI & Thoại",
        "val": "Power BI Pro + Teams Phone System"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Kiến trúc bảo mật Zero Trust toàn diện từ Danh tính, Thiết bị, Email đến Cloud Apps",
      "Tự động săn tìm mối đe dọa và phản ứng sự cố (Microsoft Defender XDR)",
      "Quản trị dữ liệu & tuân thủ GDPR/ISO với Microsoft Purview đầy đủ",
      "Sẵn sàng cho AI tiên tiến, Copilot Enterprise & Agent 365"
    ]
  },
  {
    "id": "m365-e7",
    "name": "Microsoft 365 E7 (Bộ công cụ Frontier)",
    "category": "enterprise",
    "badge": "Cao cấp nhất • Frontier",
    "highlight": false,
    "usdMonthly": 99,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 99,00 USD (gồm M365 E5 + Copilot + Entra Suite + Agent 365)",
    "priceDisplayUsd": "99,00 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bộ công cụ Frontier cao cấp nhất: tích hợp giám sát, bảo mật và quản trị trợ lý ảo Agent 365; bảo mật/danh tính/tuân thủ hợp nhất và AI thiết kế cho công việc.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Frontier Suite)"
      },
      {
        "label": "Quy mô áp dụng",
        "val": "Tập đoàn & Doanh nghiệp quy mô lớn"
      },
      {
        "label": "Bộ tính năng",
        "val": "M365 E5 + Copilot + Entra Suite + Agent 365"
      },
      {
        "label": "AI & Bảo mật",
        "val": "Giám sát, bảo mật & quản trị AI Agent hợp nhất"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Gói cấp phép toàn diện nhất trong hệ sinh thái Microsoft 365 Enterprise 2026",
      "Tích hợp sẵn Agent 365 (15 USD/tháng khi mua rời) để quản trị AI Agent ở quy mô lớn",
      "Đơn giản hóa hợp đồng license cho tổ chức triển khai đồng bộ AI & Zero Trust",
      "Báo giá VNĐ chi tiết theo số lượng seat và cam kết từ nhà phân phối"
    ]
  },
  {
    "id": "teams-enterprise",
    "name": "Teams Enterprise",
    "category": "enterprise",
    "badge": "Teams Độc lập",
    "highlight": false,
    "usdMonthly": 8.55,
    "globalUsdNote": "Xác nhận live VN 21/12/2026: 8,55 USD (dành cho gói E1/E3/E5 không Teams)",
    "priceDisplayUsd": "8,55 USD",
    "priceUnit": "/người dùng/tháng (Thanh toán theo năm, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Bản quyền Microsoft Teams độc lập cấp Enterprise phục vụ chat, họp trực tuyến, hội thảo lớn và cộng tác cho các doanh nghiệp dùng gói nền không Teams.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Enterprise (Teams)"
      },
      {
        "label": "Họp trực tuyến",
        "val": "Họp 1.000 người + View-only 10.000 người"
      },
      {
        "label": "Ghi hình & Lưu trữ",
        "val": "Ghi âm/hình cuộc họp, phòng Breakout"
      },
      {
        "label": "Khả năng kết hợp",
        "val": "Ghép cùng Office 365 / M365 Enterprise"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Triển khai Microsoft Teams chuẩn Enterprise cho tổ chức trên 300 người dùng",
      "Tích hợp bảo mật, lưu giữ dữ liệu (Retention) và chính sách quản trị Teams",
      "Phụ đề trực tiếp, chia phòng họp nhóm (Breakout Rooms) và Webinar",
      "Báo giá VNĐ chính thức theo số lượng license khi liên hệ tư vấn"
    ]
  },
  {
    "id": "m365-f1",
    "name": "Microsoft 365 F1 (Frontline)",
    "category": "frontline",
    "badge": "Mới bổ sung • Tuyến đầu",
    "highlight": false,
    "usdMonthly": 3,
    "globalUsdNote": "Tham khảo giá Mỹ 2026: 3,00 USD (có Teams) / 2,50 USD (không Teams) — Xác nhận giá VN qua NPP",
    "priceDisplayUsd": "3,00 USD",
    "priceUnit": "/người dùng/tháng (Tham khảo USD toàn cầu, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Gói tối ưu chi phí cho nhân viên tuyến đầu (cửa hàng, nhà máy, hiện trường, logistics): Microsoft Teams, quản trị danh tính và Office bản chỉ đọc.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Frontline (Nhân viên tuyến đầu)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Word, Excel, PowerPoint (Web/Mobile, chỉ đọc)"
      },
      {
        "label": "Lưu trữ",
        "val": "2 GB OneDrive (không gồm hộp thư đầy đủ)"
      },
      {
        "label": "Cộng tác & Bảo mật",
        "val": "Microsoft Teams + Entra ID P1 + Intune"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ đối chiếu NPP VN"
      }
    ],
    "features": [
      "Thiết kế cho nhân sự ca kíp, bán lẻ, kho vận không ngồi cố định máy tính",
      "Tích hợp Microsoft Teams (Shifts, Walkie Talkie, giao ca trực tuyến)",
      "Quản lý truy cập thiết bị chia sẻ và bảo vệ tài khoản nhân viên",
      "Giá niêm yết tham khảo USD toàn cầu — liên hệ báo giá VNĐ chính xác từ NPP"
    ]
  },
  {
    "id": "m365-f3",
    "name": "Microsoft 365 F3 (Frontline)",
    "category": "frontline",
    "badge": "Mới bổ sung • Tuyến đầu",
    "highlight": false,
    "usdMonthly": 10,
    "globalUsdNote": "Tham khảo giá Mỹ 2026: 10,00 USD (có Teams) / 8,93 USD (không Teams) — Xác nhận giá VN qua NPP",
    "priceDisplayUsd": "10,00 USD",
    "priceUnit": "/người dùng/tháng (Tham khảo USD toàn cầu, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Nền tảng đầy đủ cho nhân viên tuyến đầu cần thao tác tạo/chỉnh sửa tài liệu trên Web/Mobile, hộp thư Exchange 2 GB, Teams và bảo mật Windows/Intune.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Frontline (Nhân viên tuyến đầu)"
      },
      {
        "label": "Ứng dụng Office",
        "val": "Web & Mobile (tạo & chỉnh sửa)"
      },
      {
        "label": "Email & Lưu trữ",
        "val": "Exchange 2 GB + OneDrive 2 GB"
      },
      {
        "label": "Bảo mật & Thiết bị",
        "val": "Intune + Entra ID P1 + Windows Enterprise"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ đối chiếu NPP VN"
      }
    ],
    "features": [
      "Cho phép chỉnh sửa Word, Excel, PowerPoint trên điện thoại/tablet/trình duyệt",
      "Quản trị ca làm việc, đào tạo nội bộ & giao tiếp tức thời qua Microsoft Teams",
      "Bảo mật dữ liệu doanh nghiệp trên thiết bị cá nhân hoặc dùng chung",
      "Giá niêm yết tham khảo USD toàn cầu — liên hệ báo giá VNĐ chính xác từ NPP"
    ]
  },
  {
    "id": "github-copilot-business",
    "name": "GitHub Copilot Business",
    "category": "github_copilot",
    "badge": "Cho đội ngũ Dev",
    "highlight": true,
    "usdMonthly": 19,
    "globalUsdNote": "Giá niêm yết GitHub 21/12/2026: 19,00 USD/user/tháng (kèm 1.900 AI credits/user/tháng)",
    "priceDisplayUsd": "19,00 USD",
    "priceUnit": "/người dùng/tháng (Chưa gồm thuế • Có thể gắn Azure Billing)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Trợ lý AI lập trình cho tổ chức & đội phát triển phần mềm: gợi ý code không giới hạn, quản trị chính sách tập trung và pool AI credits dùng chung.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Tổ chức)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "1.900 credits/user (1 credit = 0,01 USD)"
      },
      {
        "label": "Gợi ý code & NES",
        "val": "Không giới hạn (Code completions)"
      },
      {
        "label": "Kênh thanh toán",
        "val": "GitHub / Liên kết Azure Billing (xác nhận NPP)"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Gộp pool AI credits cấp tổ chức cho Copilot Chat, CLI, cloud agents & model nâng cao",
      "Quản trị chính sách tập trung, tắt/bật gợi ý code trùng lặp công khai",
      "Cam kết bảo vệ mã nguồn doanh nghiệp (không dùng code riêng để train model công cộng)",
      "Lưu ý: khác với Microsoft 365 Copilot — xác nhận kênh cấp hóa đơn VAT/Azure với NPP VN"
    ]
  },
  {
    "id": "github-copilot-enterprise",
    "name": "GitHub Copilot Enterprise",
    "category": "github_copilot",
    "badge": "Enterprise Dev AI",
    "highlight": false,
    "usdMonthly": 39,
    "globalUsdNote": "Giá niêm yết GitHub 21/12/2026: 39,00 USD/user/tháng (yêu cầu GitHub Enterprise Cloud)",
    "priceDisplayUsd": "39,00 USD",
    "priceUnit": "/người dùng/tháng (Chưa gồm thuế • Kèm 3.900 AI credits/user/tháng)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Cấp độ cao nhất cho tập đoàn phần mềm: hiểu sâu toàn bộ codebase nội bộ, quản trị AI Agent chi tiết, bảo mật nâng cao và pool 3.900 AI credits/user.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Enterprise)"
      },
      {
        "label": "Yêu cầu gói nền",
        "val": "GitHub Enterprise Cloud"
      },
      {
        "label": "AI Credits / tháng",
        "val": "3.900 credits/user (pool cấp Enterprise)"
      },
      {
        "label": "Ngữ cảnh & Quản trị",
        "val": "Toàn bộ repo nội bộ, Agent governance"
      },
      {
        "label": "Báo giá VNĐ",
        "val": "Liên hệ tư vấn & báo giá"
      }
    ],
    "features": [
      "Hỏi đáp, phân tích kiến trúc & tạo pull request dựa trên tri thức codebase công ty",
      "Quản trị quyền hạn, chính sách bảo mật & data residency chuẩn doanh nghiệp lớn",
      "Hỗ trợ tích hợp hóa đơn qua Azure Subscription hoặc hợp đồng Enterprise",
      "Liên hệ DaiDongShop để kiểm tra phương án thanh toán & chứng từ VNĐ"
    ]
  },
  {
    "id": "github-copilot-pro",
    "name": "GitHub Copilot Pro",
    "category": "github_copilot",
    "badge": "Cá nhân • Tham khảo",
    "highlight": false,
    "usdMonthly": 10,
    "globalUsdNote": "Giá niêm yết GitHub 21/12/2026 (có gói Copilot Free 0 USD giới hạn)",
    "priceDisplayUsd": "10,00 USD",
    "priceUnit": "/tháng (Gói cá nhân tham khảo, chưa gồm thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Gói tiêu chuẩn cho lập trình viên cá nhân: gợi ý code không giới hạn và định mức GitHub AI Credits tương đương 10 USD/tháng cho Chat & agent.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Cá nhân)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "Định mức tương đương 10 USD/tháng"
      },
      {
        "label": "Gợi ý code & NES",
        "val": "Không giới hạn"
      },
      {
        "label": "Tùy chọn miễn phí",
        "val": "Copilot Free: 0 USD (giới hạn)"
      },
      {
        "label": "Trạng thái",
        "val": "Tham khảo (mua trực tiếp GitHub)"
      }
    ],
    "features": [
      "Hỗ trợ đa trình soạn thảo: VS Code, Visual Studio, JetBrains, Xcode, Neovim",
      "Truy cập Copilot Chat và nhiều mô hình AI phù hợp cho tác vụ lập trình hằng ngày",
      "Không có bảng quản trị chính sách tập trung như gói Business/Enterprise",
      "Doanh nghiệp nên chọn Copilot Business (19 USD) để quản trị & xuất hóa đơn hợp lệ"
    ]
  },
  {
    "id": "github-copilot-pro-plus",
    "name": "GitHub Copilot Pro+",
    "category": "github_copilot",
    "badge": "Cá nhân nâng cao",
    "highlight": false,
    "usdMonthly": 39,
    "globalUsdNote": "Giá niêm yết GitHub 21/12/2026: 39,00 USD/tháng (định mức AI credits cao hơn)",
    "priceDisplayUsd": "39,00 USD",
    "priceUnit": "/tháng (Gói cá nhân nâng cao tham khảo, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Dành cho lập trình viên cường độ cao cần chạy nhiều tác vụ agent và truy cập các mô hình suy luận cao cấp với quỹ AI credits lớn hơn.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Cá nhân nâng cao)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "Định mức tương đương 39 USD/tháng"
      },
      {
        "label": "Mô hình AI",
        "val": "Hỗ trợ các mô hình suy luận cao cấp"
      },
      {
        "label": "Gợi ý code & NES",
        "val": "Không giới hạn"
      },
      {
        "label": "Trạng thái",
        "val": "Tham khảo (mua trực tiếp GitHub)"
      }
    ],
    "features": [
      "Phù hợp senior developer thường xuyên dùng Copilot agent, CLI và refactor lớn",
      "Mở rộng hạn mức tác vụ so với gói Copilot Pro (10 USD/tháng)",
      "Cơ chế tính theo mức dùng AI credits minh bạch (1 credit = 0,01 USD)",
      "Gói cá nhân — doanh nghiệp cần quản lý seat nên chọn Business / Enterprise"
    ]
  },
  {
    "id": "github-copilot-max",
    "name": "GitHub Copilot Max",
    "category": "github_copilot",
    "badge": "Mới 2026 • Cường độ cao",
    "highlight": false,
    "usdMonthly": 100,
    "globalUsdNote": "Giá niêm yết GitHub 21/12/2026: 100,00 USD/tháng (gói cá nhân AI credits cao nhất)",
    "priceDisplayUsd": "100,00 USD",
    "priceUnit": "/tháng (Gói cá nhân cường độ cao tham khảo, chưa thuế)",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Gói cá nhân cao nhất của GitHub Copilot năm 2026 dành cho kỹ sư phần mềm vận hành AI Agent liên tục với quỹ AI credits lớn nhất.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Cá nhân Max)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "Quỹ AI credits cá nhân lớn nhất"
      },
      {
        "label": "Gợi ý code & NES",
        "val": "Không giới hạn"
      },
      {
        "label": "Tác vụ hỗ trợ",
        "val": "Agent workflows, CLI, cloud agents nặng"
      },
      {
        "label": "Trạng thái",
        "val": "Tham khảo (mua trực tiếp GitHub)"
      }
    ],
    "features": [
      "Tối ưu cho kỹ sư làm việc toàn thời gian với AI coding agent đa bước",
      "Giảm tình trạng hết credit giữa tháng khi chạy tác vụ suy luận & review lớn",
      "Bao gồm toàn bộ quyền lợi của Copilot Pro+ với hạn mức cao vượt trội",
      "Lưu ý giá niêm yết tham khảo trên GitHub.com (chưa gồm thuế)"
    ]
  },
  {
    "id": "m365-extended-security-mgmt",
    "name": "Entra ID • Intune • Purview",
    "category": "extended",
    "badge": "Liên hệ báo giá",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Tham khảo USD Mỹ 2026: Entra ID P1 từ 7,00 USD — Báo giá VNĐ theo nhà phân phối",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Tham khảo USD toàn cầu • Báo giá VNĐ theo nhà phân phối",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Các gói mở rộng quản trị danh tính (Microsoft Entra ID P1/P2), quản lý thiết bị (Intune Plan 1/Suite) và quản trị tuân thủ dữ liệu (Purview).",
    "specs": [
      {
        "label": "Nhóm sản phẩm",
        "val": "Danh tính, Thiết bị & Tuân thủ"
      },
      {
        "label": "Tham khảo Entra ID P1",
        "val": "~7,00 USD/user/tháng (giá Mỹ 2026)"
      },
      {
        "label": "Sản phẩm khác",
        "val": "Entra ID P2, Intune Suite, Purview..."
      },
      {
        "label": "Xác nhận giá VNĐ",
        "val": "Chờ báo giá từ nhà phân phối"
      },
      {
        "label": "Trạng thái",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Cấp phép linh hoạt theo từng phân hệ bảo mật hoặc bổ sung cho Tenant sẵn có",
      "Kiểm tra đối chiếu chính xác đơn giá VNĐ từ nhà phân phối trước khi chốt hợp đồng",
      "Không áp giá VNĐ cố định trước khi có xác nhận margin & tỷ giá chính thức",
      "Hỗ trợ tư vấn kỹ thuật cấu hình SSO, MFA, Conditional Access & MDM"
    ]
  },
  {
    "id": "m365-extended-apps-dynamics",
    "name": "Exchange • Visio • Project • Dynamics & Power",
    "category": "extended",
    "badge": "Liên hệ báo giá",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Tham khảo USD Mỹ 2026: Exchange P1 4,00 • Visio P2 15,00 • Project P3 30,00 USD",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Tham khảo USD toàn cầu • Báo giá VNĐ theo nhà phân phối",
    "vndStatus": "Liên hệ báo giá VNĐ",
    "description": "Các giải pháp chuyên biệt của Microsoft: Exchange Online Plan 1/2, Visio Plan 1/2, Planner & Project Plan 1/3/5, Dynamics 365 và Power Platform (Power BI / Apps).",
    "specs": [
      {
        "label": "Exchange Online P1",
        "val": "Tham khảo ~4,00 USD/user/tháng (Mỹ)"
      },
      {
        "label": "Visio Plan 2",
        "val": "Tham khảo ~15,00 USD/user/tháng (Mỹ)"
      },
      {
        "label": "Planner & Project P3",
        "val": "Tham khảo ~30,00 USD/user/tháng (Mỹ)"
      },
      {
        "label": "ERP / CRM / BI",
        "val": "Dynamics 365, Power Platform (liên hệ)"
      },
      {
        "label": "Trạng thái",
        "val": "Liên hệ báo giá VNĐ từ NPP"
      }
    ],
    "features": [
      "Đầy đủ các SKU bản quyền chuyên ngành cho phòng Kỹ thuật, PMO, Tài chính & Sales",
      "Mua bổ sung trực tiếp vào Tenant Microsoft 365 doanh nghiệp đang vận hành",
      "Cam kết báo giá VNĐ minh bạch sau khi xác nhận chính xác từ nhà phân phối",
      "Tư vấn phương án cấp phép, hợp đồng và chứng từ theo quy định khi triển khai chính thức"
    ]
  }
];
