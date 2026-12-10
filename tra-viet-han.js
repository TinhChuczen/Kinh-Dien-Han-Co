var TU_DIEN_VIET_HAN = [
  {
    khoa: "nhu thi nga van",
    han: "如是我聞。",
    hanViet: "Như thị ngã văn.",
    nghia: "Tôi nghe như vầy.",
    pali: "Evaṃ me sutaṃ."
  },
  {
    khoa: "phat",
    han: "佛",
    hanViet: "Phật",
    nghia: "Bậc giác ngộ.",
    pali: "Buddha"
  },
  {
    khoa: "phap",
    han: "法",
    hanViet: "Pháp",
    nghia: "Lời dạy, chân lý, hiện tượng.",
    pali: "Dhamma"
  },
  {
    khoa: "tang",
    han: "僧",
    hanViet: "Tăng",
    nghia: "Đoàn thể người tu học hòa hợp.",
    pali: "Saṅgha"
  },
  {
    khoa: "tam",
    han: "心",
    hanViet: "Tâm",
    nghia: "Tâm ý, nhận thức.",
    pali: "Citta"
  },
  {
    khoa: "dao",
    han: "道",
    hanViet: "Đạo",
    nghia: "Con đường tu tập, lẽ vận hành.",
    pali: "Magga"
  },
  {
    khoa: "bat nha",
    han: "般若",
    hanViet: "Bát-nhã",
    nghia: "Trí tuệ thấu suốt.",
    pali: "Paññā"
  },
  {
    khoa: "bo tat",
    han: "菩薩",
    hanViet: "Bồ-tát",
    nghia: "Người phát nguyện giác ngộ và giúp đời.",
    pali: "Bodhisatta"
  },
  {
    khoa: "ngu uan",
    han: "五蘊",
    hanViet: "Ngũ uẩn",
    nghia: "Năm nhóm tạo nên thân tâm: sắc, thọ, tưởng, hành, thức.",
    pali: "Pañcakkhandhā"
  },
  {
    khoa: "giai khong",
    han: "皆空",
    hanViet: "Giai không",
    nghia: "Đều không có tự tính tách rời.",
    pali: "Suññatā"
  },
  {
    khoa: "vo thuong",
    han: "無常",
    hanViet: "Vô thường",
    nghia: "Luôn đổi thay, không đứng yên mãi.",
    pali: "Anicca"
  },
  {
    khoa: "vo nga",
    han: "無我",
    hanViet: "Vô ngã",
    nghia: "Không có cái tôi cố định tự chủ.",
    pali: "Anattā"
  },
  {
    khoa: "niet ban",
    han: "涅槃",
    hanViet: "Niết-bàn",
    nghia: "Trạng thái lắng dịu tham, sân, si.",
    pali: "Nibbāna"
  },
  {
    khoa: "tu bi",
    han: "慈悲",
    hanViet: "Từ bi",
    nghia: "Mong an vui và thương xót muốn bớt khổ.",
    pali: "Mettā-Karuṇā"
  },
  {
    khoa: "chanh niem",
    han: "正念",
    hanViet: "Chánh niệm",
    nghia: "Biết rõ điều đang diễn ra trong hiện tại.",
    pali: "Sammā-sati"
  },
  {
    khoa: "thien dinh",
    han: "禪定",
    hanViet: "Thiền định",
    nghia: "Tâm lắng yên, vững vàng, ít tán loạn.",
    pali: "Jhāna / Samādhi"
  },
  {
    khoa: "nhan qua",
    han: "因果",
    hanViet: "Nhân quả",
    nghia: "Điều gieo tạo dẫn tới kết quả tương ứng.",
    pali: "Kamma-vipāka"
  },
  {
    khoa: "nhan duyen",
    han: "因緣",
    hanViet: "Nhân duyên",
    nghia: "Nguyên nhân chính và điều kiện đi kèm.",
    pali: "Hetu-paccaya"
  },
  {
    khoa: "giai thoat",
    han: "解脫",
    hanViet: "Giải thoát",
    nghia: "Ra khỏi sự trói buộc của phiền não.",
    pali: "Vimutti"
  },
  {
    khoa: "nam mo",
    han: "南無",
    hanViet: "Nam-mô",
    nghia: "Nương tựa, kính lễ.",
    pali: "Namo"
  }
];

function boDauTiengViet(chuoi) {
  var s = (chuoi || "").toLowerCase();
  s = s.replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a");
  s = s.replace(/[èéẹẻẽêềếệểễ]/g, "e");
  s = s.replace(/[ìíịỉĩ]/g, "i");
  s = s.replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o");
  s = s.replace(/[ùúụủũưừứựửữ]/g, "u");
  s = s.replace(/[ỳýỵỷỹ]/g, "y");
  s = s.replace(/đ/g, "d");
  s = s.replace(/[^a-z0-9\s]/g, " ");
  return s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}

