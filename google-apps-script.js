/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — CHUẨN HÓA, SỬA LỆCH CỘT & GIAO DIỆN CRM VIỆC LÀM ZÔ MAN
 * ============================================================================
 * HƯỚNG DẪN ÁP DỤNG (30 GIÂY):
 * 1. Trong Google Sheet -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code cũ -> Dán toàn bộ đoạn code này vào -> Lưu (Ctrl + S).
 * 3. Chọn hàm  thietKeSheetChuyenNghiep  trên thanh công cụ -> bấm  ▷ Chạy (Run).
 *    (Tự động kéo lại các dòng bị lệch sang cột I, J về đúng cột A..H, khớp đúng
 *     thứ tự cột F = Nguồn, G = Người giới thiệu / Ghi chú, làm đẹp giao diện CRM
 *     và tạo tab BaoCaoThongKe).
 * 4. Bấm Triển khai (Deploy) -> Quản lý bản triển khai -> Sửa (✏️)
 *    -> Chọn "Phiên bản mới" -> bấm Triển khai (BẮT BUỘC bước này để các đơn mới
 *    gửi từ website không bị lệch cột nữa!).
 */

const SHEET_LEADS = "DonUngTuyen";
const SHEET_REPORT = "BaoCaoThongKe";
const SHEET_JOBS_CONFIG = "CauHinhDuAn";
const HEADER_ROW = 4;
const DATA_START_ROW = 5;

// Khớp 100% đúng thứ tự cột đang có trên Sheet của bạn (F = Nguồn, G = Người giới thiệu / Ghi chú)
const LEAD_HEADERS = [
  "Thời gian gửi",
  "Họ và tên",
  "Số điện thoại / Zalo",
  "Nhà máy / Dự án đăng ký",
  "Khu vực / KCN",
  "Nguồn đăng ký",
  "Người giới thiệu / Ghi chú",
  "Trạng thái xử lý"
];

const STATUS_OPTIONS = [
  "Mới tiếp nhận",
  "Đang tư vấn",
  "Đã hẹn phỏng vấn",
  "Đã nhận việc",
  "Chưa nghe máy / Gọi lại",
  "Không phù hợp / Hủy"
];

/**
 * CHẠY HÀM NÀY 1 LẦN TRONG APPS SCRIPT (▷ Chạy / Run)
 */
function thietKeSheetChuyenNghiep() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let leadSheet = ss.getSheetByName(SHEET_LEADS);
  if (!leadSheet) {
    const first = ss.getSheets()[0];
    if (first && first.getName() !== SHEET_JOBS_CONFIG && first.getName() !== SHEET_REPORT) {
      first.setName(SHEET_LEADS);
      leadSheet = first;
    } else {
      leadSheet = ss.insertSheet(SHEET_LEADS, 0);
    }
  }

  chuanHoaVaLamDepTabDon_(leadSheet);
  thietKeTabBaoCao_(ss);
  lamDepTabCauHinh_(ss);
}

function chuanHoaCotDonUngTuyen() {
  thietKeSheetChuyenNghiep();
}

/**
 * Tự động sửa các dòng bị lệch sang cột F..J (do bản Apps Script 10 cột cũ ghi vào sheet 8 cột)
 */
function suaCacDongBiLechCot_(sheet, startRow) {
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow < startRow || lastCol < 9) return;

  const numCols = Math.min(lastCol, 10);
  const values = sheet.getRange(startRow, 1, lastRow - startRow + 1, numCols).getValues();
  let changed = false;

  for (let i = 0; i < values.length; i++) {
    const r = values[i];
    const colD = String(r[3] || "").trim();
    const colE = String(r[4] || "").trim();
    const colF = String(r[5] || "").trim();
    const colG = String(r[6] || "").trim();
    const colH = String(r[7] || "").trim();
    const colI = numCols >= 9 ? String(r[8] || "").trim() : "";
    const colJ = numCols >= 10 ? String(r[9] || "").trim() : "";

    // Nhận diện dòng bị lệch 2 cột (D, E trống nhưng I hoặc J có dữ liệu)
    if (colD === "" && colE === "" && (colI !== "" || colJ !== "")) {
      const factoryVal = colF;
      let areaVal = colG;
      let noteVal = colH;
      if (noteVal === "" && areaVal !== "" && factoryVal.indexOf("Chưa chọn") === 0) {
        noteVal = areaVal;
        areaVal = "";
      }
      r[3] = factoryVal;                 // D: Nhà máy / Dự án đăng ký
      r[4] = areaVal;                    // E: Khu vực / KCN
      r[5] = colI;                       // F: Nguồn đăng ký
      r[6] = noteVal;                    // G: Người giới thiệu / Ghi chú
      r[7] = colJ || "Mới tiếp nhận";    // H: Trạng thái xử lý
      if (numCols >= 9) r[8] = "";       // Xóa I
      if (numCols >= 10) r[9] = "";      // Xóa J
      changed = true;
    }
  }

  if (changed) {
    sheet.getRange(startRow, 1, values.length, numCols).setValues(values);
  }
}

