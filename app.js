/**
 * VIỆC LÀM ZÔ MAN — Interactive Mini Portal + Admin Mode Engine
 * Supports live bonus editing, monthly breakdown editing, local disk sync, and Google Sheets sync.
 */

(function () {
  const ADMIN_CRED_SHA256 = "e3941dc5c59f312566cc101b2ccbeb49e263917e5761ad3bcce4a4281c7e52a1";
  const STORAGE_KEY_JOBS = "zoman_jobs_data_v4_1512";
  const STORAGE_KEY_WEBHOOK = "zoman_sheet_webhook_v1";
  const SESSION_KEY_ADMIN = "zoman_admin_session_v1";

  function getWebhookUrl() {
    const custom = (localStorage.getItem(STORAGE_KEY_WEBHOOK) || "").trim();
    return custom || (SITE_CONFIG.googleSheetWebhookUrl || "").trim();
  }

  function validateWebhookFormat(url) {
    if (!url) return { ok: false, msg: "Chưa có đường dẫn Web App URL." };
    if (url.includes("docs.google.com/spreadsheets")) {
      return {
        ok: false,
        msg: "Đây là link bảng tính Google Sheets, KHÔNG phải link Web App Apps Script. Bạn cần vào Tiện ích mở rộng -> Apps Script -> Triển khai -> Ứng dụng web để lấy link có dạng https://script.google.com/macros/s/.../exec"
      };
    }
    if (!url.startsWith("https://script.google.com/macros/s/") || !url.includes("/exec")) {
      return {
        ok: false,
        msg: "Link cần bắt đầu bằng https://script.google.com/macros/s/... và kết thúc bằng /exec (không dùng bản /dev)."
      };
    }
    return { ok: true, msg: "Đúng định dạng Web App URL." };
  }

  async function postToGoogleSheet(payloadObj) {
    const webhookUrl = getWebhookUrl();
    const check = validateWebhookFormat(webhookUrl);
    if (!check.ok) {
      throw new Error(check.msg);
    }

    // CRITICAL: credentials: "omit" prevents Google multi-account cookies in Chrome/Edge
    // from hijacking /macros/s/.../exec into a 401/302 login chooser!
    const bodyText = JSON.stringify(payloadObj);
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: bodyText
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({ status: "success" }));
        if (data && data.status === "error") {
          throw new Error(data.message || "Apps Script trả về lỗi.");
        }
        return data;
      }
      throw new Error("HTTP " + res.status);
    } catch (corsErr) {
      // If opened via file:// where browser blocks reading 302 redirect CORS response
      // ONLY fall back if it was a generic TypeError (Failed to fetch) on local file://,
      // wait: in file://, a CORS POST already hit doPost BEFORE the 302 redirect if online!
      // Check connectivity via GET ping with credentials: "omit" to confirm server is reachable without duplicating the row!
      if (corsErr && corsErr.name === "TypeError") {
        const pingUrl = webhookUrl + (webhookUrl.includes("?") ? "&" : "?") + "action=ping&t=" + Date.now();
        const pingRes = await fetch(pingUrl, { method: "GET", mode: "cors", credentials: "omit" });
        if (pingRes.ok) {
          return { status: "success", note: "sent_via_redirect" };
        }
      }
      throw corsErr;
    }
  }

  // Preserve clean factory defaults for reset
  const DEFAULT_JOBS = JSON.parse(JSON.stringify(JOBS_DATA));

  const PANO_BY_ID = {
    "newwing": "assets/factories/pano_newwing.jpg",
    "luxshare": "assets/factories/pano_luxshare_qc.jpg",
    "luxshare-qc": "assets/factories/pano_luxshare_qc.jpg",
    "luxshare-vt": "assets/factories/pano_luxshare_vt.jpg",
    "lens": "assets/factories/pano_lens.jpg",
    "sunwoda": "assets/factories/pano_sunwoda.jpg",
    "shunyun": "assets/factories/pano_shunyun.jpg",
    "fukang": "assets/factories/pano_fukang.jpg",
    "goertek": "assets/factories/pano_goertek.jpg",
    "fushan": "assets/factories/pano_fushan.jpg",
    "fii": "assets/factories/pano_fii.jpg",
    "fuyu": "assets/factories/pano_fii.jpg",
    "fulian": "assets/factories/pano_fii.jpg",
    "celink": "assets/factories/pano_celink.jpg",
    "fushan-vh": "assets/factories/pano_fushan_vh.jpg"
  };

  function upgradeLegacyImages(arr) {
    if (!Array.isArray(arr)) return arr;
    let changed = false;
    arr.forEach((job) => {
      if (job && PANO_BY_ID[job.id] && (!job.image || job.image.includes("/fac_"))) {
        job.image = PANO_BY_ID[job.id];
        changed = true;
      }
    });
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(arr));
      } catch (e) {}
    }
    return arr;
  }

  function loadInitialJobs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_JOBS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return upgradeLegacyImages(parsed);
      }
    } catch (e) {
      // ignore corrupted storage
    }
    return JSON.parse(JSON.stringify(DEFAULT_JOBS));
  }

  let jobsList = loadInitialJobs();

  const state = {
    isAdmin: sessionStorage.getItem(SESSION_KEY_ADMIN) === "1",
    filter: "all",
    keyword: "",
    province: "all",
    minBonus: 0,
    sortBy: "priority",
    activeModalJobId: null
  };

  // DOM References
  const keyProjectsGrid = document.getElementById("key-projects-grid");
  const jobsGrid = document.getElementById("jobs-grid");
  const jobsCountLabel = document.getElementById("jobs-count-label");
  const summaryTableBody = document.getElementById("summary-table-body");
  const faqList = document.getElementById("faq-list");
  const filterPills = document.getElementById("filter-pills");
  const sortSelect = document.getElementById("sort-select");

  const heroSearchForm = document.getElementById("hero-search-form");
  const heroKeyword = document.getElementById("hero-keyword");
  const heroProvince = document.getElementById("hero-province");
  const heroMinBonus = document.getElementById("hero-min-bonus");

  const modalBackdrop = document.getElementById("job-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalKicker = document.getElementById("modal-kicker");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalApplyBtn = document.getElementById("modal-apply-btn");

  const factorySelects = document.querySelectorAll(".js-factory-select");
  const applicationForms = document.querySelectorAll(".js-application-form");
  const copyShareBtn = document.getElementById("copy-share-btn");

  // Admin DOM References
  const adminLoginTrigger = document.getElementById("admin-login-trigger");
  const adminBar = document.getElementById("admin-bar");
  const adminSaveIndicator = document.getElementById("admin-save-indicator");
  const adminOpenDashBtn = document.getElementById("admin-open-dashboard-btn");
  const adminSheetBtn = document.getElementById("admin-sheet-btn");
  const adminAddJobBtn = document.getElementById("admin-add-job-btn");
  const adminExportBtn = document.getElementById("admin-export-btn");
  const adminResetBtn = document.getElementById("admin-reset-btn");
  const adminLogoutBtn = document.getElementById("admin-logout-btn");

  const adminLoginModal = document.getElementById("admin-login-modal");
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminLoginClose = document.getElementById("admin-login-close");
  const adminUsernameInput = document.getElementById("admin-username");
  const adminPasswordInput = document.getElementById("admin-password");
  const adminTogglePwBtn = document.getElementById("admin-toggle-pw");
  const adminLoginError = document.getElementById("admin-login-error");

  const adminDashModal = document.getElementById("admin-dashboard-modal");
  const adminDashClose = document.getElementById("admin-dash-close");
  const adminDashCancel = document.getElementById("admin-dash-cancel");
  const adminDashAddBtn = document.getElementById("admin-dash-add-btn");
  const adminBulkTbody = document.getElementById("admin-bulk-tbody");
  const adminBulkSaveBtn = document.getElementById("admin-bulk-save-btn");

  const adminEditModal = document.getElementById("admin-edit-modal");
  const adminEditTitle = document.getElementById("admin-edit-title");
  const adminEditClose = document.getElementById("admin-edit-close");
  const adminEditCancel = document.getElementById("admin-edit-cancel");
  const adminEditSaveBtn = document.getElementById("admin-edit-save-btn");
  const editDeleteJobBtn = document.getElementById("edit-delete-job-btn");
  const editAutoSumBtn = document.getElementById("edit-auto-sum-btn");
  const editAddRowBtn = document.getElementById("edit-add-row-btn");
  const editBreakdownRows = document.getElementById("edit-breakdown-rows");

  // Helpers
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVnd(num) {
    const n = Math.max(0, Math.round(Number(num) || 0));
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function formatDots(num) {
    const n = Math.max(0, Math.round(Number(num) || 0));
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  // Pure-JS SHA-256 fallback (works even on non-HTTPS LAN / file://)
  function sha256Pure(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  async function computeSha256(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
    } catch (e) {
      // fallback below
    }
    const utf8 = unescape(encodeURIComponent(text));
    return sha256Pure(utf8);
  }

  // Visible jobs (hide `isHidden` for regular visitors, keep visible with badge for Admin)
  function getPublicOrAdminJobs() {
    return state.isAdmin ? jobsList : jobsList.filter((j) => !j.isHidden);
  }

  // Update "Tất cả (N)" pill count
  function updateAllFilterCount() {
    const visibleCount = getPublicOrAdminJobs().length;
    const allPill = filterPills.querySelector('[data-filter="all"]');
    if (allPill) allPill.textContent = `Tất cả (${visibleCount})`;
  }

  // Populate Factory Dropdowns in both forms
  function populateFactorySelects() {
    const activeJobs = jobsList.filter((j) => !j.isHidden).sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    factorySelects.forEach((sel) => {
      const current = sel.value;
      sel.innerHTML = `<option value="">-- Chọn nhà máy (hoặc để Zô Man tư vấn) --</option>`;
      activeJobs.forEach((job) => {
        const opt = document.createElement("option");
        opt.value = job.id;
        opt.textContent = `${job.name} (${job.province} • Thưởng ${job.totalBonusText})`;
        sel.appendChild(opt);
      });
      if (current) sel.value = current;
    });
  }

  function selectFactoryAndScroll(jobId) {
    factorySelects.forEach((sel) => {
      sel.value = jobId;
    });
    const targetForm = document.getElementById("dang-ky");
    if (targetForm) {
      targetForm.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = targetForm.querySelector('input[name="fullName"]');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  }

  // Render Key Projects Showcase
  function renderKeyProjects() {
    const pool = getPublicOrAdminJobs();
    let flagships = pool
      .filter((j) => j.isKeyProject)
      .sort((a, b) => (a.flagshipRank || a.keyRank || 99) - (b.flagshipRank || b.keyRank || 99))
      .slice(0, 3);

    if (flagships.length === 0) {
      flagships = pool.slice(0, 3);
    }

    keyProjectsGrid.innerHTML = flagships
      .map(
        (job) => `
      <article class="key-card ${job.isHidden ? "is-hidden-job" : ""}">
        <div class="key-photo-wrap">
          <img src="${esc(job.image)}" alt="${esc(job.name)}" loading="lazy">
          <span class="key-ribbon">${esc(job.isHidden ? "ĐANG TẠM ẨN" : job.badge || "Trọng điểm")}</span>
          <span class="key-watermark" aria-hidden="true"><img src="assets/brand/06_logo-white-mono.svg" alt=""></span>
          <span class="key-date-pill">${esc(job.effectiveDate)}</span>
        </div>
        <div class="key-body">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
            <div>
              <div class="key-loc">📍 ${esc(job.industrialPark)} • ${esc(job.province)}</div>
              <h3 class="anton key-name">${esc(job.name)}</h3>
              <div class="key-group">${esc(job.groupName)} • ${esc(job.role || "Công nhân sản xuất")}</div>
            </div>
            ${
              state.isAdmin
                ? `<button type="button" class="admin-inline-edit-btn js-admin-edit" data-id="${esc(job.id)}">✏️ Sửa thưởng</button>`
                : ""
            }
          </div>

          <div class="bonus-hero-box">
            <div>
              <div class="lbl">Tổng thưởng khi qua Zô Man</div>
              <div style="font-size:12px; color:rgba(255,255,255,0.85);">Nhà máy + Zô Man</div>
            </div>
            <div class="amt">${esc(job.totalBonusText)}</div>
          </div>

          <div class="bonus-split">
            <div class="split-box">
              <div class="s-lbl">Nhà máy thưởng</div>
              <div class="s-val">${esc(job.factoryBonusText)}</div>
              <div class="s-sub">Trong ${esc(job.factoryDuration)}</div>
            </div>
            <div class="split-box zm">
              <div class="s-lbl">Zô Man thưởng</div>
              <div class="s-val">${esc(job.zomanBonusText)}</div>
              <div class="s-sub">Trong ${esc(job.zomanDuration)}</div>
            </div>
          </div>

          <div class="key-cond">⚠ ${esc(job.condition)}</div>

          <div class="card-actions">
            <button type="button" class="btn btn-outline js-open-modal" data-id="${esc(job.id)}">Chi tiết thưởng</button>
            <button type="button" class="btn btn-primary js-apply-job" data-id="${esc(job.id)}">Ứng tuyển ngay</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function getFilteredJobs() {
    let list = [...getPublicOrAdminJobs()];

    if (state.filter === "key") {
      list = list.filter((j) => j.isKeyProject);
    } else if (state.filter === "Bắc Giang" || state.filter === "Bắc Ninh") {
      list = list.filter((j) => j.province === state.filter);
    } else if (state.filter === "high") {
      list = list.filter((j) => j.totalBonus >= 13000000);
    }

    if (state.province !== "all") {
      list = list.filter((j) => j.province === state.province);
    }

    if (state.minBonus > 0) {
      list = list.filter((j) => j.totalBonus >= state.minBonus);
    }

    if (state.keyword.trim()) {
      const q = state.keyword.trim().toLowerCase();
      list = list.filter(
        (j) =>
          j.name.toLowerCase().includes(q) ||
          (j.groupName || "").toLowerCase().includes(q) ||
          (j.industrialPark || "").toLowerCase().includes(q) ||
          j.province.toLowerCase().includes(q)
      );
    }

    if (state.sortBy === "bonus-desc") {
      list.sort((a, b) => b.totalBonus - a.totalBonus);
    } else if (state.sortBy === "zoman-desc") {
      list.sort((a, b) => b.zomanBonus - a.zomanBonus);
    } else {
      list.sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    }

    return list;
  }

  function isCardReorderEnabled() {
    return (
      state.isAdmin &&
      state.sortBy === "priority" &&
      state.filter === "all" &&
      state.province === "all" &&
      state.minBonus === 0 &&
      !state.keyword.trim()
    );
  }

  function normalizeJobRanks() {
    jobsList.forEach((job, idx) => {
      job.keyRank = idx + 1;
    });
  }

  async function reorderJobsByIds(draggedId, targetId) {
    if (!draggedId || !targetId || draggedId === targetId) return;
    jobsList.sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    const fromIdx = jobsList.findIndex((j) => j.id === draggedId);
    const toIdx = jobsList.findIndex((j) => j.id === targetId);
    if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return;
    const [moved] = jobsList.splice(fromIdx, 1);
    jobsList.splice(toIdx, 0, moved);
    normalizeJobRanks();
    await persistJobsData(`Đổi vị trí ${moved.shortName || moved.name} -> #${toIdx + 1}`);
  }

  async function moveJobByStep(jobId, delta) {
    jobsList.sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    const fromIdx = jobsList.findIndex((j) => j.id === jobId);
    if (fromIdx < 0) return;
    const toIdx = Math.max(0, Math.min(jobsList.length - 1, fromIdx + delta));
    if (fromIdx === toIdx) return;
    const [moved] = jobsList.splice(fromIdx, 1);
    jobsList.splice(toIdx, 0, moved);
    normalizeJobRanks();
    await persistJobsData(`Đổi vị trí ${moved.shortName || moved.name} -> #${toIdx + 1}`);
  }

  function renderJobsGrid() {
    const totalPool = getPublicOrAdminJobs().length;
    const filtered = getFilteredJobs();
    const canDrag = isCardReorderEnabled();
    jobsCountLabel.textContent = `Đang hiển thị ${filtered.length}/${totalPool} dự án`;

    const reorderBannerHtml = state.isAdmin
      ? canDrag
        ? `<div class="admin-reorder-banner">
            <span>✋ <strong>Chế độ sắp xếp vị trí đang bật:</strong> Kéo thả trực tiếp các thẻ công ty bên dưới (hoặc bấm <strong>◀ ▶</strong>) để thay đổi vị trí hiển thị.</span>
            <button type="button" class="btn btn-outline js-open-bulk-order" style="padding:6px 12px; font-size:12px; background:#FFFFFF; color:var(--ink);">⇅ Sắp xếp dạng bảng</button>
          </div>`
        : `<div class="admin-reorder-banner">
            <span>ℹ️ Bạn đang lọc hoặc sắp xếp theo tiêu chí khác. Về chế độ mặc định để kéo thả trực tiếp vị trí các công ty.</span>
            <button type="button" class="btn btn-primary js-reset-for-drag" style="padding:6px 12px; font-size:12px;">Về mặc định để kéo thả</button>
          </div>`
      : "";

    if (filtered.length === 0) {
      jobsGrid.innerHTML = `
        ${reorderBannerHtml}
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="font-size:18px; margin-bottom:6px;">Không tìm thấy nhà máy khớp bộ lọc hiện tại</h3>
          <p style="font-size:14px; color:var(--gray-500); margin-bottom:14px;">Bạn có thể xóa bộ lọc để xem toàn bộ dự án hoặc gọi trực tiếp 0325.515.068 để được tư vấn theo khu vực mong muốn.</p>
          <button type="button" id="reset-filters-btn" class="btn btn-primary">Xem lại tất cả nhà máy</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
      return;
    }

    jobsGrid.innerHTML =
      reorderBannerHtml +
      filtered
        .map(
          (job, idx) => `
      <article class="job-card ${job.isHidden ? "is-hidden-job" : ""} ${canDrag ? "is-draggable" : ""}" data-job-id="${esc(job.id)}" ${canDrag ? 'draggable="true"' : ""}>
        ${
          canDrag
            ? `<div class="admin-drag-bar">
                <span class="admin-drag-handle" title="Giữ chuột và kéo sang vị trí mong muốn">⠿ Vị trí #${idx + 1} • Kéo đổi chỗ</span>
                <span class="admin-move-btns">
                  <button type="button" class="admin-move-btn js-card-move-prev" data-id="${esc(job.id)}" title="Đẩy lên trước" ${idx === 0 ? "disabled" : ""}>◀</button>
                  <button type="button" class="admin-move-btn js-card-move-next" data-id="${esc(job.id)}" title="Đẩy xuống sau" ${idx === filtered.length - 1 ? "disabled" : ""}>▶</button>
                </span>
              </div>`
            : ""
        }
        <div class="job-top">
          <img src="${esc(job.image)}" alt="${esc(job.name)}" class="job-thumb" loading="lazy">
          <div class="job-head-info">
            <span class="job-badge-inline ${job.isKeyProject ? "key" : ""}">${esc(
              job.isHidden ? "Đang ẩn" : job.badge || "Đang tuyển"
            )}</span>
            <h3 class="job-card-title">${esc(job.name)}</h3>
            <div class="job-card-group" title="${esc(job.groupName || "")}">${esc(job.groupName || "")}</div>
            <div class="job-card-loc">📍 ${esc(job.industrialPark)} • ${esc(job.province)}</div>
          </div>
          ${
            state.isAdmin
              ? `<button type="button" class="admin-inline-edit-btn js-admin-edit" data-id="${esc(job.id)}" title="Sửa mức thưởng">✏️ Sửa</button>`
              : ""
          }
        </div>

        <div class="job-salary-pill">
          <span>Tổng thưởng qua Zô Man</span>
          <strong>${esc(job.totalBonusText)}</strong>
        </div>

        <div class="job-mini-split">
          <span>Nhà máy: <b>${esc(job.factoryBonusText)}</b> (${esc(job.factoryDuration)})</span>
          <span class="zm-val">Zô Man: <b>${esc(job.zomanBonusText)}</b></span>
        </div>

        <div class="job-tags">
          ${(job.tags || []).map((t) => `<span class="job-tag">${esc(t)}</span>`).join("")}
        </div>

        <div class="card-actions">
          <button type="button" class="btn btn-outline js-open-modal" data-id="${esc(job.id)}">Xem chi tiết</button>
          <button type="button" class="btn btn-primary js-apply-job" data-id="${esc(job.id)}">Ứng tuyển</button>
        </div>
      </article>
    `
        )
        .join("");
  }

  // Drag & Drop handlers on Landing Page Jobs Grid (Admin Mode)
  let draggedGridJobId = null;

  jobsGrid.addEventListener("dragstart", (e) => {
    if (!isCardReorderEnabled()) return;
    const card = e.target.closest(".job-card[data-job-id]");
    if (!card) return;
    draggedGridJobId = card.dataset.jobId;
    card.classList.add("is-dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", draggedGridJobId);
    }
  });

  jobsGrid.addEventListener("dragover", (e) => {
    if (!draggedGridJobId || !isCardReorderEnabled()) return;
    const card = e.target.closest(".job-card[data-job-id]");
    if (!card || card.dataset.jobId === draggedGridJobId) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    jobsGrid.querySelectorAll(".job-card.is-drag-over").forEach((el) => {
      if (el !== card) el.classList.remove("is-drag-over");
    });
    card.classList.add("is-drag-over");
  });

  jobsGrid.addEventListener("dragleave", (e) => {
    const card = e.target.closest(".job-card[data-job-id]");
    if (card && !card.contains(e.relatedTarget)) {
      card.classList.remove("is-drag-over");
    }
  });

  jobsGrid.addEventListener("drop", async (e) => {
    if (!draggedGridJobId || !isCardReorderEnabled()) return;
    const card = e.target.closest(".job-card[data-job-id]");
    e.preventDefault();
    const sourceId = draggedGridJobId;
    const targetId = card ? card.dataset.jobId : null;
    draggedGridJobId = null;
    jobsGrid.querySelectorAll(".job-card.is-dragging, .job-card.is-drag-over").forEach((el) => {
      el.classList.remove("is-dragging", "is-drag-over");
    });
    if (targetId && sourceId !== targetId) {
      await reorderJobsByIds(sourceId, targetId);
    }
  });

  jobsGrid.addEventListener("dragend", () => {
    draggedGridJobId = null;
    jobsGrid.querySelectorAll(".job-card.is-dragging, .job-card.is-drag-over").forEach((el) => {
      el.classList.remove("is-dragging", "is-drag-over");
    });
  });

  jobsGrid.addEventListener("click", async (e) => {
    const resetDragBtn = e.target.closest(".js-reset-for-drag");
    if (resetDragBtn) {
      resetAllFilters();
      return;
    }
    const openBulkOrderBtn = e.target.closest(".js-open-bulk-order");
    if (openBulkOrderBtn && state.isAdmin) {
      openAdminDashboard();
      return;
    }
    const prevBtn = e.target.closest(".js-card-move-prev");
    if (prevBtn && isCardReorderEnabled()) {
      await moveJobByStep(prevBtn.dataset.id, -1);
      return;
    }
    const nextBtn = e.target.closest(".js-card-move-next");
    if (nextBtn && isCardReorderEnabled()) {
      await moveJobByStep(nextBtn.dataset.id, 1);
    }
  });

  function resetAllFilters() {
    state.filter = "all";
    state.keyword = "";
    state.province = "all";
    state.minBonus = 0;
    state.sortBy = "priority";

    heroKeyword.value = "";
    heroProvince.value = "all";
    heroMinBonus.value = "0";
    sortSelect.value = "priority";

    filterPills.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    renderJobsGrid();
  }

  function renderSummaryTable() {
    const pool = [...getPublicOrAdminJobs()].sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    summaryTableBody.innerHTML = pool
      .map(
        (job) => `
      <tr class="${job.isKeyProject ? "is-key-row" : ""} ${job.isHidden ? "is-hidden-job" : ""}">
        <td>
          <div class="tbl-project">
            <span>${esc(job.shortName || job.name)}</span>
            ${job.isKeyProject ? `<span class="tbl-badge">Trọng điểm</span>` : ""}
            ${job.isHidden ? `<span class="tbl-badge" style="background:#6B7280;">Đang ẩn</span>` : ""}
          </div>
          <div style="font-size:12px; color:var(--gray-500); font-weight:600;">${esc(job.effectiveDate)}</div>
        </td>
        <td>${esc(job.province)}<div style="font-size:12px; color:var(--gray-500); font-weight:500;">${esc(job.industrialPark)}</div></td>
        <td>${esc(job.factoryBonusText)} <span style="font-size:12px; color:var(--gray-500);">/ ${esc(job.factoryDuration)}</span></td>
        <td style="color:var(--red);">${esc(job.zomanBonusText)} <span style="font-size:12px; color:var(--gray-500);">/ ${esc(job.zomanDuration)}</span></td>
        <td><span class="tbl-total">${esc(job.totalBonusText)}</span></td>
        <td style="text-align:right; white-space:nowrap;">
          ${
            state.isAdmin
              ? `<button type="button" class="admin-inline-edit-btn js-admin-edit" data-id="${esc(job.id)}" style="margin-right:6px;">✏️ Sửa thưởng</button>`
              : ""
          }
          <button type="button" class="btn btn-outline tbl-btn js-open-modal" data-id="${esc(job.id)}">Chi tiết</button>
          <button type="button" class="btn btn-primary tbl-btn js-apply-job" data-id="${esc(job.id)}" style="margin-left:6px;">Đăng ký</button>
        </td>
      </tr>
    `
      )
      .join("");
  }

  function renderAllSections() {
    updateAllFilterCount();
    populateFactorySelects();
    renderKeyProjects();
    renderJobsGrid();
    renderSummaryTable();
  }

  function renderFaq() {
    faqList.innerHTML = FAQS_DATA.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">${esc(item.a)}</div>
      </div>
    `
    ).join("");

    faqList.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // Open Public Detail Modal
  function openJobModal(jobId) {
    const job = jobsList.find((j) => j.id === jobId);
    if (!job) return;

    state.activeModalJobId = job.id;
    modalKicker.textContent = `${job.industrialPark} • ${job.province} • ${job.effectiveDate}`;
    modalTitle.textContent = job.name;

    const breakdownRows = (job.breakdown || [])
      .map(
        (row) => `
      <tr>
        <td><strong>${esc(row.label)}</strong></td>
        <td>${esc(row.factory)}</td>
        <td>${esc(row.zoman)}</td>
        <td style="color:var(--red); font-weight:800;">${esc(row.total)}</td>
      </tr>
    `
      )
      .join("");

    modalBody.innerHTML = `
      <div class="modal-top-summary">
        <img src="${esc(job.image)}" alt="${esc(job.name)}">
        <div>
          <div style="font-size:13px; font-weight:700; color:var(--gray-500); margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
            <span>${esc(job.groupName)} • Vị trí: <strong style="color:var(--ink);">${esc(job.role || "Công nhân sản xuất")}</strong></span>
            ${
              state.isAdmin
                ? `<button type="button" class="admin-inline-edit-btn js-admin-edit-from-modal" data-id="${esc(job.id)}">✏️ Sửa công ty này</button>`
                : ""
            }
          </div>
          <div class="modal-total-bar">
            <div>
              <div style="font-size:12px; font-weight:700; color:var(--ink);">Tổng thưởng khi đi làm qua Zô Man</div>
              <div style="font-size:12px; color:var(--gray-500);">Nhà máy: ${esc(job.factoryBonusText)} (${esc(job.factoryDuration)}) + Zô Man: ${esc(job.zomanBonusText)} (${esc(job.zomanDuration)})</div>
            </div>
            <strong>${esc(job.totalBonusText)}</strong>
          </div>
          <div class="key-cond">⚠ <strong>Điều kiện nhận thưởng:</strong> ${esc(job.condition)}</div>
        </div>
      </div>

      <div>
        <h4 style="font-size:15px; font-weight:800; margin-bottom:10px; text-transform:uppercase;">Chi tiết các mốc chi trả thưởng</h4>
        <table class="modal-table">
          <thead>
            <tr>
              <th>Hạng mục / Mốc</th>
              <th>Thưởng Nhà máy</th>
              <th>Thưởng Zô Man</th>
              <th>Tổng mốc</th>
            </tr>
          </thead>
          <tbody>
            ${breakdownRows}
            <tr style="background:#FFF1F1;">
              <td><strong>TỔNG THƯỞNG</strong></td>
              <td><strong>${esc(job.factoryBonusText)}</strong></td>
              <td><strong style="color:var(--red);">${esc(job.zomanBonusText)}</strong></td>
              <td><strong style="color:var(--red); font-size:16px;">${esc(job.totalBonusText)}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      ${
        Array.isArray(job.benefits) && job.benefits.length > 0
          ? `<div style="background:#FFF8F6; border:1px solid #F3D1CE; border-radius:14px; padding:14px 16px;">
              <h4 style="font-size:14.5px; font-weight:800; margin-bottom:8px; text-transform:uppercase; color:var(--red);">Chế độ đãi ngộ &amp; Thu nhập</h4>
              <ul style="margin:0; padding-left:18px; display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:6px 18px; font-size:13.5px; font-weight:600; color:var(--ink);">
                ${job.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }

      <div style="background:var(--gray-100); border-radius:14px; padding:14px 16px; font-size:13.5px;">
        <strong>Quyền lợi hỗ trợ miễn phí 0đ:</strong> Tư vấn thủ tục hồ sơ • Xe đưa đón phỏng vấn • Hỗ trợ tìm kiếm chỗ ở gần khu công nghiệp (Ký túc xá / Nhà trọ tùy chính sách từng nhà máy).
      </div>
    `;

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeJobModal() {
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    state.activeModalJobId = null;
  }

  // ========================================================================
  // ADMIN MODE: AUTHENTICATION, PERSISTENCE & BONUS EDITORS
  // ========================================================================
  function applyAdminUiState() {
    if (state.isAdmin) {
      document.body.classList.add("is-admin");
      adminBar.hidden = false;
      adminLoginTrigger.textContent = "• Đang bật chế độ Admin (Mở bảng sửa thưởng)";
      adminLoginTrigger.classList.add("is-active");
    } else {
      document.body.classList.remove("is-admin");
      adminBar.hidden = true;
      adminLoginTrigger.textContent = "• Quản trị viên";
      adminLoginTrigger.classList.remove("is-active");
    }
    renderAllSections();
  }

  function buildDataJsFileContent(jobsArray) {
    const activeConfig = { ...SITE_CONFIG, googleSheetWebhookUrl: getWebhookUrl() };
    return (
      `/**\n * CẤU HÌNH & DỮ LIỆU CHÍNH THỨC — VIỆC LÀM ZÔ MAN\n * Đã cập nhật qua Chế độ Admin lúc ${new Date().toLocaleString("vi-VN")}\n */\n\n` +
      `const SITE_CONFIG = ${JSON.stringify(activeConfig, null, 2)};\n\n` +
      `const JOBS_DATA = ${JSON.stringify(jobsArray, null, 2)};\n\n` +
      `const FAQS_DATA = ${JSON.stringify(FAQS_DATA, null, 2)};\n`
    );
  }

  async function persistJobsData(reasonLabel) {
    // 1. Save to browser localStorage immediately
    localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobsList));
    renderAllSections();

    const timeStr = new Date().toLocaleTimeString("vi-VN");
    adminSaveIndicator.textContent = `✓ Đã lưu: ${reasonLabel} (${timeStr})`;
    adminSaveIndicator.style.color = "#34D399";

    // 2. Try saving directly to local server disk (custom-jobs.json & data.js) when running locally
    try {
      await fetch("/api/save-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify({
          jobs: jobsList,
          dataJsContent: buildDataJsFileContent(jobsList)
        })
      });
    } catch (e) {
      // Static host without /api/save-jobs — safe to ignore
    }

    // 3. Sync to Google Sheets if webhook is configured
    if (getWebhookUrl()) {
      try {
        await postToGoogleSheet({ action: "saveJobs", jobs: jobsList });
        adminSaveIndicator.textContent = `✓ Đã lưu & đồng bộ lên Google Sheet: ${reasonLabel} (${timeStr})`;
      } catch (e) {
        adminSaveIndicator.textContent = `⚠ Đã lưu trên máy nhưng chưa đồng bộ được Sheet (${e.message || "Kiểm tra kết nối Sheet"})`;
        adminSaveIndicator.style.color = "#FBBF24";
      }
    }
  }

  // Try syncing latest saved jobs from server / Google Sheets on initial load
  async function syncRemoteJobsOnBoot() {
    // Check local server custom-jobs.json first
    try {
      const res = await fetch("custom-jobs.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          jobsList = upgradeLegacyImages(data);
          localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobsList));
          renderAllSections();
          return;
        }
      }
    } catch (e) {
      // No custom-jobs.json yet
    }

    // Check Google Sheets remote config if webhook URL is set
    const webhookUrl = getWebhookUrl();
    if (webhookUrl && validateWebhookFormat(webhookUrl).ok) {
      try {
        const url = webhookUrl + (webhookUrl.includes("?") ? "&" : "?") + "action=getJobs&t=" + Date.now();
        const res = await fetch(url, { method: "GET", mode: "cors", credentials: "omit" });
        if (res.ok) {
          const json = await res.json();
          if (
            json &&
            Array.isArray(json.jobs) &&
            json.jobs.length > 0 &&
            json.jobs.some((j) => j.id === "fuyu" || j.id === "fulian") &&
            json.jobs.some((j) => Array.isArray(j.benefits) && j.benefits.length > 0)
          ) {
            jobsList = upgradeLegacyImages(json.jobs);
            localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobsList));
            renderAllSections();
          }
        }
      } catch (e) {
        // Fallback to local/bundled data.js
      }
    }
  }

  // Open Admin Login or Dashboard
  adminLoginTrigger.addEventListener("click", () => {
    if (state.isAdmin) {
      openAdminDashboard();
    } else {
      adminLoginError.classList.remove("show");
      adminLoginForm.reset();
      adminLoginModal.classList.add("open");
      document.body.style.overflow = "hidden";
      setTimeout(() => adminUsernameInput.focus(), 80);
    }
  });

  function closeAdminLoginModal() {
    adminLoginModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  adminLoginClose.addEventListener("click", closeAdminLoginModal);
  adminLoginModal.addEventListener("click", (e) => {
    if (e.target === adminLoginModal) closeAdminLoginModal();
  });

  adminTogglePwBtn.addEventListener("click", () => {
    const isPw = adminPasswordInput.type === "password";
    adminPasswordInput.type = isPw ? "text" : "password";
    adminTogglePwBtn.textContent = isPw ? "Ẩn" : "Hiện";
  });

  adminLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = adminUsernameInput.value.trim();
    const pass = adminPasswordInput.value; // Exact case check for Tapdoanzo@123

    const digest = await computeSha256(`${user}:${pass}`);
    if (digest === ADMIN_CRED_SHA256) {
      state.isAdmin = true;
      sessionStorage.setItem(SESSION_KEY_ADMIN, "1");
      closeAdminLoginModal();
      applyAdminUiState();
      openAdminDashboard();
    } else {
      adminLoginError.textContent = "Tài khoản hoặc mật khẩu không đúng (lưu ý viết hoa chữ cái đầu mật khẩu).";
      adminLoginError.classList.add("show");
    }
  });

  adminLogoutBtn.addEventListener("click", () => {
    state.isAdmin = false;
    sessionStorage.removeItem(SESSION_KEY_ADMIN);
    applyAdminUiState();
  });

  // Bulk Dashboard Editor
  function openAdminDashboard() {
    renderAdminBulkTable();
    adminDashModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAdminDashboard() {
    adminDashModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function refreshBulkRowNumbers() {
    const rows = Array.from(adminBulkTbody.querySelectorAll("tr"));
    rows.forEach((tr, i) => {
      const posInput = tr.querySelector(".js-bulk-pos");
      if (posInput) {
        posInput.max = String(rows.length);
        posInput.value = String(i + 1);
      }
    });
  }

  function renderAdminBulkTable() {
    jobsList.sort((a, b) => (a.keyRank || 99) - (b.keyRank || 99));
    normalizeJobRanks();

    adminBulkTbody.innerHTML = jobsList
      .map(
        (job, idx) => `
      <tr data-job-id="${esc(job.id)}" draggable="true">
        <td>
          <div class="bulk-pos-cell">
            <span class="bulk-drag-handle" title="Kéo thả dòng để đổi vị trí">⠿</span>
            <input type="number" class="bulk-pos-input js-bulk-pos" min="1" max="${jobsList.length}" value="${idx + 1}" title="Nhập số thứ tự vị trí">
            <span class="bulk-move-stack">
              <button type="button" class="bulk-move-btn js-bulk-up" title="Đẩy lên">▲</button>
              <button type="button" class="bulk-move-btn js-bulk-down" title="Đẩy xuống">▼</button>
            </span>
          </div>
        </td>
        <td style="text-align:center;">
          <input type="checkbox" class="js-bulk-visible" ${!job.isHidden ? "checked" : ""} title="Bật/tắt hiển thị trên web">
        </td>
        <td>
          <div style="font-weight:800;">${esc(job.name)}</div>
          <div style="font-size:11.5px; color:var(--gray-500);">${esc(job.industrialPark)}</div>
        </td>
        <td>
          <input type="text" class="admin-txt-input js-bulk-province" style="width:98px;" value="${esc(job.province)}">
        </td>
        <td>
          <input type="number" class="admin-num-input js-bulk-fac" step="10000" min="0" value="${Number(job.factoryBonus) || 0}">
        </td>
        <td>
          <input type="number" class="admin-num-input js-bulk-zm" step="10000" min="0" value="${Number(job.zomanBonus) || 0}">
        </td>
        <td>
          <input type="number" class="admin-num-input js-bulk-total" step="10000" min="0" value="${Number(job.totalBonus) || 0}" style="color:var(--red); border-color:#FCA5A5;">
        </td>
        <td>
          <input type="text" class="admin-txt-input js-bulk-date" value="${esc(job.effectiveDate)}">
        </td>
        <td style="text-align:center;">
          <input type="checkbox" class="js-bulk-key" ${job.isKeyProject ? "checked" : ""}>
        </td>
        <td style="text-align:right; white-space:nowrap;">
          <button type="button" class="btn btn-outline tbl-btn js-bulk-open-detail" data-id="${esc(job.id)}">Sửa mốc tháng</button>
        </td>
      </tr>
    `
      )
      .join("");

    // Auto-calculate total bonus when editing factory or Zô Man bonus in bulk table
    adminBulkTbody.querySelectorAll("tr").forEach((tr) => {
      const facIn = tr.querySelector(".js-bulk-fac");
      const zmIn = tr.querySelector(".js-bulk-zm");
      const totIn = tr.querySelector(".js-bulk-total");
      const recalc = () => {
        totIn.value = (Number(facIn.value) || 0) + (Number(zmIn.value) || 0);
      };
      facIn.addEventListener("input", recalc);
      zmIn.addEventListener("input", recalc);
    });
  }

  // Drag & Drop + Up/Down + Numeric Position Reorder inside Admin Bulk Table
  let draggedBulkRow = null;

  adminBulkTbody.addEventListener("dragstart", (e) => {
    const tr = e.target.closest("tr[data-job-id]");
    if (!tr) return;
    // Allow normal text selection inside input fields
    if (e.target && e.target.tagName === "INPUT") {
      e.preventDefault();
      return;
    }
    draggedBulkRow = tr;
    tr.classList.add("is-dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", tr.dataset.jobId || "");
    }
  });

  adminBulkTbody.addEventListener("dragover", (e) => {
    if (!draggedBulkRow) return;
    const tr = e.target.closest("tr[data-job-id]");
    if (!tr || tr === draggedBulkRow) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    adminBulkTbody.querySelectorAll("tr.is-drag-over").forEach((el) => {
      if (el !== tr) el.classList.remove("is-drag-over");
    });
    tr.classList.add("is-drag-over");
  });

  adminBulkTbody.addEventListener("dragleave", (e) => {
    const tr = e.target.closest("tr[data-job-id]");
    if (tr && !tr.contains(e.relatedTarget)) {
      tr.classList.remove("is-drag-over");
    }
  });

  adminBulkTbody.addEventListener("drop", (e) => {
    if (!draggedBulkRow) return;
    const targetTr = e.target.closest("tr[data-job-id]");
    e.preventDefault();
    if (targetTr && targetTr !== draggedBulkRow) {
      const rows = Array.from(adminBulkTbody.querySelectorAll("tr"));
      const fromIdx = rows.indexOf(draggedBulkRow);
      const toIdx = rows.indexOf(targetTr);
      if (fromIdx < toIdx) {
        targetTr.after(draggedBulkRow);
      } else {
        targetTr.before(draggedBulkRow);
      }
      refreshBulkRowNumbers();
    }
    adminBulkTbody.querySelectorAll("tr.is-dragging, tr.is-drag-over").forEach((el) => {
      el.classList.remove("is-dragging", "is-drag-over");
    });
    draggedBulkRow = null;
  });

  adminBulkTbody.addEventListener("dragend", () => {
    adminBulkTbody.querySelectorAll("tr.is-dragging, tr.is-drag-over").forEach((el) => {
      el.classList.remove("is-dragging", "is-drag-over");
    });
    draggedBulkRow = null;
  });

  adminBulkTbody.addEventListener("change", (e) => {
    const posInput = e.target.closest(".js-bulk-pos");
    if (!posInput) return;
    const tr = posInput.closest("tr");
    const rows = Array.from(adminBulkTbody.querySelectorAll("tr"));
    const targetPos = Math.max(1, Math.min(rows.length, Math.round(Number(posInput.value) || 1)));
    const targetIdx = targetPos - 1;
    const currentIdx = rows.indexOf(tr);
    if (currentIdx !== targetIdx && rows[targetIdx]) {
      if (currentIdx < targetIdx) {
        rows[targetIdx].after(tr);
      } else {
        rows[targetIdx].before(tr);
      }
    }
    refreshBulkRowNumbers();
  });

  // Google Sheets Config & Live Diagnostics Modal
  const adminSheetModal = document.getElementById("admin-sheet-modal");
  const adminSheetClose = document.getElementById("admin-sheet-close");
  const adminSheetCancel = document.getElementById("admin-sheet-cancel");
  const adminWebhookInput = document.getElementById("admin-webhook-input");
  const adminSheetPingBtn = document.getElementById("admin-sheet-ping-btn");
  const adminSheetTestRowBtn = document.getElementById("admin-sheet-test-row-btn");
  const adminSheetSyncJobsBtn = document.getElementById("admin-sheet-sync-jobs-btn");
  const adminSheetSaveBtn = document.getElementById("admin-sheet-save-btn");
  const adminSheetStatus = document.getElementById("admin-sheet-status");

  function showSheetStatus(isOk, htmlMsg) {
    if (!adminSheetStatus) return;
    adminSheetStatus.className = "form-status show " + (isOk ? "success" : "error");
    adminSheetStatus.innerHTML = htmlMsg;
  }

  function openSheetModal() {
    if (!adminSheetModal) return;
    adminWebhookInput.value = getWebhookUrl();
    adminSheetStatus.className = "form-status";
    adminSheetStatus.innerHTML = "";
    adminSheetModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeSheetModal() {
    if (!adminSheetModal) return;
    adminSheetModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (adminSheetBtn) adminSheetBtn.addEventListener("click", openSheetModal);
  if (adminSheetClose) adminSheetClose.addEventListener("click", closeSheetModal);
  if (adminSheetCancel) adminSheetCancel.addEventListener("click", closeSheetModal);
  if (adminSheetModal) {
    adminSheetModal.addEventListener("click", (e) => {
      if (e.target === adminSheetModal) closeSheetModal();
    });
  }

  if (adminSheetSaveBtn) {
    adminSheetSaveBtn.addEventListener("click", () => {
      const val = adminWebhookInput.value.trim();
      if (val) {
        const check = validateWebhookFormat(val);
        if (!check.ok) {
          showSheetStatus(false, esc(check.msg));
          return;
        }
        localStorage.setItem(STORAGE_KEY_WEBHOOK, val);
        SITE_CONFIG.googleSheetWebhookUrl = val;
        showSheetStatus(true, "✓ Đã lưu đường dẫn Google Sheets! Bấm <strong>Tải data.js</strong> trên thanh Admin nếu bạn muốn lưu cứng vào mã nguồn.");
      } else {
        localStorage.removeItem(STORAGE_KEY_WEBHOOK);
        showSheetStatus(true, "Đã xóa đường dẫn tùy chỉnh (dùng mặc định trong data.js).");
      }
    });
  }

  if (adminSheetPingBtn) {
    adminSheetPingBtn.addEventListener("click", async () => {
      const val = adminWebhookInput.value.trim();
      const check = validateWebhookFormat(val);
      if (!check.ok) {
        showSheetStatus(false, esc(check.msg));
        return;
      }
      showSheetStatus(true, "⏳ Đang kiểm tra kết nối tới Google Apps Script...");
      try {
        const pingUrl = val + (val.includes("?") ? "&" : "?") + "action=ping&t=" + Date.now();
        const res = await fetch(pingUrl, { method: "GET", mode: "cors", credentials: "omit" });
        const data = await res.json();
        if (res.ok && data && data.status === "ok") {
          localStorage.setItem(STORAGE_KEY_WEBHOOK, val);
          SITE_CONFIG.googleSheetWebhookUrl = val;
          showSheetStatus(true, "✓ <strong>Kết nối thành công 100%!</strong> Máy chủ Google Sheets phản hồi tốt. Hãy mở tab <code>DonUngTuyen</code> ở dưới đáy bảng tính để xem đơn.");
        } else {
          showSheetStatus(false, "Máy chủ phản hồi bất thường. Hãy kiểm tra quyền Triển khai (Deploy -> Anyone / Bất kỳ ai).");
        }
      } catch (err) {
        showSheetStatus(false, "Không kết nối được: " + esc(err && err.message || String(err)) + ". Hãy chắc chắn khi Deploy bạn đã chọn <strong>Ai có quyền truy cập: Bất kỳ ai (Anyone)</strong>.");
      }
    });
  }

  if (adminSheetTestRowBtn) {
    adminSheetTestRowBtn.addEventListener("click", async () => {
      const val = adminWebhookInput.value.trim();
      const check = validateWebhookFormat(val);
      if (!check.ok) {
        showSheetStatus(false, esc(check.msg));
        return;
      }
      localStorage.setItem(STORAGE_KEY_WEBHOOK, val);
      SITE_CONFIG.googleSheetWebhookUrl = val;
      showSheetStatus(true, "⏳ Đang gửi 1 dòng mẫu vào tab <code>DonUngTuyen</code>...");
      try {
        await postToGoogleSheet({
          action: "submitLead",
          fullName: "[TEST KẾT NỐI WEBSITE]",
          phone: "0325515068",
          factoryName: "NEWWING BẮC GIANG (Kiểm tra liên kết)",
          area: "KCN Vân Trung (Bắc Giang)",
          note: "Dòng kiểm tra tự động từ nút Test Admin",
          source: "Test Kết Nối Admin"
        });
        showSheetStatus(true, "✓ <strong>Đã ghi thành công 1 dòng mẫu!</strong> Bạn hãy mở file Google Sheet và bấm vào tab <strong><code>DonUngTuyen</code></strong> ở góc dưới bên trái màn hình để xem ngay.");
      } catch (err) {
        showSheetStatus(false, "Gửi dòng mẫu thất bại: " + esc(err && err.message || String(err)));
      }
    });
  }

  if (adminSheetSyncJobsBtn) {
    adminSheetSyncJobsBtn.addEventListener("click", async () => {
      const val = adminWebhookInput.value.trim();
      const check = validateWebhookFormat(val);
      if (!check.ok) {
        showSheetStatus(false, esc(check.msg));
        return;
      }
      localStorage.setItem(STORAGE_KEY_WEBHOOK, val);
      SITE_CONFIG.googleSheetWebhookUrl = val;
        showSheetStatus(true, "⏳ Đang đồng bộ danh sách " + jobsList.length + " nhà máy lên tab <code>CauHinhDuAn</code>...");
      try {
        await postToGoogleSheet({ action: "saveJobs", jobs: jobsList });
        showSheetStatus(true, "✓ <strong>Đã đồng bộ toàn bộ " + jobsList.length + " nhà máy lên tab <code>CauHinhDuAn</code>!</strong>");
      } catch (err) {
        showSheetStatus(false, "Đồng bộ thất bại: " + esc(err && err.message || String(err)));
      }
    });
  }

  adminOpenDashBtn.addEventListener("click", openAdminDashboard);
  adminDashClose.addEventListener("click", closeAdminDashboard);
  adminDashCancel.addEventListener("click", closeAdminDashboard);
  adminDashModal.addEventListener("click", (e) => {
    if (e.target === adminDashModal) closeAdminDashboard();
  });

  adminBulkTbody.addEventListener("click", (e) => {
    const upBtn = e.target.closest(".js-bulk-up");
    if (upBtn) {
      const tr = upBtn.closest("tr");
      if (tr && tr.previousElementSibling) {
        tr.previousElementSibling.before(tr);
        refreshBulkRowNumbers();
      }
      return;
    }

    const downBtn = e.target.closest(".js-bulk-down");
    if (downBtn) {
      const tr = downBtn.closest("tr");
      if (tr && tr.nextElementSibling) {
        tr.nextElementSibling.after(tr);
        refreshBulkRowNumbers();
      }
      return;
    }

    const detailBtn = e.target.closest(".js-bulk-open-detail");
    if (detailBtn) {
      closeAdminDashboard();
      openSingleJobEditor(detailBtn.dataset.id);
    }
  });

  adminBulkSaveBtn.addEventListener("click", async () => {
    const rows = Array.from(adminBulkTbody.querySelectorAll("tr"));
    const reordered = [];

    rows.forEach((tr, newIdx) => {
      const jobId = tr.dataset.jobId;
      const job = jobsList.find((j) => j.id === jobId);
      if (!job) return;
      const isVisible = tr.querySelector(".js-bulk-visible").checked;
      const province = tr.querySelector(".js-bulk-province").value.trim() || job.province;
      const fac = Math.max(0, Number(tr.querySelector(".js-bulk-fac").value) || 0);
      const zm = Math.max(0, Number(tr.querySelector(".js-bulk-zm").value) || 0);
      const tot = Math.max(0, Number(tr.querySelector(".js-bulk-total").value) || 0);
      const effDate = tr.querySelector(".js-bulk-date").value.trim();
      const isKey = tr.querySelector(".js-bulk-key").checked;

      job.keyRank = newIdx + 1;
      job.isHidden = !isVisible;
      job.province = province;
      job.factoryBonus = fac;
      job.factoryBonusText = formatVnd(fac);
      job.zomanBonus = zm;
      job.zomanBonusText = formatVnd(zm);
      job.totalBonus = tot;
      job.totalBonusText = formatVnd(tot);
      job.effectiveDate = effDate;
      job.isKeyProject = isKey;
      reordered.push(job);
    });

    if (reordered.length > 0) {
      jobsList = reordered;
    }

    await persistJobsData("Vị trí & bảng thưởng các công ty");
    closeAdminDashboard();
  });

  // Single Job & Monthly Breakdown Editor
  function addBreakdownRowToEditor(row = { label: "", factory: "", zoman: "", total: "" }) {
    const div = document.createElement("div");
    div.className = "edit-bd-row";
    div.innerHTML = `
      <input type="text" class="js-bd-label" placeholder="Mốc (VD: Tháng 1)" value="${esc(row.label)}">
      <input type="text" class="js-bd-fac" placeholder="NM thưởng (VD: 2.000.000)" value="${esc(row.factory)}">
      <input type="text" class="js-bd-zm" placeholder="Zô Man thưởng (VD: 1.000.000 sau 30 ngày)" value="${esc(row.zoman)}">
      <input type="text" class="js-bd-tot" placeholder="Tổng mốc (VD: 3.000.000)" value="${esc(row.total)}">
      <button type="button" class="edit-bd-del" title="Xóa dòng này">×</button>
    `;
    div.querySelector(".edit-bd-del").addEventListener("click", () => div.remove());
    editBreakdownRows.appendChild(div);
  }

  function openSingleJobEditor(jobId) {
    const isNew = !jobId;
    const job = isNew
      ? {
          id: "job-" + Date.now(),
          name: "",
          shortName: "",
          groupName: "",
          province: "Bắc Giang",
          industrialPark: "KCN Quang Châu",
          role: "Công nhân sản xuất",
          isKeyProject: false,
          isHidden: false,
          keyRank: jobsList.length + 1,
          badge: "Đang tuyển gấp",
          totalBonus: 12000000,
          factoryBonus: 9000000,
          factoryDuration: "3 tháng",
          zomanBonus: 3000000,
          zomanDuration: "3 tháng",
          effectiveDate: "Áp dụng mới",
          image: "assets/factories/factory.jpg",
          condition: "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
          tags: ["Tuyển gấp", "Công nhân sản xuất"],
          breakdown: [
            { label: "Tháng 1", factory: "3.000.000", zoman: "1.000.000 sau 30 ngày ký HĐ", total: "4.000.000" },
            { label: "Tháng 2", factory: "3.000.000", zoman: "1.000.000 tháng thứ 02", total: "4.000.000" },
            { label: "Tháng 3", factory: "3.000.000", zoman: "1.000.000 tháng thứ 03", total: "4.000.000" }
          ]
        }
      : jobsList.find((j) => j.id === jobId);

    if (!job) return;

    adminEditTitle.textContent = isNew ? "THÊM CÔNG TY / DỰ ÁN MỚI" : `SỬA THƯỞNG: ${job.name}`;
    editDeleteJobBtn.style.display = isNew ? "none" : "inline-flex";

    document.getElementById("edit-job-id").value = job.id;
    document.getElementById("edit-name").value = job.name || "";
    document.getElementById("edit-shortName").value = job.shortName || job.name || "";
    document.getElementById("edit-badge").value = job.badge || "";
    document.getElementById("edit-groupName").value = job.groupName || "";
    document.getElementById("edit-province").value = job.province || "Bắc Giang";
    document.getElementById("edit-industrialPark").value = job.industrialPark || "";

    document.getElementById("edit-factoryBonus").value = Number(job.factoryBonus) || 0;
    document.getElementById("edit-factoryDuration").value = job.factoryDuration || "3 tháng";
    document.getElementById("edit-zomanBonus").value = Number(job.zomanBonus) || 0;
    document.getElementById("edit-zomanDuration").value = job.zomanDuration || "3 tháng";
    document.getElementById("edit-totalBonus").value = Number(job.totalBonus) || 0;

    document.getElementById("edit-effectiveDate").value = job.effectiveDate || "";
    document.getElementById("edit-image").value = job.image || "assets/factories/factory.jpg";
    document.getElementById("edit-isKeyProject").checked = Boolean(job.isKeyProject);
    document.getElementById("edit-isHidden").checked = Boolean(job.isHidden);
    document.getElementById("edit-condition").value = job.condition || "";
    document.getElementById("edit-tags").value = (job.tags || []).join(", ");

    editBreakdownRows.innerHTML = "";
    (job.breakdown || []).forEach((r) => addBreakdownRowToEditor(r));

    adminEditModal.dataset.isNew = isNew ? "1" : "0";
    adminEditModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeSingleJobEditor() {
    adminEditModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  // Auto-sum button & live sum when editing Factory / Zô Man bonus
  const editFacInput = document.getElementById("edit-factoryBonus");
  const editZmInput = document.getElementById("edit-zomanBonus");
  const editTotInput = document.getElementById("edit-totalBonus");

  function syncEditSum() {
    editTotInput.value = (Number(editFacInput.value) || 0) + (Number(editZmInput.value) || 0);
  }
  editFacInput.addEventListener("input", syncEditSum);
  editZmInput.addEventListener("input", syncEditSum);
  editAutoSumBtn.addEventListener("click", syncEditSum);

  editAddRowBtn.addEventListener("click", () => {
    addBreakdownRowToEditor({ label: `Tháng ${editBreakdownRows.children.length + 1}`, factory: formatDots(2000000), zoman: "—", total: formatDots(2000000) });
  });

  adminAddJobBtn.addEventListener("click", () => openSingleJobEditor(null));
  adminDashAddBtn.addEventListener("click", () => {
    closeAdminDashboard();
    openSingleJobEditor(null);
  });

  adminEditClose.addEventListener("click", closeSingleJobEditor);
  adminEditCancel.addEventListener("click", closeSingleJobEditor);
  adminEditModal.addEventListener("click", (e) => {
    if (e.target === adminEditModal) closeSingleJobEditor();
  });

  adminEditSaveBtn.addEventListener("click", async () => {
    const id = document.getElementById("edit-job-id").value;
    const name = document.getElementById("edit-name").value.trim();
    if (!name) {
      alert("Vui lòng nhập tên nhà máy / dự án.");
      return;
    }

    const shortName = document.getElementById("edit-shortName").value.trim() || name;
    const fac = Math.max(0, Number(editFacInput.value) || 0);
    const zm = Math.max(0, Number(editZmInput.value) || 0);
    const tot = Math.max(0, Number(editTotInput.value) || 0);

    const breakdown = Array.from(editBreakdownRows.querySelectorAll(".edit-bd-row"))
      .map((rowEl) => ({
        label: rowEl.querySelector(".js-bd-label").value.trim(),
        factory: rowEl.querySelector(".js-bd-fac").value.trim() || "—",
        zoman: rowEl.querySelector(".js-bd-zm").value.trim() || "—",
        total: rowEl.querySelector(".js-bd-tot").value.trim() || "—"
      }))
      .filter((r) => r.label);

    const tags = document
      .getElementById("edit-tags")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const existingIdx = jobsList.findIndex((j) => j.id === id);
    const existingJob = existingIdx >= 0 ? jobsList[existingIdx] : null;
    const updatedObj = {
      id,
      name,
      shortName,
      groupName: document.getElementById("edit-groupName").value.trim() || name,
      province: document.getElementById("edit-province").value.trim() || "Bắc Giang",
      industrialPark: document.getElementById("edit-industrialPark").value.trim() || "KCN",
      role: "Công nhân sản xuất",
      isKeyProject: document.getElementById("edit-isKeyProject").checked,
      isHidden: document.getElementById("edit-isHidden").checked,
      keyRank: existingJob ? existingJob.keyRank : jobsList.length + 1,
      ...(existingJob && existingJob.flagshipRank ? { flagshipRank: existingJob.flagshipRank } : {}),
      badge: document.getElementById("edit-badge").value.trim() || "Đang tuyển",
      totalBonus: tot,
      totalBonusText: formatVnd(tot),
      factoryBonus: fac,
      factoryBonusText: formatVnd(fac),
      factoryDuration: document.getElementById("edit-factoryDuration").value.trim() || "3 tháng",
      zomanBonus: zm,
      zomanBonusText: formatVnd(zm),
      zomanDuration: document.getElementById("edit-zomanDuration").value.trim() || "3 tháng",
      effectiveDate: document.getElementById("edit-effectiveDate").value.trim() || "Đang áp dụng",
      image: document.getElementById("edit-image").value,
      condition: document.getElementById("edit-condition").value.trim() || "Còn đi làm đến ngày nhận thưởng.",
      tags: tags.length > 0 ? tags : ["Công nhân sản xuất"],
      ...(existingJob && Array.isArray(existingJob.benefits) ? { benefits: existingJob.benefits } : {}),
      breakdown
    };

    if (existingIdx >= 0) {
      jobsList[existingIdx] = updatedObj;
    } else {
      jobsList.push(updatedObj);
    }

    await persistJobsData(updatedObj.name);
    closeSingleJobEditor();
  });

  editDeleteJobBtn.addEventListener("click", async () => {
    const id = document.getElementById("edit-job-id").value;
    const job = jobsList.find((j) => j.id === id);
    if (!job) return;
    if (!confirm(`Bạn có chắc chắn muốn xóa dự án "${job.name}" khỏi danh sách không?`)) return;
    jobsList = jobsList.filter((j) => j.id !== id);
    await persistJobsData(`Đã xóa ${job.name}`);
    closeSingleJobEditor();
  });

  // Export updated data.js for static hosting deployments
  adminExportBtn.addEventListener("click", () => {
    const content = buildDataJsFileContent(jobsList);
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    adminSaveIndicator.textContent = "✓ Đã tải file data.js mới về máy";
  });

  // Reset to original defaults
  adminResetBtn.addEventListener("click", async () => {
    if (!confirm("Khôi phục toàn bộ mức thưởng của " + DEFAULT_JOBS.length + " nhà máy về dữ liệu gốc ban đầu?")) return;
    jobsList = JSON.parse(JSON.stringify(DEFAULT_JOBS));
    localStorage.removeItem(STORAGE_KEY_JOBS);
    await persistJobsData("Khôi phục dữ liệu gốc");
  });

  // Global Click Delegation
  document.addEventListener("click", (e) => {
    const adminEditBtn = e.target.closest(".js-admin-edit");
    if (adminEditBtn && state.isAdmin) {
      openSingleJobEditor(adminEditBtn.dataset.id);
      return;
    }

    const adminEditFromModal = e.target.closest(".js-admin-edit-from-modal");
    if (adminEditFromModal && state.isAdmin) {
      const id = adminEditFromModal.dataset.id;
      closeJobModal();
      openSingleJobEditor(id);
      return;
    }

    const openBtn = e.target.closest(".js-open-modal");
    if (openBtn) {
      openJobModal(openBtn.dataset.id);
      return;
    }

    const applyBtn = e.target.closest(".js-apply-job");
    if (applyBtn) {
      selectFactoryAndScroll(applyBtn.dataset.id);
    }
  });

  modalCloseBtn.addEventListener("click", closeJobModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeJobModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (adminSheetModal && adminSheetModal.classList.contains("open")) closeSheetModal();
      else if (adminEditModal.classList.contains("open")) closeSingleJobEditor();
      else if (adminDashModal.classList.contains("open")) closeAdminDashboard();
      else if (adminLoginModal.classList.contains("open")) closeAdminLoginModal();
      else if (modalBackdrop.classList.contains("open")) closeJobModal();
    }
  });

  modalApplyBtn.addEventListener("click", () => {
    const id = state.activeModalJobId;
    closeJobModal();
    if (id) selectFactoryAndScroll(id);
  });

  // Hero Search & Filter Pills
  heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.keyword = heroKeyword.value;
    state.province = heroProvince.value;
    state.minBonus = Number(heroMinBonus.value || 0);
    renderJobsGrid();
    const target = document.getElementById("viec-lam");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  filterPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    filterPills.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    pill.classList.add("active");
    state.filter = pill.dataset.filter;
    state.province = "all";
    state.minBonus = 0;
    heroProvince.value = "all";
    heroMinBonus.value = "0";
    renderJobsGrid();
  });

  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    renderJobsGrid();
  });

  if (copyShareBtn) {
    copyShareBtn.addEventListener("click", async () => {
      const url = window.location.href.split("#")[0];
      try {
        await navigator.clipboard.writeText(url);
        const old = copyShareBtn.textContent;
        copyShareBtn.textContent = "Đã sao chép link chia sẻ!";
        setTimeout(() => (copyShareBtn.textContent = old), 2500);
      } catch {
        window.open(SITE_CONFIG.zaloUrl, "_blank", "noopener");
      }
    });
  }

  // Worker Lead Application Submission -> Google Sheets
  function validatePhone(phone) {
    const cleaned = phone.replace(/[\s.-]/g, "");
    return /^(0|\+84)[3|5|7|8|9][0-9]{8}$/.test(cleaned);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const statusBox = form.querySelector(".js-form-status");
    const submitBtn = form.querySelector('button[type="submit"]');

    const fullName = form.querySelector('[name="fullName"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const factoryId = form.querySelector('[name="factoryId"]').value;
    const note = form.querySelector('[name="note"]').value.trim();

    statusBox.className = "form-status js-form-status";
    statusBox.innerHTML = "";

    if (!validatePhone(phone)) {
      statusBox.classList.add("show", "error");
      statusBox.textContent = "Số điện thoại chưa đúng định dạng (VD: 0325515068). Vui lòng kiểm tra lại để nhân sự Zô Man liên hệ được với bạn.";
      return;
    }

    const selectedJob = jobsList.find((j) => j.id === factoryId);
    const payload = {
      action: "submitLead",
      fullName,
      phone,
      factoryName: selectedJob ? `${selectedJob.name} (${selectedJob.totalBonusText})` : "Chưa chọn / Cần Zô Man tư vấn",
      area: selectedJob ? `${selectedJob.industrialPark} (${selectedJob.province})` : "",
      note,
      source: form.dataset.source || "Website Việc Làm Zô Man"
    };

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "ĐANG GỬI HỒ SƠ...";

    try {
      const webhookUrl = getWebhookUrl();
      if (webhookUrl) {
        await postToGoogleSheet(payload);
      } else {
        throw new Error("Chưa cấu hình googleSheetWebhookUrl trong data.js");
      }

      statusBox.classList.add("show", "success");
      statusBox.innerHTML = `
        <strong>Đăng ký thành công!</strong> Cảm ơn <strong>${esc(fullName)}</strong> đã gửi thông tin ứng tuyển <strong>${esc(payload.factoryName)}</strong>.<br>
        Nhân sự Zô Man sẽ gọi lại số <strong>${esc(phone)}</strong> trong thời gian sớm nhất. Bạn có thể nhắn Zalo ngay:
        <a href="${esc(SITE_CONFIG.zaloUrl)}" target="_blank" rel="noopener" style="color:var(--zalo); text-decoration:underline; font-weight:800;">Zalo 0325.515.068</a>
      `;
      form.reset();
    } catch (err) {
      // Backup locally so zero leads are lost
      try {
        const saved = JSON.parse(localStorage.getItem("zoman_pending_leads") || "[]");
        saved.push({ ...payload, createdAt: new Date().toISOString(), error: String(err && err.message || err) });
        localStorage.setItem("zoman_pending_leads", JSON.stringify(saved));
      } catch (e) {}

      statusBox.classList.add("show", "error");
      statusBox.innerHTML = `Chưa gửi được vào Google Sheet (${esc(err && err.message ? err.message : "Lỗi mạng")}). Vui lòng gọi hoặc nhắn Zalo trực tiếp <a href="${esc(SITE_CONFIG.zaloUrl)}" target="_blank" rel="noopener" style="text-decoration:underline; font-weight:800;">0325.515.068</a> để được xếp lịch ngay.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }

  applicationForms.forEach((form) => {
    form.addEventListener("submit", handleFormSubmit);
  });

  // Boot
  renderFaq();
  applyAdminUiState();
  syncRemoteJobsOnBoot();
})();