function datChu(id, noiDung) {
  var el = document.getElementById(id);
  if (el) {
    el.textContent = noiDung || "";
  }
}

function baoTrangThaiTra(tin) {
  datChu("trangThaiTra", tin);
}

function doiVietSangHan() {
  var oNhap = document.getElementById("oGoViet");
  if (!oNhap) return;

  var tuKhoa = boDauTiengViet(oNhap.value);
  var i;
  var muc = null;

  for (i = 0; i < TU_DIEN_VIET_HAN.length; i++) {
    if (TU_DIEN_VIET_HAN[i].khoa === tuKhoa) {
      muc = TU_DIEN_VIET_HAN[i];
      break;
    }
  }

  if (!muc && tuKhoa) {
    for (i = 0; i < TU_DIEN_VIET_HAN.length; i++) {
      if (
        TU_DIEN_VIET_HAN[i].khoa.indexOf(tuKhoa) !== -1 ||
        tuKhoa.indexOf(TU_DIEN_VIET_HAN[i].khoa) !== -1
      ) {
        muc = TU_DIEN_VIET_HAN[i];
        break;
      }
    }
  }

  if (muc) {
    datChu("hienChuHan", muc.han);
    datChu("hienHanViet", muc.hanViet);
    datChu("hienNghiaViet", muc.nghia);
    datChu("hienPali", muc.pali);
    baoTrangThaiTra("");
  } else {
    datChu("hienChuHan", "Chưa có trong bảng ngoại tuyến");
    datChu("hienHanViet", oNhap.value || "");
    datChu("hienNghiaViet", "Thử nói hoặc gõ cụm ngắn 2–4 chữ, hoặc thêm vào tra-viet-han.js.");
    datChu("hienPali", "");
    baoTrangThaiTra("");
  }
}

function chonMau(cumTu) {
  var oNhap = document.getElementById("oGoViet");
  if (!oNhap) return;
  oNhap.value = cumTu;
  doiVietSangHan();
}

function docKetQua(kieu, tocDo) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
    baoTrangThaiTra("Máy hoặc trình duyệt này chưa hỗ trợ đọc thành tiếng.");
    return;
  }

  var id = kieu === "han" ? "hienChuHan" : "hienHanViet";
  var el = document.getElementById(id);
  var chu = el ? el.textContent : "";
  if (!chu || chu === "Chưa có trong bảng ngoại tuyến") {
    baoTrangThaiTra("Chưa có chữ để đọc.");
    return;
  }

  try {
    window.speechSynthesis.cancel();
    var cau = new SpeechSynthesisUtterance(chu);
    cau.lang = kieu === "han" ? "zh-TW" : "vi-VN";
    cau.rate = tocDo || 0.9;
    window.speechSynthesis.speak(cau);
    baoTrangThaiTra(kieu === "han" ? "Đang đọc chữ Hán..." : "Đang đọc Hán-Việt...");
  } catch (err) {
    baoTrangThaiTra("Không phát được giọng đọc trên máy này.");
  }
}

var boNhanGiong = null;

function batDauNoiViet() {
  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    baoTrangThaiTra("Trình duyệt này không có nút micro; dùng micro trên bàn phím.");
    return;
  }

  if (boNhanGiong) {
    try {
      boNhanGiong.stop();
    } catch (e) {}
  }

  boNhanGiong = new SpeechRec();
  boNhanGiong.lang = "vi-VN";
  boNhanGiong.interimResults = false;
  boNhanGiong.maxAlternatives = 1;

  baoTrangThaiTra("Đang nghe... nói cụm ngắn 2–4 chữ.");

  boNhanGiong.onresult = function (suKien) {
    var loi = "";
    if (suKien && suKien.results && suKien.results[0] && suKien.results[0][0]) {
      loi = suKien.results[0][0].transcript || "";
    }
    var oNhap = document.getElementById("oGoViet");
    if (oNhap) {
      oNhap.value = loi;
    }
    doiVietSangHan();
    if (loi) {
      baoTrangThaiTra("Đã nghe: " + loi);
    }
  };

  boNhanGiong.onerror = function () {
    baoTrangThaiTra("Chưa nghe rõ hoặc cần mạng / quyền micro.");
  };

  try {
    boNhanGiong.start();
  } catch (err) {
    baoTrangThaiTra("Không mở được micro lúc này.");
  }
}

function khoiTaoTraVietHan() {
  var oGo = document.getElementById("oGoViet");
  if (oGo) {
    oGo.onkeydown = function (e) {
      var phim = e || window.event;
      if (phim.keyCode === 13) {
        doiVietSangHan();
      }
    };
  }

  var nutMic = document.getElementById("nutNoiViet");
  if (nutMic && !(window.SpeechRecognition || window.webkitSpeechRecognition)) {
    nutMic.style.display = "none";
  }
}

khoiTaoTraVietHan();