/**
 * Chuẩn hóa cột, kéo lại các dòng bị lệch và thiết kế giao diện CRM cho tab DonUngTuyen
 */
function chuanHoaVaLamDepTabDon_(sheet) {
  if (sheet.getFilter()) {
    sheet.getFilter().remove();
  }
  sheet.setFrozenRows(0);
  sheet.setTabColor("#E92D2D");

  const lastRowBefore = sheet.getLastRow();
  const lastColBefore = sheet.getLastColumn();

  const cellA1 = lastRowBefore >= 1 ? String(sheet.getRange(1, 1).getValue() || "").trim() : "";
  const cellA4 = lastRowBefore >= 4 ? String(sheet.getRange(4, 1).getValue() || "").trim() : "";

  if (lastRowBefore >= 1 && cellA4 !== "Thời gian gửi") {
    // Bố cục cũ (tiêu đề đang ở dòng 1): xóa cột Năm sinh / Quê quán nếu còn
    if (lastColBefore >= 1) {
      const oldHeaders = sheet.getRange(1, 1, 1, lastColBefore).getValues()[0];
      for (let c = oldHeaders.length - 1; c >= 0; c--) {
        const h = String(oldHeaders[c] || "").trim();
        if (h === "Năm sinh" || h === "Quê quán") {
          sheet.deleteColumn(c + 1);
        }
      }
    }
    // Kéo các dòng bị lệch sang cột I, J về đúng cột D..H trước khi chèn Banner
    suaCacDongBiLechCot_(sheet, 2);

    // Chèn 3 dòng phía trên cho Banner thương hiệu & KPI
    if (cellA1 === "Thời gian gửi" || lastRowBefore > 0) {
      sheet.insertRowsBefore(1, 3);
    }
  } else if (cellA4 === "Thời gian gửi") {
    sheet.getRange(1, 1, 3, Math.min(Math.max(lastColBefore, 8), 12)).breakApart();
    suaCacDongBiLechCot_(sheet, DATA_START_ROW);
  }

  // Cắt bỏ các cột trống thừa bên phải cột H để giao diện gọn như phần mềm
  if (sheet.getMaxColumns() < 8) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), 8 - sheet.getMaxColumns());
  } else if (sheet.getMaxColumns() > 8) {
    const extraCols = sheet.getMaxColumns() - 8;
    const checkRows = Math.max(sheet.getLastRow(), 1);
    const extraVals = sheet.getRange(1, 9, checkRows, extraCols).getValues();
    const hasExtraData = extraVals.some(function (r) {
      return r.some(function (cell) { return String(cell || "").trim() !== ""; });
    });
    if (!hasExtraData) {
      sheet.deleteColumns(9, extraCols);
    }
  }

  // Đảm bảo có sẵn tối thiểu 55 dòng
  if (sheet.getMaxRows() < 55) {
    sheet.insertRowsAfter(sheet.getMaxRows(), 55 - sheet.getMaxRows());
  }
  const totalRows = sheet.getMaxRows();

  sheet.getRange("A1:H3").breakApart().clearContent().clearFormat();

  // --- DÒNG 1: BANNER THƯƠNG HIỆU VIỆC LÀM ZÔ MAN ---
  sheet.getRange("A1:H1")
    .merge()
    .setValue("   VIỆC LÀM ZÔ MAN — HỆ THỐNG QUẢN LÝ HỒ SƠ CÔNG NHÂN ỨNG TUYỂN")
    .setBackground("#7F0B13")
    .setFontColor("#FFFFFF")
    .setFontFamily("Roboto")
    .setFontSize(14)
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("left");
  sheet.setRowHeight(1, 46);

  // --- DÒNG 2: THANH KPI TỰ ĐỘNG ---
  sheet.getRange("A2:H2")
    .setBackground("#FFF7F5")
    .setFontFamily("Roboto")
    .setVerticalAlignment("middle")
    .setBorder(true, false, true, false, false, false, "#F3D1CE", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(2, 36);

  sheet.getRange("A2").setValue("TỔNG HỒ SƠ:").setFontWeight("bold").setFontSize(10).setFontColor("#5C070D").setHorizontalAlignment("right");
  sheet.getRange("B2").setFormula('=COUNTA(B5:B)').setFontWeight("bold").setFontSize(13).setFontColor("#E92D2D").setHorizontalAlignment("left");

  sheet.getRange("C2").setValue("MỚI TIẾP NHẬN:").setFontWeight("bold").setFontSize(10).setFontColor("#92400E").setHorizontalAlignment("right");
  sheet.getRange("D2").setFormula('=COUNTIF(H5:H, "Mới tiếp nhận")').setFontWeight("bold").setFontSize(13).setFontColor("#D97706").setHorizontalAlignment("left");

  sheet.getRange("E2").setValue("ĐÃ HẸN PHỎNG VẤN:").setFontWeight("bold").setFontSize(10).setFontColor("#5B21B6").setHorizontalAlignment("right");
  sheet.getRange("F2").setFormula('=COUNTIF(H5:H, "Đã hẹn phỏng vấn")').setFontWeight("bold").setFontSize(13).setFontColor("#6D28D9").setHorizontalAlignment("left");

  sheet.getRange("G2").setValue("ĐÃ NHẬN VIỆC:").setFontWeight("bold").setFontSize(10).setFontColor("#065F46").setHorizontalAlignment("right");
  sheet.getRange("H2").setFormula('=COUNTIF(H5:H, "Đã nhận việc")').setFontWeight("bold").setFontSize(13).setFontColor("#059669").setHorizontalAlignment("left");

  // --- DÒNG 3: THANH GHI CHÚ VẬN HÀNH ---
  sheet.getRange("A3:H3")
    .merge()
    .setValue("   ⚡ Dữ liệu đồng bộ trực tuyến từ Website Việc Làm Zô Man  •  Đổi cột 'Trạng thái xử lý' (cột H) để phân màu tự động  •  Xem thống kê tại tab 'BaoCaoThongKe'")
    .setBackground("#222226")
    .setFontColor("#FFD84A")
    .setFontFamily("Roboto")
    .setFontSize(9.5)
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("left");
  sheet.setRowHeight(3, 26);

  // --- DÒNG 4: TIÊU ĐỀ BẢNG (CỐ ĐỊNH) ---
  sheet.getRange(HEADER_ROW, 1, 1, LEAD_HEADERS.length)
    .setValues([LEAD_HEADERS])
    .setBackground("#E92D2D")
    .setFontColor("#FFFFFF")
    .setFontFamily("Roboto")
    .setFontSize(10.5)
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("center");
  sheet.setRowHeight(HEADER_ROW, 38);
  sheet.setFrozenRows(HEADER_ROW);

  // --- ĐỘ RỘNG CỘT CHUẨN (KHÔNG CẮT CHỮ) ---
  const colWidths = [158, 200, 148, 275, 195, 165, 240, 175];
  for (let i = 0; i < colWidths.length; i++) {
    sheet.setColumnWidth(i + 1, colWidths[i]);
  }

  // --- ĐỊNH DẠNG VÙNG DỮ LIỆU (DÒNG 5 TRỞ ĐI) ---
  const dataRowCount = totalRows - HEADER_ROW;
  const dataRange = sheet.getRange(DATA_START_ROW, 1, dataRowCount, 8);
  dataRange
    .setFontFamily("Roboto")
    .setFontSize(10)
    .setFontColor("#1F2937")
    .setVerticalAlignment("middle")
    .setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP)
    .setBorder(true, true, true, true, true, true, "#E5E7EB", SpreadsheetApp.BorderStyle.SOLID);

  sheet.setRowHeights(DATA_START_ROW, Math.min(dataRowCount, 120), 34);

  // Căn lề từng cột (F = Nguồn căn giữa, G = Ghi chú căn trái)
  sheet.getRange(DATA_START_ROW, 1, dataRowCount, 1).setHorizontalAlignment("center").setFontColor("#4B5563");
  sheet.getRange(DATA_START_ROW, 2, dataRowCount, 1).setHorizontalAlignment("left").setFontWeight("bold").setFontColor("#111827");
  sheet.getRange(DATA_START_ROW, 3, dataRowCount, 1).setHorizontalAlignment("center").setFontWeight("bold").setFontColor("#B0141E");
  sheet.getRange(DATA_START_ROW, 4, dataRowCount, 1).setHorizontalAlignment("left").setFontWeight("bold").setFontColor("#1F2937");
  sheet.getRange(DATA_START_ROW, 5, dataRowCount, 1).setHorizontalAlignment("left");
  sheet.getRange(DATA_START_ROW, 6, dataRowCount, 1).setHorizontalAlignment("center").setFontColor("#4B5563");
  sheet.getRange(DATA_START_ROW, 7, dataRowCount, 1).setHorizontalAlignment("left");
  sheet.getRange(DATA_START_ROW, 8, dataRowCount, 1).setHorizontalAlignment("center").setFontWeight("bold");

  // Sọc màu xen kẽ tự động
  sheet.getBandings().forEach(function (b) { b.remove(); });
  const banding = sheet.getRange(HEADER_ROW, 1, totalRows - HEADER_ROW + 1, 8)
    .applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false);
  banding
    .setHeaderRowColor("#E92D2D")
    .setFirstRowColor("#FFFFFF")
    .setSecondRowColor("#F8FAFC");

  // Dropdown Trạng thái xử lý (Cột H)
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(true)
    .build();
  const statusRange = sheet.getRange(DATA_START_ROW, 8, dataRowCount, 1);
  statusRange.setDataValidation(statusRule);

  // Tự động tô màu theo Trạng thái xử lý
  sheet.clearConditionalFormatRules();
  const cfRules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Mới tiếp nhận")
      .setBackground("#FEF3C7")
      .setFontColor("#92400E")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Đang tư vấn")
      .setBackground("#DBEAFE")
      .setFontColor("#1E40AF")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Đã hẹn phỏng vấn")
      .setBackground("#EDE9FE")
      .setFontColor("#5B21B6")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Đã nhận việc")
      .setBackground("#D1FAE5")
      .setFontColor("#065F46")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Chưa nghe máy / Gọi lại")
      .setBackground("#FFEDD5")
      .setFontColor("#9A3412")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Không phù hợp / Hủy")
      .setBackground("#F3F4F6")
      .setFontColor("#6B7280")
      .setRanges([statusRange])
      .build()
  ];
  sheet.setConditionalFormatRules(cfRules);

  // Bộ lọc nhanh (Auto Filter) trên dòng 4
  sheet.getRange(HEADER_ROW, 1, totalRows - HEADER_ROW + 1, 8).createFilter();
}

