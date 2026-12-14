/**
 * CẤU HÌNH & DỮ LIỆU CHÍNH THỨC — VIỆC LÀM ZÔ MAN
 * Đã đồng bộ danh sách 10 dự án & Hotline/Zalo 0325.515.068
 */

const SITE_CONFIG = {
  "brandName": "Việc Làm Zô Man",
  "companyName": "Công ty Cổ phần Zô Man",
  "slogan": "Việc Làm Zô Man - Zô Là Có Việc",
  "subSlogan": "Hướng tới hạnh phúc chung",
  "hotlineDisplay": "0325.515.068",
  "hotlineTel": "0325515068",
  "zaloUrl": "https://zalo.me/0325515068",
  "address": "Tòa nhà Tập đoàn Zô, Số 325, đường 295B, Tổ dân phố Đạo Ngạn 1, Phường Nếnh, Bắc Ninh",
  "mapsQueryUrl": "https://www.google.com/maps/search/?api=1&query=325+duong+295B+Dao+Ngan+1+Nenh+Bac+Ninh",
  "taxId": "2400950257",
  "legalRep": "ĐỖ ĐÌNH THÁI",
  "workingHours": "08:00 - 19:00 (Thứ 2 - Chủ nhật)",
  "googleSheetWebhookUrl": "https://script.google.com/macros/s/AKfycbxzWidPWq2aJTh_QpcVxEH6xH53YwF5Q2YenzORWFpFeVDBaLt8kMdiLKYRXvj0twA/exec",
  "facebookUrl": "",
  "tiktokUrl": ""
};

