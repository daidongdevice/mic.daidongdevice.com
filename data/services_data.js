// Dữ liệu Danh mục Microsoft 365, GitHub Copilot & Domain/Tenant — cập nhật 22/12/2026
// Chế độ hiển thị: "Liên hệ báo giá" (không niêm yết giá cố định công khai trên website).

const M365_SERVICES = [
  {
    "id": "m365-business-basic",
    "name": "Microsoft 365 Business Basic",
    "category": "business_teams",
    "badge": "Tối ưu cho văn phòng web",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Hỗ trợ chính sách giá bản địa hóa riêng cho doanh nghiệp Việt Nam — liên hệ báo giá",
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Hỗ trợ chính sách giá riêng cho doanh nghiệp Việt Nam — liên hệ báo giá",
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "tối ưu khi nâng cấp từ Standard",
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Cài đặt tối đa 5 PC/Mac, 5 máy tính bảng và 5 điện thoại cho mỗi người dùng",
      "Luôn cập nhật phiên bản Office mới nhất thay thế gói mua đứt cũ",
      "Lý tưởng cho doanh nghiệp đã có hệ thống Email/Chat riêng nhưng cần Office bản quyền",
      "Báo giá , hợp đồng và chứng từ áp dụng theo xác nhận kênh phân phối"
    ]
  },
  {
    "id": "m365-business-basic-no-teams",
    "name": "Business Basic (no Teams)",
    "category": "business_no_teams",
    "badge": "Không gồm Teams",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "badge": "Tiết kiệm khi bỏ Teams",
    "highlight": true,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Lựa chọn tối ưu chi phí hơn khi doanh nghiệp không cần Microsoft Teams",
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Tối ưu chi phí hơn so với bản Business Premium có Teams",
      "Bảo vệ toàn diện điểm cuối (Endpoint), email và dữ liệu doanh nghiệp",
      "Hỗ trợ Windows Autopilot, Azure Virtual Desktop và BitLocker quản trị tập trung",
      "Phù hợp doanh nghiệp chú trọng an ninh mạng nhưng đã chuẩn hóa nền tảng họp khác"
    ]
  },
  {
    "id": "addon-copilot-business",
    "name": "Microsoft 365 Copilot Business (Add-on)",
    "category": "addon",
    "badge": "Trợ lý AI Business",
    "highlight": true,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Bổ sung trợ lý AI Microsoft 365 Copilot cho các gói Business (Basic, Standard, Premium) hiện có mà không cần đổi sang gói Enterprise.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "Add-on Copilot (Business)"
      },
      {
        "label": "Ưu đãi hiện hành",
        "val": "Liên hệ kiểm tra chương trình NPP"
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Tích hợp trực tiếp vào tài khoản Business đang sử dụng trên Tenant hiện tại",
      "Hỗ trợ soạn thảo Word, tạo công thức & biểu đồ Excel, thiết kế PowerPoint bằng AI",
      "Tóm tắt luồng email dài trên Outlook và biên bản cuộc họp trên Microsoft Teams",
      "Liên hệ Zalo/Messenger để kiểm tra điều kiện ưu đãi mới nhất từ nhà phân phối"
    ]
  },
  {
    "id": "addon-defender-business",
    "name": "Microsoft Defender for Business",
    "category": "addon",
    "badge": "Bảo mật điểm cuối EDR",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Hỗ trợ chính sách giá riêng cho doanh nghiệp Việt Nam — liên hệ báo giá",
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Quản lý vòng đời, quyền truy cập và tuân thủ cho toàn bộ AI Agent trong tổ chức",
      "Giám sát rủi ro bảo mật khi Agent tương tác với dữ liệu Microsoft 365 nội bộ",
      "Phù hợp doanh nghiệp triển khai mở rộng Agent trên E3/E5 chưa nâng lên E7",
      "Xác nhận chính xác điều kiện cấp phép và báo giá từ nhà phân phối"
    ]
  },
  {
    "id": "addon-ems-e3",
    "name": "Enterprise Mobility + Security E3 (EMS E3)",
    "category": "addon",
    "badge": "Danh tính & MDM",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "badge": "Office DN lớn",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Bộ chuẩn mực cho doanh nghiệp từ 300 nhân sự đến tập đoàn đa chi nhánh",
      "Đợt cập nhật 01/07/2026 bổ sung thêm năng lực Defender for Office 365 Plan 1",
      "Quản lý thiết bị Intune, nâng cấp Windows Enterprise & bảo vệ danh tính Entra ID P1",
      "Sẵn sàng kết nối Microsoft 365 Copilot Enterprise và Agent 365"
    ]
  },
  {
    "id": "m365-e5",
    "name": "Microsoft 365 E5",
    "category": "enterprise",
    "badge": "Chuẩn Zero Trust",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Gói cấp phép toàn diện nhất trong hệ sinh thái Microsoft 365 Enterprise 2026",
      "Tích hợp sẵn Agent 365 để quản trị AI Agent ở quy mô lớn",
      "Đơn giản hóa hợp đồng license cho tổ chức triển khai đồng bộ AI & Zero Trust",
      "Báo giá chi tiết theo số lượng seat và cam kết từ nhà phân phối"
    ]
  },
  {
    "id": "teams-enterprise",
    "name": "Teams Enterprise",
    "category": "enterprise",
    "badge": "Teams Độc lập",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Triển khai Microsoft Teams chuẩn Enterprise cho tổ chức trên 300 người dùng",
      "Tích hợp bảo mật, lưu giữ dữ liệu (Retention) và chính sách quản trị Teams",
      "Phụ đề trực tiếp, chia phòng họp nhóm (Breakout Rooms) và Webinar",
      "Báo giá chính thức theo số lượng license khi liên hệ tư vấn"
    ]
  },
  {
    "id": "m365-f1",
    "name": "Microsoft 365 F1 (Frontline)",
    "category": "frontline",
    "badge": "Nhân viên tuyến đầu",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Thiết kế cho nhân sự ca kíp, bán lẻ, kho vận không ngồi cố định máy tính",
      "Tích hợp Microsoft Teams (Shifts, Walkie Talkie, giao ca trực tuyến)",
      "Quản lý truy cập thiết bị chia sẻ và bảo vệ tài khoản nhân viên",
      "Giá niêm yết tham khảo toàn cầu — liên hệ báo giá chính xác từ NPP"
    ]
  },
  {
    "id": "m365-f3",
    "name": "Microsoft 365 F3 (Frontline)",
    "category": "frontline",
    "badge": "Nhân viên tuyến đầu",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Cho phép chỉnh sửa Word, Excel, PowerPoint trên điện thoại/tablet/trình duyệt",
      "Quản trị ca làm việc, đào tạo nội bộ & giao tiếp tức thời qua Microsoft Teams",
      "Bảo mật dữ liệu doanh nghiệp trên thiết bị cá nhân hoặc dùng chung",
      "Giá niêm yết tham khảo toàn cầu — liên hệ báo giá chính xác từ NPP"
    ]
  },
  {
    "id": "github-copilot-business",
    "name": "GitHub Copilot Business",
    "category": "github_copilot",
    "badge": "Cho đội ngũ Dev",
    "highlight": true,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Trợ lý AI lập trình cho tổ chức & đội phát triển phần mềm: gợi ý code không giới hạn, quản trị chính sách tập trung và pool AI credits dùng chung.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Tổ chức)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "1.900 credits/user"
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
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
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Hỏi đáp, phân tích kiến trúc & tạo pull request dựa trên tri thức codebase công ty",
      "Quản trị quyền hạn, chính sách bảo mật & data residency chuẩn doanh nghiệp lớn",
      "Hỗ trợ tích hợp hóa đơn qua Azure Subscription hoặc hợp đồng Enterprise",
      "Liên hệ DaiDongShop để kiểm tra phương án thanh toán & chứng từ"
    ]
  },
  {
    "id": "github-copilot-pro",
    "name": "GitHub Copilot Pro",
    "category": "github_copilot",
    "badge": "Cá nhân • Tham khảo",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Gói tiêu chuẩn cho lập trình viên cá nhân: gợi ý code không giới hạn và định mức GitHub AI Credits hàng tháng cho Chat & agent.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Cá nhân)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "Định mức gói hàng tháng"
      },
      {
        "label": "Gợi ý code & NES",
        "val": "Không giới hạn"
      },
      {
        "label": "Tùy chọn miễn phí",
        "val": "Copilot Free: liên hệ (giới hạn)"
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
      "Doanh nghiệp nên chọn Copilot Business để quản trị & xuất hóa đơn hợp lệ"
    ]
  },
  {
    "id": "github-copilot-pro-plus",
    "name": "GitHub Copilot Pro+",
    "category": "github_copilot",
    "badge": "Cá nhân nâng cao",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Dành cho lập trình viên cường độ cao cần chạy nhiều tác vụ agent và truy cập các mô hình suy luận cao cấp với quỹ AI credits lớn hơn.",
    "specs": [
      {
        "label": "Nhóm gói",
        "val": "GitHub Copilot (Cá nhân nâng cao)"
      },
      {
        "label": "AI Credits / tháng",
        "val": "Theo định mức gói hàng tháng"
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
      "Mở rộng hạn mức tác vụ vượt trội so với gói Copilot Pro",
      "Cơ chế tính theo mức dùng GitHub AI credits linh hoạt",
      "Gói cá nhân — doanh nghiệp cần quản lý seat nên chọn Business / Enterprise"
    ]
  },
  {
    "id": "github-copilot-max",
    "name": "GitHub Copilot Max",
    "category": "github_copilot",
    "badge": "Mới 2026 • Cường độ cao",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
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
    "id": "domain-vn-tenant",
    "name": "Tên Miền .vn / .com.vn & Tạo Tenant M365",
    "category": "domain_tenant",
    "badge": "Cho DN mới thành lập",
    "highlight": true,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để kiểm tra tên miền còn trống & báo giá",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo đuôi tên miền (.vn / .com.vn / .io.vn) & thời hạn đăng ký",
    "vndStatus": "Tư vấn 1:1",
    "description": "Tư vấn chọn tên miền Việt Nam (.vn, .com.vn, .io.vn) đẹp, hỗ trợ đăng ký chính chủ đứng tên doanh nghiệp (eKYC theo quy định VNNIC) và gắn sẵn vào Tenant Microsoft 365 mới.",
    "specs": [
      {
        "label": "Nhóm dịch vụ",
        "val": "Domain Việt Nam & Tenant M365"
      },
      {
        "label": "Đuôi tên miền",
        "val": ".vn, .com.vn, .io.vn, .net.vn..."
      },
      {
        "label": "Chủ sở hữu",
        "val": "Đứng tên chính chủ doanh nghiệp khách"
      },
      {
        "label": "Kèm cấu hình DNS",
        "val": "TXT, MX, CNAME, SPF, DKIM, DMARC"
      },
      {
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Kiểm tra nhanh tên miền còn trống phù hợp tên thương hiệu & MST doanh nghiệp",
      "Hướng dẫn hoàn tất hồ sơ bản khai / eKYC chính chủ theo quy định VNNIC",
      "Tích hợp thẳng tên miền @tencongty.vn vào Microsoft 365 Tenant mới",
      "Cấu hình chống giả mạo email (SPF, DKIM, DMARC) giúp gửi mail vào hộp thư chính"
    ]
  },
  {
    "id": "domain-intl-tenant",
    "name": "Tên Miền Quốc Tế (.com / .net / .org) & Tạo Tenant",
    "category": "domain_tenant",
    "badge": "Tên miền quốc tế",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để kiểm tra tên miền còn trống & báo giá",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo đuôi tên miền quốc tế & thời hạn đăng ký",
    "vndStatus": "Tư vấn 1:1",
    "description": "Hỗ trợ kiểm tra, đăng ký tên miền quốc tế (.com, .net, .org, .co...) đứng tên doanh nghiệp và cấu hình DNS đầy đủ để khởi tạo email & Microsoft 365 Tenant mới.",
    "specs": [
      {
        "label": "Nhóm dịch vụ",
        "val": "Domain Quốc tế & Tenant M365"
      },
      {
        "label": "Đuôi tên miền",
        "val": ".com, .net, .org, .info, .co..."
      },
      {
        "label": "Chủ sở hữu",
        "val": "Bàn giao quyền quản trị chính chủ"
      },
      {
        "label": "Kèm cấu hình DNS",
        "val": "TXT, MX, CNAME, SPF, DKIM, DMARC"
      },
      {
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Phù hợp startup, công ty xuất nhập khẩu, công nghệ cần thương hiệu quốc tế",
      "Xác thực tên miền ngay trong Microsoft 365 Admin Center, không gián đoạn DNS",
      "Hỗ trợ trỏ đồng thời website doanh nghiệp (A/CNAME) và email Microsoft 365",
      "Nhắc lịch gia hạn tên miền định kỳ để tránh gián đoạn email công ty"
    ]
  },
  {
    "id": "m365-tenant-dns-setup",
    "name": "Dịch Vụ Khởi Tạo Tenant & Bảo Mật Ban Đầu",
    "category": "domain_tenant",
    "badge": "Triển khai trọn gói",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Áp dụng cho cả doanh nghiệp mới lẫn doanh nghiệp đã có sẵn tên miền",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Triển khai 1 lần theo số lượng tài khoản & yêu cầu",
    "vndStatus": "Tư vấn 1:1",
    "description": "Dịch vụ trọn gói tạo Microsoft 365 Tenant mới (.onmicrosoft.com & tên miền riêng), tạo user, phân quyền, bật MFA/Security defaults và chặn app lạ (OAuth consent).",
    "specs": [
      {
        "label": "Nhóm dịch vụ",
        "val": "Triển khai Tenant & Bảo mật"
      },
      {
        "label": "Cấu hình Email",
        "val": "MX, Autodiscover, SPF, DKIM, DMARC"
      },
      {
        "label": "Bảo mật nền",
        "val": "MFA, Security defaults, Admin Consent"
      },
      {
        "label": "Bàn giao",
        "val": "Tài khoản Global Admin chính chủ khách"
      },
      {
        "label": "Giá bán",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Thiết lập chuẩn kiến trúc Tenant sạch ngay từ đầu, tránh lỗi phân quyền & bảo mật",
      "Bật Security defaults / MFA và khóa tự cấp quyền app lạ (chống consent phishing)",
      "Tạo tài khoản nhân viên, gán license & hướng dẫn cài đặt Outlook/Teams cơ bản",
      "Có thể báo giá thêm nếu doanh nghiệp cần chuyển email cũ (migration) từ Gmail/hosting"
    ]
  },
  {
    "id": "m365-extended-security-mgmt",
    "name": "Entra ID • Intune • Purview",
    "category": "extended",
    "badge": "Liên hệ báo giá",
    "highlight": false,
    "usdMonthly": null,
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Các gói mở rộng quản trị danh tính (Microsoft Entra ID P1/P2), quản lý thiết bị (Intune Plan 1/Suite) và quản trị tuân thủ dữ liệu (Purview).",
    "specs": [
      {
        "label": "Nhóm sản phẩm",
        "val": "Danh tính, Thiết bị & Tuân thủ"
      },
      {
        "label": "Tham khảo Entra ID P1",
        "val": "Liên hệ báo giá"
      },
      {
        "label": "Sản phẩm khác",
        "val": "Entra ID P2, Intune Suite, Purview..."
      },
      {
        "label": "Xác nhận giá",
        "val": "Chờ báo giá từ nhà phân phối"
      },
      {
        "label": "Trạng thái",
        "val": "Liên hệ báo giá"
      }
    ],
    "features": [
      "Cấp phép linh hoạt theo từng phân hệ bảo mật hoặc bổ sung cho Tenant sẵn có",
      "Kiểm tra đối chiếu chính xác báo giá từ nhà phân phối trước khi chốt hợp đồng",
      "Không áp giá cố định trước khi có xác nhận margin & tỷ giá chính thức",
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
    "globalUsdNote": "Liên hệ Zalo / Messenger / Email để nhận báo giá & ưu đãi mới nhất",
    "priceDisplayUsd": "Liên hệ báo giá",
    "priceUnit": "Theo số lượng user, chu kỳ thanh toán & nhu cầu thực tế",
    "vndStatus": "Tư vấn 1:1",
    "description": "Các giải pháp chuyên biệt của Microsoft: Exchange Online Plan 1/2, Visio Plan 1/2, Planner & Project Plan 1/3/5, Dynamics 365 và Power Platform (Power BI / Apps).",
    "specs": [
      {
        "label": "Exchange Online P1",
        "val": "Liên hệ báo giá"
      },
      {
        "label": "Visio Plan 2",
        "val": "Liên hệ báo giá"
      },
      {
        "label": "Planner & Project P3",
        "val": "Liên hệ báo giá"
      },
      {
        "label": "ERP / CRM / BI",
        "val": "Dynamics 365, Power Platform (liên hệ)"
      },
      {
        "label": "Trạng thái",
        "val": "Liên hệ báo giá từ NPP"
      }
    ],
    "features": [
      "Đầy đủ các SKU bản quyền chuyên ngành cho phòng Kỹ thuật, PMO, Tài chính & Sales",
      "Mua bổ sung trực tiếp vào Tenant Microsoft 365 doanh nghiệp đang vận hành",
      "Cam kết báo giá minh bạch sau khi xác nhận chính xác từ nhà phân phối",
      "Tư vấn phương án cấp phép, hợp đồng và chứng từ theo quy định khi triển khai chính thức"
    ]
  }
];