/**
 * Tạo tab Báo cáo Thống kê tự động
 */
function thietKeTabBaoCao_(ss) {
  let rep = ss.getSheetByName(SHEET_REPORT);
  if (!rep) {
    rep = ss.insertSheet(SHEET_REPORT, 1);
  }
  rep.clear();
  rep.getRange(1, 1, rep.getMaxRows(), rep.getMaxColumns()).breakApart();
  rep.setTabColor("#FFB200");
  rep.setHiddenGridlines(true);

  if (rep.getMaxColumns() > 8) {
    rep.deleteColumns(9, rep.getMaxColumns() - 8);
  } else if (rep.getMaxColumns() < 8) {
    rep.insertColumnsAfter(rep.getMaxColumns(), 8 - rep.getMaxColumns());
  }

  rep.getRange("A1:G1")
    .merge()
    .setValue("   📊 BÁO CÁO TỔNG QUAN TUYỂN DỤNG — VIỆC LÀM ZÔ MAN")
    .setBackground("#222226")
    .setFontColor("#FFD84A")
    .setFontFamily("Roboto")
    .setFontSize(14)
    .setFontWeight("bold")
    .setVerticalAlignment("middle");
  rep.setRowHeight(1, 46);
  rep.setRowHeight(2, 14);

  rep.getRange("A3:C3")
    .merge()
    .setValue("PHÂN BỔ THEO TRẠNG THÁI XỬ LÝ")
    .setBackground("#E92D2D")
    .setFontColor("#FFFFFF")
    .setFontFamily("Roboto")
    .setFontWeight("bold")
    .setFontSize(10.5)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  rep.setRowHeight(3, 34);

  rep.getRange("A4:C4")
    .setValues([["Trạng thái", "Số hồ sơ", "Tỷ lệ"]])
    .setBackground("#F3F4F6")
    .setFontFamily("Roboto")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  rep.setRowHeight(4, 30);

  for (let i = 0; i < STATUS_OPTIONS.length; i++) {
    const r = 5 + i;
    rep.setRowHeight(r, 30);
    rep.getRange(r, 1).setValue(STATUS_OPTIONS[i]).setFontWeight("bold");
    rep.getRange(r, 2).setFormula('=COUNTIF(' + SHEET_LEADS + '!H5:H, A' + r + ')').setHorizontalAlignment("center").setFontWeight("bold");
    rep.getRange(r, 3).setFormula('=IFERROR(B' + r + '/MAX(COUNTA(' + SHEET_LEADS + '!B5:B), 1), 0)').setNumberFormat("0.0%").setHorizontalAlignment("center");
  }

  const totalStatRow = 5 + STATUS_OPTIONS.length;
  rep.setRowHeight(totalStatRow, 32);
  rep.getRange(totalStatRow, 1).setValue("TỔNG CỘNG").setFontWeight("bold").setBackground("#FFF1F1").setFontColor("#B0141E");
  rep.getRange(totalStatRow, 2).setFormula('=COUNTA(' + SHEET_LEADS + '!B5:B)').setHorizontalAlignment("center").setFontWeight("bold").setBackground("#FFF1F1").setFontColor("#B0141E");
  rep.getRange(totalStatRow, 3).setValue(1).setNumberFormat("0%").setHorizontalAlignment("center").setFontWeight("bold").setBackground("#FFF1F1").setFontColor("#B0141E");

  rep.getRange(3, 1, STATUS_OPTIONS.length + 3, 3)
    .setFontFamily("Roboto")
    .setVerticalAlignment("middle")
    .setBorder(true, true, true, true, true, true, "#D1D5DB", SpreadsheetApp.BorderStyle.SOLID);

  rep.getRange("E3:G3")
    .merge()
    .setValue("THỐNG KÊ HỒ SƠ THEO NHÀ MÁY / DỰ ÁN")
    .setBackground("#8A0D16")
    .setFontColor("#FFFFFF")
    .setFontFamily("Roboto")
    .setFontWeight("bold")
    .setFontSize(10.5)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");

  rep.getRange("E4").setFormula(
    '=IFERROR(QUERY(' + SHEET_LEADS + '!D5:H, "select D, count(D) where D is not null group by D order by count(D) desc label D \'Nhà máy / Dự án\', count(D) \'Số lượng đăng ký\'", 0), {"Nhà máy / Dự án", "Số lượng đăng ký"; "Chưa có hồ sơ", 0})'
  );
  rep.getRange("E4:F4").setBackground("#F3F4F6").setFontWeight("bold");
  rep.getRange("E3:G18").setFontFamily("Roboto").setVerticalAlignment("middle");

  const widths = [210, 110, 100, 36, 290, 140, 40, 30];
  for (let c = 0; c < widths.length; c++) {
    rep.setColumnWidth(c + 1, widths[c]);
  }
}

