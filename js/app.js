// ========================================================
// DAIDONGSHOP MICROSOFT 365 VN - CORE JAVASCRIPT LOGIC
// Domain: mic.daidongdevice.com
// ========================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCategoryTabs();
  initSearch();
  initFooterQuickLinks();
  renderProducts();
  initQuoteBuilder();
  initFaq();
  initModal();
});

let currentCategory = "all";
let currentSearch = "";

function formatUsd(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return "Liên hệ báo giá";
  }
  return `${amount.toLocaleString("vi-VN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })} USD`;
}

function initNavbar() {
  const cleanPhone = (M365_CONFIG.hotline || "").replace(/\s+/g, "");
  const navHotlineBtn = document.getElementById("navHotlineBtn");
  const navHotlineText = document.getElementById("navHotlineText");
  if (navHotlineBtn && cleanPhone) {
    navHotlineBtn.href = `tel:${cleanPhone}`;
  }
  if (navHotlineText && M365_CONFIG.hotlineDisplay) {
    navHotlineText.innerText = M365_CONFIG.hotlineDisplay;
  }

  const fabHotlineBtn = document.getElementById("fabHotlineBtn");
  if (fabHotlineBtn && cleanPhone) {
    fabHotlineBtn.href = `tel:${cleanPhone}`;
    fabHotlineBtn.title = `Gọi Hotline: ${M365_CONFIG.hotlineDisplay}`;
  }

  const fabZaloBtn = document.getElementById("fabZaloBtn");
  if (fabZaloBtn && M365_CONFIG.zaloUrl) {
    fabZaloBtn.href = M365_CONFIG.zaloUrl;
  }

  const fabMessengerBtn = document.getElementById("fabMessengerBtn");
  if (fabMessengerBtn && M365_CONFIG.messengerUrl) {
    fabMessengerBtn.href = M365_CONFIG.messengerUrl;
  }

  document.querySelectorAll(".nav-messenger-link").forEach(link => {
    if (M365_CONFIG.messengerUrl) {
      link.href = M365_CONFIG.messengerUrl;
    }
  });

  const footerHotlineLink = document.getElementById("footerHotlineLink");
  if (footerHotlineLink && cleanPhone) {
    footerHotlineLink.href = `tel:${cleanPhone}`;
    footerHotlineLink.innerText = M365_CONFIG.hotlineDisplay;
  }

  document.querySelectorAll(".nav-zalo-link").forEach(link => {
    link.href = M365_CONFIG.zaloUrl;
  });
}

function getCategoryName(catId) {
  const found = M365_CONFIG.categories.find(c => c.id === catId);
  return found ? found.name : "Microsoft 365";
}

function getCategoryCount(catId) {
  if (catId === "all") return M365_SERVICES.length;
  return M365_SERVICES.filter(item => item.category === catId).length;
}

function initCategoryTabs() {
  const tabsContainer = document.getElementById("categoryTabs");
  if (!tabsContainer) return;

  tabsContainer.innerHTML = M365_CONFIG.categories.map(cat => `
    <button type="button" class="tab-btn ${cat.id === "all" ? "active" : ""}" data-cat="${cat.id}">
      <i class="${cat.icon}"></i>
      <span>${cat.name}</span>
      <span class="tab-count">${getCategoryCount(cat.id)}</span>
    </button>
  `).join("");

  tabsContainer.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.cat);
    });
  });
}

function setActiveCategory(catId) {
  currentCategory = catId;
  const tabsContainer = document.getElementById("categoryTabs");
  if (tabsContainer) {
    tabsContainer.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === catId);
    });
  }
  renderProducts();
}

function initSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim().toLowerCase();
    renderProducts();
  });
}

