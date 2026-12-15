/**
 * CẤU HÌNH & DỮ LIỆU CHÍNH THỨC — VIỆC LÀM ZÔ MAN
 * Cập nhật danh sách 11 công ty theo thứ tự mới (15/12)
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
  "googleSheetViewUrl": "https://docs.google.com/spreadsheets/d/1R8ZmJuaor4k-H2NXbdlhY4U-nKHv5lAdPgbRfDa73Z4/edit?gid=900550886#gid=900550886",
  "facebookUrl": "",
  "tiktokUrl": ""
};

const JOBS_DATA = [
  {
    "id": "newwing",
    "name": "NEWWING BẮC GIANG",
    "shortName": "NEWWING",
    "groupName": "Tập đoàn Foxconn (Công ty TNHH New Wing Interconnect Technology Bắc Giang)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung / Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "isHidden": false,
    "keyRank": 1,
    "flagshipRank": 1,
    "badge": "Trọng điểm #1 • 15TR",
    "totalBonus": 15000000,
    "totalBonusText": "15.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "78 công",
    "zomanBonus": 5000000,
    "zomanBonusText": "5.000.000đ",
    "zomanDuration": "60 công",
    "effectiveDate": "Áp dụng từ 14/12",
    "image": "assets/factories/pano_newwing.jpg",
    "condition": "Chi trả theo mốc ngày công thực tế (10 - 20 - 30 - 52 - 60 - 78 công) và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thu nhập 9 - 14TR",
      "Lương CB 5.7TR",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Tiền ăn: 1.170.000 VNĐ",
      "Thâm niên: 200.000 - 500.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "10 – 30 công",
        "factory": "5.000.000",
        "zoman": "10 công: 500.000 • 20 công: 1.000.000 • 30 công: 1.000.000",
        "total": "7.500.000"
      },
      {
        "label": "52 – 60 công",
        "factory": "3.000.000",
        "zoman": "60 công: 2.500.000",
        "total": "5.500.000"
      },
      {
        "label": "78 công",
        "factory": "2.000.000",
        "zoman": "—",
        "total": "2.000.000"
      }
    ]
  },
  {
    "id": "luxshare",
    "name": "LUXSHARE-ICT VÂN TRUNG & QUANG CHÂU",
    "shortName": "LUXSHARE-ICT",
    "groupName": "Công ty TNHH Luxshare-ICT Việt Nam (Vân Trung & Quang Châu)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung & Quang Châu",
    "role": "Công nhân sản xuất",
    "isKeyProject": true,
    "isHidden": false,
    "keyRank": 2,
    "flagshipRank": 2,
    "badge": "Trọng điểm #2 • 15TR",
    "totalBonus": 15000000,
    "totalBonusText": "15.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "78 công",
    "zomanBonus": 5000000,
    "zomanBonusText": "5.000.000đ",
    "zomanDuration": "60 công",
    "effectiveDate": "Áp dụng từ 14/12",
    "image": "assets/factories/pano_luxshare_qc.jpg",
    "condition": "Chi trả theo mốc ngày công thực tế (10 - 20 - 30 - 52 - 60 - 78 công) và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thu nhập 9 - 14TR",
      "Phụ cấp 2.47TR",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Phụ cấp: 2.470.000 VNĐ",
      "Nhà ở: 500.000 VNĐ",
      "Chuyên cần: 400.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Thâm niên: 200.000 - 500.000 VNĐ",
      "Tiền ăn: 1.170.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "10 – 30 công",
        "factory": "4.000.000",
        "zoman": "10 công: 500.000 • 20 công: 1.000.000 • 30 công: 1.000.000",
        "total": "6.500.000"
      },
      {
        "label": "52 – 60 công",
        "factory": "3.000.000",
        "zoman": "60 công: 2.500.000",
        "total": "5.500.000"
      },
      {
        "label": "78 công",
        "factory": "3.000.000",
        "zoman": "—",
        "total": "3.000.000"
      }
    ]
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
    "keyRank": 3,
    "flagshipRank": 3,
    "badge": "Trọng điểm #3 • 13TR",
    "totalBonus": 13000000,
    "totalBonusText": "13.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "78 công",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "78 công",
    "effectiveDate": "Áp dụng từ 07/12",
    "image": "assets/factories/pano_lens.jpg",
    "condition": "Chi trả theo các mốc 26 - 52 - 78 công và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thu nhập 9 - 14TR",
      "26 công thưởng 5TR",
      "Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Phòng sạch: 100.000 VNĐ",
      "Công đoạn: 100.000 VNĐ",
      "Thâm niên: 200.000 - 700.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "26 công",
        "factory": "4.000.000",
        "zoman": "1.000.000",
        "total": "5.000.000"
      },
      {
        "label": "52 công",
        "factory": "3.000.000",
        "zoman": "1.000.000",
        "total": "4.000.000"
      },
      {
        "label": "78 công",
        "factory": "3.000.000",
        "zoman": "1.000.000",
        "total": "4.000.000"
      }
    ]
  },
  {
    "id": "shunyun",
    "name": "SHUNYUN BẮC GIANG",
    "shortName": "SHUNYUN",
    "groupName": "Công ty TNHH Công nghệ Shunyun Bắc Giang",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 4,
    "badge": "Thưởng cao nhất • 18TR",
    "totalBonus": 18000000,
    "totalBonusText": "18.000.000đ",
    "factoryBonus": 13000000,
    "factoryBonusText": "13.000.000đ",
    "factoryDuration": "78 công",
    "zomanBonus": 5000000,
    "zomanBonusText": "5.000.000đ",
    "zomanDuration": "78 công",
    "effectiveDate": "Áp dụng từ 14/12",
    "image": "assets/factories/pano_shunyun.jpg",
    "condition": "Chi trả theo các mốc 26 - 52 - 78 công và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "26 công thưởng 7TR",
      "Lương CB 5.85TR",
      "Phòng sạch 800K"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.850.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Thâm niên: 300.000 - 1.000.000 VNĐ",
      "Tiền ăn: 1.222.000 VNĐ",
      "Phòng sạch: 800.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí"
    ],
    "breakdown": [
      {
        "label": "26 công",
        "factory": "5.000.000",
        "zoman": "2.000.000",
        "total": "7.000.000"
      },
      {
        "label": "52 công",
        "factory": "4.000.000",
        "zoman": "1.000.000",
        "total": "5.000.000"
      },
      {
        "label": "78 công",
        "factory": "4.000.000",
        "zoman": "2.000.000",
        "total": "6.000.000"
      }
    ]
  },
  {
    "id": "fuyu",
    "name": "FUYU BẮC GIANG",
    "shortName": "FUYU",
    "groupName": "Tập đoàn Foxconn (Công ty TNHH Fuyu Precision Component)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 5,
    "badge": "Hệ thống Foxconn • 17TR",
    "totalBonus": 17000000,
    "totalBonusText": "17.000.000đ",
    "factoryBonus": 12000000,
    "factoryBonusText": "12.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 5000000,
    "zomanBonusText": "5.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 11/12",
    "image": "assets/factories/pano_fii.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Tháng 2 thưởng 6TR",
      "Zô Man thưởng 5TR",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Tiền ăn: 1.170.000 VNĐ",
      "Thâm niên: 200.000 - 700.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "3.000.000",
        "zoman": "2.000.000",
        "total": "5.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "5.000.000",
        "zoman": "1.000.000",
        "total": "6.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "2.000.000",
        "total": "4.000.000"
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
    "id": "fulian",
    "name": "FULIAN BẮC GIANG",
    "shortName": "FULIAN",
    "groupName": "Tập đoàn Foxconn (Công ty TNHH Fulian Precision Technology Component)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 6,
    "badge": "Hệ thống Foxconn • 17TR",
    "totalBonus": 17000000,
    "totalBonusText": "17.000.000đ",
    "factoryBonus": 12000000,
    "factoryBonusText": "12.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 5000000,
    "zomanBonusText": "5.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 11/12",
    "image": "assets/factories/pano_fii.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Tháng 2 thưởng 6TR",
      "Zô Man thưởng 5TR",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Tiền ăn: 1.170.000 VNĐ",
      "Thâm niên: 200.000 - 700.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "3.000.000",
        "zoman": "2.000.000",
        "total": "5.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "5.000.000",
        "zoman": "1.000.000",
        "total": "6.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "2.000.000",
        "zoman": "2.000.000",
        "total": "4.000.000"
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
    "id": "fukang",
    "name": "FUKANG BẮC GIANG",
    "shortName": "FUKANG",
    "groupName": "Tập đoàn Foxconn (Công ty TNHH Fukang Technology)",
    "province": "Bắc Giang",
    "industrialPark": "KCN Quang Châu, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 7,
    "badge": "Foxconn Fukang • 16.5TR",
    "totalBonus": 16500000,
    "totalBonusText": "16.500.000đ",
    "factoryBonus": 12000000,
    "factoryBonusText": "12.000.000đ",
    "factoryDuration": "78 công",
    "zomanBonus": 4500000,
    "zomanBonusText": "4.500.000đ",
    "zomanDuration": "60 công",
    "effectiveDate": "Áp dụng từ 14/12",
    "image": "assets/factories/pano_fukang.jpg",
    "condition": "Chi trả theo mốc ngày công thực tế (10 - 20 - 30 - 52 - 60 - 78 công) và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thu nhập 9 - 14TR",
      "Tiền ăn 1.17TR",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Tiền ăn: 1.170.000 VNĐ",
      "Nhà ở: 600.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Thâm niên: 200.000 - 500.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "10 – 30 công",
        "factory": "4.000.000",
        "zoman": "10 công: 500.000 • 20 công: 500.000 • 30 công: 1.000.000",
        "total": "6.000.000"
      },
      {
        "label": "52 – 60 công",
        "factory": "3.000.000",
        "zoman": "60 công: 2.500.000",
        "total": "5.500.000"
      },
      {
        "label": "78 công",
        "factory": "5.000.000",
        "zoman": "—",
        "total": "5.000.000"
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
    "keyRank": 8,
    "badge": "Thưởng ngày công + Hiệu suất",
    "totalBonus": 14120000,
    "totalBonusText": "14.120.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "5 tháng",
    "zomanBonus": 4120000,
    "zomanBonusText": "4.120.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 30/11",
    "image": "assets/factories/pano_goertek.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Miễn phí bao ăn",
      "Zô Man thưởng 40K/ngày công",
      "KTX & Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Chuyên cần: 500.000 VNĐ",
      "Nhà ở đi lại: 650.000 VNĐ",
      "Hiệu suất: 200.000 VNĐ",
      "Trợ cấp nữ: 150.000 VNĐ",
      "Thâm niên: 100.000 - 1.000.000 VNĐ",
      "Miễn phí bao ăn",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Có kí túc xá, xe đưa đón miễn phí"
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
    "id": "fushan",
    "name": "FUSHAN BẮC GIANG",
    "shortName": "FUSHAN",
    "groupName": "Công ty TNHH Fushan Technology Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "KCN Việt Hàn, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 9,
    "badge": "Áp dụng từ 10/12 • 13TR",
    "totalBonus": 13000000,
    "totalBonusText": "13.000.000đ",
    "factoryBonus": 10000000,
    "factoryBonusText": "10.000.000đ",
    "factoryDuration": "4 tháng",
    "zomanBonus": 3000000,
    "zomanBonusText": "3.000.000đ",
    "zomanDuration": "3 tháng",
    "effectiveDate": "Áp dụng từ 10/12",
    "image": "assets/factories/pano_fushan.jpg",
    "condition": "Nghỉ tối đa 02 ngày/tháng và còn đi làm đến ngày nhận thưởng.",
    "tags": [
      "Thu nhập 9 - 14TR",
      "Miễn phí 1 bữa ăn",
      "Zô Man thưởng 3TR"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.700.000 VNĐ",
      "Phụ cấp nhà ở: 600.000 VNĐ",
      "Xăng xe: 300.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Miễn phí 1 bữa ăn (tăng ca tặng thêm 1 bữa)"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "1.000.000",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "2.000.000",
        "zoman": "1.000.000",
        "total": "3.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "3.000.000",
        "zoman": "1.000.000",
        "total": "4.000.000"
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
    "groupName": "Công ty TNHH CE-LINK Việt Nam",
    "province": "Bắc Giang",
    "industrialPark": "KCN Vân Trung, Bắc Giang",
    "role": "Công nhân sản xuất",
    "isKeyProject": false,
    "isHidden": false,
    "keyRank": 10,
    "badge": "Lương CB 6TR • Thưởng 15 công",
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
      "Lương CB 6.0TR",
      "Đạt 15 công thưởng 1TR",
      "Trợ cấp ăn 1.22TR"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 6.000.000 VNĐ",
      "Nhà ở, đi lại: 500.000 VNĐ",
      "Chuyên cần: 600.000 VNĐ",
      "Trợ cấp ăn: 1.222.000 VNĐ",
      "Thâm niên: 1.000.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí"
    ],
    "breakdown": [
      {
        "label": "15 công",
        "factory": "1.000.000",
        "zoman": "—",
        "total": "1.000.000"
      },
      {
        "label": "Tháng 1",
        "factory": "2.000.000",
        "zoman": "500.000",
        "total": "2.500.000"
      },
      {
        "label": "Tháng 2",
        "factory": "3.000.000",
        "zoman": "500.000",
        "total": "3.500.000"
      },
      {
        "label": "Tháng 3",
        "factory": "3.000.000",
        "zoman": "500.000",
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
    "isHidden": false,
    "keyRank": 11,
    "badge": "Thưởng cao nhất • 18TR",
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
      "Tháng 1 thưởng 6TR",
      "Lương CB 5.8TR",
      "Xe đưa đón miễn phí"
    ],
    "benefits": [
      "Thu nhập: 9 - 14.000.000 VNĐ",
      "Lương cơ bản: 5.800.000 VNĐ",
      "Phụ cấp: 1.500.000 VNĐ",
      "Hiệu suất: 400.000 - 1.400.000 VNĐ",
      "Hỗ trợ làm hồ sơ miễn phí",
      "Xe đưa đón miễn phí"
    ],
    "breakdown": [
      {
        "label": "Tháng 1",
        "factory": "4.000.000",
        "zoman": "2.000.000",
        "total": "6.000.000"
      },
      {
        "label": "Tháng 2",
        "factory": "3.000.000",
        "zoman": "1.000.000",
        "total": "4.000.000"
      },
      {
        "label": "Tháng 3",
        "factory": "3.000.000",
        "zoman": "1.000.000",
        "total": "4.000.000"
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
    "a": "Khi đi làm qua Zô Man, bạn nhận được 2 khoản thưởng song song: (1) Thưởng từ Nhà máy chi trả theo mốc ngày công hoặc thâm niên (3–5 tháng), và (2) Thưởng cộng thêm từ Zô Man (chi trả sớm từ 10 – 20 – 30 ngày công hoặc từng tháng). Cả hai khoản được công khai minh bạch trong bảng chi tiết từng nhà máy."
  },
  {
    "q": "Điều kiện để nhận đủ các mốc thưởng là gì?",
    "a": "Người lao động đi làm đạt đủ các mốc ngày công hoặc thâm niên theo từng nhà máy (thông thường nghỉ tối đa 02 ngày/tháng, không nghỉ không phép) và vẫn đang làm việc tại nhà máy đến ngày chi trả thưởng."
  },
  {
    "q": "Đi làm công nhân sản xuất cần chuẩn bị hồ sơ gì?",
    "a": "Bạn chỉ cần mang CCCD bản gốc còn hạn sử dụng để đăng ký và phỏng vấn ngay. Khi trúng tuyển nhận việc, nhân sự Zô Man sẽ hỗ trợ làm hồ sơ miễn phí tùy theo yêu cầu từng nhà máy."
  },
  {
    "q": "Người lao động ở tỉnh xa đến có được hỗ trợ chỗ ở và xe đưa đón không?",
    "a": "Có. Zô Man hỗ trợ tìm kiếm phòng trọ sạch sẽ, an ninh gần KCN hoàn toàn miễn phí và có xe đưa đón đi phỏng vấn. Ngoài ra, nhiều nhà máy đối tác còn có Ký túc xá đầy đủ tiện nghi và xe đưa đón miễn phí."
  },
  {
    "q": "Tôi muốn giới thiệu bạn bè hoặc người thân đi làm cùng có được không?",
    "a": "Hoàn toàn được! Bạn có thể điền tên người giới thiệu ngay trong form đăng ký hoặc nhắn Zalo 0325.515.068 để được sắp xếp đi phỏng vấn cùng đợt, hỗ trợ ở chung khu trọ và nhận tư vấn chính sách thưởng giới thiệu hiện hành."
  }
];