const JOBS_DATA = [
  {
    "id": "newwing",
    "name": "NEWWING BẮC GIANG",
    "shortName": "NEWWING",
    "groupName": "Tập đoàn Foxconn (New Wing Interconnect Technology)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung / Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "isHidden": false,
    "keyRank": 1,
    "badge": "Trọng điểm #1",
    "totalBonus": 9000000,
    "totalBonusText": "9.000.000đ",
    "factoryBonus": 6000000,
    "factoryBonusText": "6.000.000đ",
    "factoryDuration": "3 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_newwing.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Dự án trọng điểm",
      "Việc ổn định",
      "Ký túc xá / Xe đưa đón"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "3.000.000"
      }
    ],
    "flagshipRank": 1
  },
  {
    "id": "luxshare-qc",
    "name": "LUXSHARE QUANG CHÂU 1, 2, 3",
    "shortName": "LUXSHARE QC 1,2,3",
    "groupName": "Luxshare-ICT Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "keyRank": 2,
    "badge": "Trọng điểm #2",
    "totalBonus": 13000000,
    "totalBonusText": "13.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "5 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 30/11",
    "image": "assets/factories/pano_luxshare_qc.jpg",
    "condition": "Thưởng cộng dồn mốc 26-52-78 trong 100 ngày từ lúc đào tạo (còn làm việc mới nhận thưởng).",
    "tags": [
      "Dự án trọng điểm",
      "Tuyển số lượng lớn",
      "KCN Quang Châu"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 4",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      },
      {
        "label": "Tháng 5",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      }
    ],
    "flagshipRank": 2
  },
  {
    "id": "luxshare-vt",
    "name": "LUXSHARE VÂN TRUNG",
    "shortName": "LUXSHARE VT",
    "groupName": "Luxshare-ICT (KCN Vân Trung)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "keyRank": 3,
    "badge": "Trọng điểm • Thưởng 7 ngày",
    "totalBonus": 12000000,
    "totalBonusText": "12.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "5 tháng",
    "zomanBonus": 2000000,
    "zomanBonusText": "2.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_luxshare_vt.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Dự án trọng điểm",
      "Đủ 7 ngày công thưởng ngay 500k",
      "KCN Vân Trung"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "500.000 khi đủ 7 ngày công + 500.000 sau 30 ngày ký HĐ",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "2.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 4",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      },
      {
        "label": "Tháng 5",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      }
    ],
    "flagshipRank": 4
  },
  {
    "id": "lens",
    "name": "LENS BẮC GIANG",
    "shortName": "LENS",
    "groupName": "Công ty TNHH Công nghệ Lens Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "isHidden": false,
    "keyRank": 4,
    "badge": "Trọng điểm #3",
    "totalBonus": 13000000,
    "totalBonusText": "13.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "3 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 30/11",
    "image": "assets/factories/pano_lens.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Dự án trọng điểm",
      "Tháng 1 thưởng 5TR",
      "Nhận thưởng nhanh 3 tháng"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "4.000.000",
        "zoman": "1.000.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "5.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "3.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "4.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "3.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "4.000.000"
      }
    ],
    "flagshipRank": 3
  },
  {
    "id": "shunyun",
    "name": "SHUNYUN BẮC GIANG",
    "shortName": "SHUNYUN",
    "groupName": "Nhà máy Shunyun Bắc Giang",
    "province": "Bắc Giang",
    "industrialPark": "Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "keyRank": 5,
    "badge": "Thưởng nhanh 3 tháng • 16TR",
    "totalBonus": 16000000,
    "totalBonusText": "16.000.000đ",
    "factoryBonus": 13000000,
    "factoryBonusText": "13.000.000đ",
    "factoryDuration": "3 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_shunyun.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Tháng 1 thưởng 6TR",
      "Nhận đủ sau 3 tháng",
      "Tuyển gấp"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "5.000.000",
        "zoman": "1.000.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "6.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "4.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "5.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "4.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "5.000.000"
      }
    ]
  },
  {
    "id": "fii",
    "name": "FII BẮC GIANG",
    "shortName": "FII",
    "groupName": "Foxconn Industrial Internet (FII)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu / Đình Trám",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "keyRank": 6,
    "badge": "Hệ thống Foxconn",
    "totalBonus": 13000000,
    "totalBonusText": "13.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_fii.jpg",
    "condition": "Lao động không nghỉ quá 2 ngày / tháng.",
    "tags": [
      "Foxconn FII",
      "Tháng 2 thưởng 5TR",
      "Phúc lợi đầy đủ"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "4.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "5.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "1.000.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 4",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      }
    ]
  },
  {
    "id": "goertek",
    "name": "GOERTEK BẮC NINH",
    "shortName": "GOERTEK",
    "groupName": "Công ty TNHH Goertek Vina",
    "province": "Bắc Ninh",
    "industrialPark": "KCN Quế Võ, Bắc Ninh",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 7,
    "badge": "Thưởng ngày công + Hiệu suất",
    "totalBonus": 17120000,
    "totalBonusText": "17.120.000đ",
    "factoryBonus": 12000000,
    "factoryBonusText": "12.000.000đ",
    "factoryDuration": "5 tháng",
    "zomanBonus": 5120000,
    "zomanBonusText": "5.120.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_goertek.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Bắc Ninh",
      "Zô Man thưởng 40K/ngày công",
      "Thưởng hiệu suất 1TR"
    ],
    "breakdown": [
      {
        "label": "Tháng 1 - Tháng 5 (Nhà máy)",
        "factory": "2.000.000 / tháng",
        "zoman": "Thưởng 40.000đ / 1 ngày công làm việc thực tế",
        "total": "Tổng 10.000.000 NM"
      },
      {
        "label": "Thưởng hiệu suất (Zô Man)",
        "factory": "—",
        "zoman": "Thưởng hiệu suất làm việc 1.000.000 VNĐ",
        "total": "Tổng 4.120.000 Zô Man"
      }
    ]
  },
  {
    "id": "fushan-vh",
    "name": "FUSHAN VIỆT HÀN",
    "shortName": "FUSHAN VIỆT HÀN",
    "groupName": "Fushan Technology (KCN Việt Hàn)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Việt Hàn, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "keyRank": 8,
    "badge": "KCN Việt Hàn",
    "totalBonus": 11500000,
    "totalBonusText": "11.500.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 1500000,
    "zomanBonusText": "1.500.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_fushan_vh.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "KCN Việt Hàn",
      "Tháng 1 thưởng 3.5TR",
      "Tuyển liên tục"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "3.000.000",
        "zoman": "500.000 sau 30 ngày kể từ ngày ký hợp đồng",
        "total": "3.500.000"
      },
      {
        "label": "Tháng 2",
        "factory": "2.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 4",
        "factory": "3.000.000",
        "zoman": "—",
        "total": "3.000.000"
      }
    ]
  },
  {
    "id": "celink",
    "name": "CE-LINK BẮC GIANG",
    "shortName": "CE-LINK",
    "groupName": "Công ty CE-LINK Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "keyRank": 9,
    "badge": "Thưởng sớm từ 15 công",
    "totalBonus": 12500000,
    "totalBonusText": "12.500.000đ",
    "factoryBonus": 11000000,
    "factoryBonusText": "11.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 1500000,
    "zomanBonusText": "1.500.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_celink.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Đạt 15 công thưởng 1TR",
      "Việc nhẹ",
      "Bắc Giang"
    ],
    "breakdown": [
      {
        "label": "Đủ 15 công",
        "factory": "1.000.000",
        "zoman": "—",
        "total": "1.000.000"
      },
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "500.000 sau 30 ngày từ ngày ký hợp đồng",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 2",
        "factory": "3.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 02)",
        "total": "3.500.000"
      },
      {
        "label": "Tháng 3",
        "factory": "3.000.000",
        "zoman": "500.000 sau 30 ngày tiếp theo (tháng thứ 03)",
        "total": "3.500.000"
      },
      {
        "label": "Tháng 4",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      }
    ]
  },
  {
    "id": "sunwoda",
    "name": "SUNWODA BẮC GIANG",
    "shortName": "SUNWODA",
    "groupName": "Công ty TNHH Sunwoda Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung / Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "keyRank": 10,
    "badge": "Thưởng cao nhất 18TR",
    "totalBonus": 18000000,
    "totalBonusText": "18.000.000đ",
    "factoryBonus": 14000000,
    "factoryBonusText": "14.000.000đ",
    "factoryDuration": "5 tháng",
    "zomanBonus": 4000000,
    "zomanBonusText": "4.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 12/11",
    "image": "assets/factories/pano_sunwoda.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thưởng tổng 18 triệu",
      "Zô Man thưởng 4 triệu",
      "Tuyển gấp"
    ],
    "breakdown": [
      {
        "label": "Thưởng Nhà máy (5 tháng)",
        "factory": "14.000.000",
        "zoman": "Chi trả theo các mốc thâm niên nhà máy",
        "total": "14.000.000"
      },
      {
        "label": "Thưởng Zô Man (3 tháng)",
        "factory": "—",
        "zoman": "Tổng thưởng Zô Man lên đến 4.000.000 trong 3 tháng",
        "total": "4.000.000"
      }
    ]
  }
];