function initFooterQuickLinks() {
  document.querySelectorAll("[data-quick-cat]").forEach(link => {
    link.addEventListener("click", () => {
      const cat = link.getAttribute("data-quick-cat");
      if (cat) setActiveCategory(cat);
    });
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  let filtered = M365_SERVICES;

  if (currentCategory !== "all") {
    filtered = filtered.filter(item => item.category === currentCategory);
  }

  if (currentSearch) {
    filtered = filtered.filter(item => {
      const haystack = [
        item.name,
        item.description,
        item.badge || "",
        item.globalUsdNote || "",
        item.priceDisplayUsd || "",
        getCategoryName(item.category),
        ...(item.specs || []).map(s => `${s.label} ${s.val}`),
        ...(item.features || [])
      ].join(" ").toLowerCase();
      return haystack.includes(currentSearch);
    });
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 48px 20px; color:#94a3b8; background: rgba(15,23,42,0.5); border: 1px dashed rgba(148,163,184,0.2); border-radius: 16px;">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 1.8rem; margin-bottom: 10px; color: #22d3ee;"></i>
        <p>Không tìm thấy gói Microsoft 365 phù hợp với từ khóa "${currentSearch}".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const catName = getCategoryName(item.category);
    const isQuoteOnly = item.usdMonthly === null || item.usdMonthly === undefined;

    return `
      <div class="product-card ${item.highlight ? "featured" : ""}" id="card-${item.id}">
        <div class="card-top-meta">
          <span class="card-cat-pill">${catName}</span>
          <span class="card-badge">${item.badge || "Microsoft 365"}</span>
        </div>

        <h3 class="card-title">${item.name}</h3>
        <p class="card-desc">${item.description}</p>

        <div class="card-price-box">
          <div class="card-price-row">
            <span class="card-price ${isQuoteOnly ? "quote-price" : ""}">${item.priceDisplayUsd}</span>
            <span class="card-vnd-pill">${item.vndStatus || "Liên hệ báo giá VNĐ"}</span>
          </div>
          <span class="card-price-unit">${item.priceUnit || ""}</span>
          ${item.globalUsdNote ? `<span class="card-global-note"><i class="fa-solid fa-circle-info"></i> ${item.globalUsdNote}</span>` : ""}
        </div>

        <ul class="specs-list">
          ${item.specs.map(spec => `
            <li>
              <span class="spec-label">${spec.label}</span>
              <span class="spec-val">${spec.val}</span>
            </li>
          `).join("")}
        </ul>

        <ul class="features-list">
          ${item.features.map(f => `
            <li>
              <i class="fa-solid fa-circle-check"></i>
              <span>${f}</span>
            </li>
          `).join("")}
        </ul>

        <div class="card-actions">
          <button type="button" class="btn-card-order" onclick="openOrderModal('${item.id}')">
            <i class="fa-solid fa-file-signature"></i> Liên Hệ Báo Giá
          </button>
          <button type="button" class="btn-card-trial" onclick="openQuickZalo('${item.id}')" title="Nhận tư vấn nhanh qua Zalo">
            <i class="fa-solid fa-comment-dots"></i> Zalo
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function initQuoteBuilder() {
  const select = document.getElementById("calcProductSelect");
  const addonSelect = document.getElementById("calcAddonSelect");
  const seatInput = document.getElementById("calcSeatInput");
  const presetsContainer = document.getElementById("calcSeatPresets");
  if (!select || !addonSelect || !seatInput || !presetsContainer) return;

  select.innerHTML = M365_SERVICES.map(s => {
    const usdTag = s.usdMonthly !== null ? `${formatUsd(s.usdMonthly)}/user/tháng` : "Liên hệ báo giá";
    return `<option value="${s.id}">[${getCategoryName(s.category)}] ${s.name} — ${usdTag}</option>`;
  }).join("");

  // Default to popular Business Standard
  const defaultPlan = M365_SERVICES.find(s => s.id === "m365-business-standard");
  if (defaultPlan) {
    select.value = defaultPlan.id;
  }

  addonSelect.innerHTML = M365_CONFIG.calculatorAddons.map(a =>
    `<option value="${a.id}">${a.name}</option>`
  ).join("");

  presetsContainer.innerHTML = M365_CONFIG.seatPresets.map(p => `
    <button type="button" class="cycle-btn ${p.seats === 10 ? "active" : ""}" data-seats="${p.seats}">
      ${p.label}
      <span class="cycle-tag">${p.tag}</span>
    </button>
  `).join("");

  const syncPresetHighlight = (seats) => {
    presetsContainer.querySelectorAll(".cycle-btn").forEach(btn => {
      btn.classList.toggle("active", parseInt(btn.dataset.seats, 10) === seats);
    });
  };

  presetsContainer.querySelectorAll(".cycle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const seats = parseInt(btn.dataset.seats, 10) || 10;
      seatInput.value = seats;
      syncPresetHighlight(seats);
      updateQuoteSummary();
    });
  });

  seatInput.addEventListener("input", () => {
    let val = parseInt(seatInput.value, 10);
    if (isNaN(val) || val < 1) val = 1;
    syncPresetHighlight(val);
    updateQuoteSummary();
  });

  select.addEventListener("change", updateQuoteSummary);
  addonSelect.addEventListener("change", updateQuoteSummary);

  updateQuoteSummary();

  const calcOrderBtn = document.getElementById("calcOrderBtn");
  if (calcOrderBtn) {
    calcOrderBtn.addEventListener("click", () => {
      const seats = Math.max(1, parseInt(seatInput.value, 10) || 10);
      const addon = M365_CONFIG.calculatorAddons.find(a => a.id === addonSelect.value);
      const prod = M365_SERVICES.find(s => s.id === select.value);
      if (!prod) return;

      let summaryParts = [`${seats} Users`];
      if (addon && addon.id !== "none") {
        summaryParts.push(`Kèm: ${addon.name}`);
      }
      if (prod.usdMonthly !== null) {
        const monthlyTotal = (prod.usdMonthly + (addon ? addon.usdMonthly : 0)) * seats;
        const annualTotal = monthlyTotal * 12;
        summaryParts.push(`Tham khảo: ~${formatUsd(annualTotal)}/năm (chưa thuế) — Cần báo giá VNĐ`);
      } else {
        summaryParts.push("Nhóm mở rộng — Cần báo giá VNĐ từ nhà phân phối");
      }

      openOrderModal(prod.id, summaryParts.join(" | "));
    });
  }
}

function updateQuoteSummary() {
  const select = document.getElementById("calcProductSelect");
  const addonSelect = document.getElementById("calcAddonSelect");
  const seatInput = document.getElementById("calcSeatInput");
  if (!select || !addonSelect || !seatInput) return;

  const prod = M365_SERVICES.find(s => s.id === select.value);
  const addon = M365_CONFIG.calculatorAddons.find(a => a.id === addonSelect.value) || M365_CONFIG.calculatorAddons[0];
  const seats = Math.max(1, parseInt(seatInput.value, 10) || 1);
  if (!prod) return;

  document.getElementById("calcSelectedName").innerText = prod.name;
  document.getElementById("calcSelectedAddon").innerText = addon.id === "none" ? "Không" : addon.name;
  document.getElementById("calcSelectedSeats").innerText = `${seats} Users`;

  const monthlyEl = document.getElementById("calcMonthlyUsd");
  const annualEl = document.getElementById("calcAnnualUsd");

  if (prod.usdMonthly === null || prod.usdMonthly === undefined) {
    monthlyEl.innerText = "Liên hệ báo giá";
    annualEl.innerText = "Liên hệ báo giá";
  } else {
    const unitUsd = prod.usdMonthly + (addon.usdMonthly || 0);
    const monthlyUsd = unitUsd * seats;
    const annualUsd = monthlyUsd * 12;
    monthlyEl.innerText = `${formatUsd(monthlyUsd)} / tháng`;
    annualEl.innerText = `${formatUsd(annualUsd)} / năm`;
  }
}

function initFaq() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-question");
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

function initModal() {
  const overlay = document.getElementById("orderModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    overlay.classList.remove("active");
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("active");
  });

  const form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitOrder();
    });
  }
}

function openOrderModal(productId, customScaleText = "") {
  const prod = M365_SERVICES.find(s => s.id === productId);
  if (!prod) return;

  document.getElementById("modalProdName").value = `${prod.name} (${getCategoryName(prod.category)})`;
  document.getElementById("modalProdScale").value = customScaleText
    ? customScaleText
    : `Tham khảo: ${prod.priceDisplayUsd} ${prod.usdMonthly !== null ? "/user/tháng" : ""} — Cần báo giá VNĐ`;

  document.getElementById("orderModal").classList.add("active");
}

function openQuickZalo(productId) {
  const prod = M365_SERVICES.find(s => s.id === productId);
  if (!prod) return;

  const usdRef = prod.usdMonthly !== null ? ` (niêm yết tham khảo ${formatUsd(prod.usdMonthly)}/user/tháng)` : "";
  const msg = `Chào CÔNG TY TNHH DAIDONG, mình cần tư vấn & nhận báo giá VNĐ tham khảo cho gói ${prod.name}${usdRef} từ trang mic.daidongdevice.com. Nhờ hỗ trợ giúp mình nhé!`;
  window.open(`${M365_CONFIG.zaloUrl}?text=${encodeURIComponent(msg)}`, "_blank");
}

function submitOrder() {
  const fullName = document.getElementById("modalCustName").value.trim();
  const phone = document.getElementById("modalCustPhone").value.trim();
  const email = document.getElementById("modalCustEmail").value.trim();
  const note = document.getElementById("modalCustNote").value.trim();
  const consent = document.getElementById("modalConsent");

  if (!fullName || !phone) {
    alert("Vui lòng điền họ tên / tên doanh nghiệp và số điện thoại Zalo liên hệ!");
    return;
  }

  if (consent && !consent.checked) {
    alert("Vui lòng xác nhận đồng ý Chính sách bảo mật dữ liệu cá nhân & Điều khoản sử dụng!");
    return;
  }

  const prodName = document.getElementById("modalProdName").value;
  const prodScale = document.getElementById("modalProdScale").value;

  const message = `KÍNH GỬI CÔNG TY TNHH DAIDONG - YÊU CẦU TƯ VẤN MICROSOFT 365
-------------------------------------
• Khách hàng / DN: ${fullName}
• Số điện thoại: ${phone}
• Email / Tên miền: ${email || "Không có"}
• Gói Microsoft 365: ${prodName}
• Quy mô / Tham khảo: ${prodScale}
• Ghi chú thêm: ${note || "Cần tư vấn & kiểm tra báo giá VNĐ từ nhà phân phối"}
-------------------------------------
Gửi từ trang mic.daidongdevice.com, nhờ hỗ trợ tư vấn và kiểm tra báo giá giúp mình!`;

  window.open(`${M365_CONFIG.zaloUrl}?text=${encodeURIComponent(message)}`, "_blank");
  document.getElementById("orderModal").classList.remove("active");
  alert("Cảm ơn bạn! Hệ thống đang mở Zalo để gửi yêu cầu tư vấn.");
}

function copyBankAccount(btnEl) {
  const accountNo = (M365_CONFIG.banking && M365_CONFIG.banking.accountNo) || "838556868";
  const targetBtn = btnEl || document.getElementById("copyStkBtn");

  const markCopied = () => {
    if (!targetBtn) return;
    const span = targetBtn.querySelector("span");
    const origText = span ? span.innerText : "";
    targetBtn.classList.add("copied");
    if (span) span.innerText = "Đã sao chép STK!";
    setTimeout(() => {
      targetBtn.classList.remove("copied");
      if (span && origText) span.innerText = origText;
    }, 2000);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(accountNo).then(markCopied).catch(() => {
      fallbackCopyText(accountNo, markCopied);
    });
  } else {
    fallbackCopyText(accountNo, markCopied);
  }
}

function fallbackCopyText(text, onDone) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    if (onDone) onDone();
  } finally {
    document.body.removeChild(ta);
  }
}

window.openOrderModal = openOrderModal;
window.openQuickZalo = openQuickZalo;
window.copyBankAccount = copyBankAccount;