function lamDepTabCauHinh_(ss) {
  const cfg = ss.getSheetByName(SHEET_JOBS_CONFIG);
  if (!cfg) return;
  cfg.setTabColor("#6B7280");
  cfg.getRange("A1:B1")
    .setBackground("#374151")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setFontFamily("Roboto");
  cfg.setColumnWidth(1, 165);
  cfg.setColumnWidth(2, 520);
}

function timDongTrongTiepTheo_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < DATA_START_ROW) return DATA_START_ROW;
  const colABC = sheet.getRange(DATA_START_ROW, 1, lastRow - DATA_START_ROW + 1, 3).getValues();
  for (let i = colABC.length - 1; i >= 0; i--) {
    if (String(colABC[i][0] || "").trim() !== "" || String(colABC[i][1] || "").trim() !== "" || String(colABC[i][2] || "").trim() !== "") {
      return DATA_START_ROW + i + 1;
    }
  }
  return DATA_START_ROW;
}

/**
 * API NHẬN ĐƠN TỪ WEBSITE (ĐÚNG THỨ TỰ CỘT F = NGUỒN, G = GHI CHÚ)
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    if (data.action === "saveJobs" && Array.isArray(data.jobs)) {
      let cfgSheet = ss.getSheetByName(SHEET_JOBS_CONFIG);
      if (!cfgSheet) {
        cfgSheet = ss.insertSheet(SHEET_JOBS_CONFIG);
      }
      cfgSheet.clear();
      cfgSheet.getRange(1, 1, 1, 2).setValues([["UpdatedAt", "JobsJson"]]);
      const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
      cfgSheet.getRange(2, 1, 1, 2).setValues([[now, JSON.stringify(data.jobs)]]);
      lamDepTabCauHinh_(ss);

      return ContentService
        .createTextOutput(JSON.stringify({ status: "success", message: "Đã đồng bộ bảng thưởng Admin" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "ping") {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "ok", message: "Connected" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    let sheet = ss.getSheetByName(SHEET_LEADS);
    if (!sheet) {
      const firstSheet = ss.getSheets()[0];
      if (firstSheet && firstSheet.getLastRow() === 0 && firstSheet.getName() !== SHEET_JOBS_CONFIG) {
        firstSheet.setName(SHEET_LEADS);
        sheet = firstSheet;
      } else {
        sheet = ss.insertSheet(SHEET_LEADS, 0);
      }
    }

    const checkHeader = sheet.getLastRow() >= HEADER_ROW ? String(sheet.getRange(HEADER_ROW, 1).getValue() || "").trim() : "";
    if (checkHeader !== "Thời gian gửi") {
      chuanHoaVaLamDepTabDon_(sheet);
      thietKeTabBaoCao_(ss);
    }

    const targetRow = timDongTrongTiepTheo_(sheet);
    if (targetRow > sheet.getMaxRows()) {
      sheet.insertRowAfter(sheet.getMaxRows());
    }

    const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
    // Khớp 100% thứ tự cột: A..E, F = Nguồn, G = Người giới thiệu / Ghi chú, H = Trạng thái
    const row = [
      now,
      (data.fullName || "").trim(),
      "'" + (data.phone || "").trim(),
      (data.factoryName || "Chưa chọn / Cần tư vấn").trim(),
      (data.area || "").trim(),
      (data.source || "Website Việc Làm Zô Man").trim(),
      (data.note || "").trim(),
      "Mới tiếp nhận"
    ];

    const rowRange = sheet.getRange(targetRow, 1, 1, 8);
    rowRange
      .setValues([row])
      .setFontFamily("Roboto")
      .setFontSize(10)
      .setVerticalAlignment("middle")
      .setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP)
      .setBorder(true, true, true, true, true, true, "#E5E7EB", SpreadsheetApp.BorderStyle.SOLID);

    sheet.setRowHeight(targetRow, 34);
    sheet.getRange(targetRow, 1).setHorizontalAlignment("center").setFontColor("#4B5563");
    sheet.getRange(targetRow, 2).setHorizontalAlignment("left").setFontWeight("bold").setFontColor("#111827");
    sheet.getRange(targetRow, 3).setHorizontalAlignment("center").setFontWeight("bold").setFontColor("#B0141E");
    sheet.getRange(targetRow, 4).setHorizontalAlignment("left").setFontWeight("bold").setFontColor("#1F2937");
    sheet.getRange(targetRow, 6).setHorizontalAlignment("center").setFontColor("#4B5563");
    sheet.getRange(targetRow, 7).setHorizontalAlignment("left");
    sheet.getRange(targetRow, 8)
      .setHorizontalAlignment("center")
      .setFontWeight("bold")
      .setDataValidation(
        SpreadsheetApp.newDataValidation()
          .requireValueInList(STATUS_OPTIONS, true)
          .setAllowInvalid(true)
          .build()
      );

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", message: "Đã lưu đơn ứng tuyển thành công" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : "";
    if (action === "getJobs") {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const cfgSheet = ss.getSheetByName(SHEET_JOBS_CONFIG);
      if (cfgSheet && cfgSheet.getLastRow() >= 2) {
        const rawJson = cfgSheet.getRange(2, 2).getValue();
        const jobs = JSON.parse(rawJson || "[]");
        return ContentService
          .createTextOutput(JSON.stringify({ status: "ok", jobs: jobs }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      return ContentService
        .createTextOutput(JSON.stringify({ status: "ok", jobs: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", service: "Viec Lam Zo Man - Google Sheets CRM & Admin Sync API" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