const FAQS_DATA = [
  {
    "q": "Đăng ký đi làm qua Việc Làm Zô Man có mất phí môi giới hay tiền cọc không?",
    "a": "Hoàn toàn KHÔNG. Việc Làm Zô Man cam kết miễn phí 100% (0 đồng) cho người lao động từ khâu tư vấn, làm thủ tục hồ sơ, đưa đón phỏng vấn cho đến tìm kiếm chỗ ở gần khu công nghiệp."
  },
  {
    "q": "Thưởng Nhà máy và Thưởng Zô Man khác nhau như thế nào?",
    "a": "Khi đi làm qua Zô Man, bạn nhận được 2 khoản thưởng song song: (1) Thưởng từ Nhà máy chi trả theo mốc thâm niên (3–5 tháng), và (2) Thưởng cộng thêm từ Zô Man (thường trả sau 7 ngày công hoặc sau mỗi 30 ngày kể từ ngày ký hợp đồng). Cả hai khoản được công khai minh bạch trong bảng chi tiết từng nhà máy."
  },
  {
    "q": "Điều kiện để nhận đủ các mốc thưởng là gì?",
    "a": "Thông thường người lao động nghỉ tối đa 02 ngày/tháng (không nghỉ không phép) và vẫn đang làm việc tại nhà máy đến ngày chi trả thưởng. Một số nhà máy như Luxshare Quang Châu tính theo mốc cộng dồn 26-52-78 ngày công trong 100 ngày từ lúc đào tạo."
  },
  {
    "q": "Đi làm công nhân sản xuất cần chuẩn bị hồ sơ gì?",
    "a": "Bạn chỉ cần mang CCCD bản gốc còn hạn sử dụng để đăng ký và phỏng vấn ngay. Khi trúng tuyển nhận việc, nhân sự Zô Man sẽ hướng dẫn chi tiết hồ sơ bổ sung (CCCD photo công chứng, ảnh thẻ, giấy khám sức khỏe...) tùy theo từng nhà máy."
  },
  {
    "q": "Người lao động ở tỉnh xa đến có được hỗ trợ chỗ ở và xe đưa đón không?",
    "a": "Có. Zô Man hỗ trợ tìm kiếm phòng trọ sạch sẽ, an ninh gần KCN hoàn toàn miễn phí và có xe đưa đón đi phỏng vấn. Ngoài ra, nhiều nhà máy đối tác còn có Ký túc xá đầy đủ tiện nghi và xe đưa đón công nhân theo tuyến."
  },
  {
    "q": "Tôi muốn giới thiệu bạn bè hoặc người thân đi làm cùng có được không?",
    "a": "Hoàn toàn được! Bạn có thể điền tên người giới thiệu ngay trong form đăng ký hoặc nhắn Zalo 0325.515.068 để được sắp xếp đi phỏng vấn cùng đợt, hỗ trợ ở chung khu trọ và nhận tư vấn chính sách thưởng giới thiệu hiện hành."
  }
];
