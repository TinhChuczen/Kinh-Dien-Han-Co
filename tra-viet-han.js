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
    khoa: "tam",
    han: "心",
    hanViet: "Tâm",
    nghia: "Tâm ý, nhận thức.",
    pali: "Citta"
  },
  {
    khoa: "bat nha",
    han: "般若",
    hanViet: "Bát-nhã",
    nghia: "Trí tuệ thấu suốt.",
    pali: "Paññā"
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

function doiVietSangHan() {
  var oNhap = document.getElementById("oGoViet");
  if (!oNhap) return;

  var tuKhoa = boDauTiengViet(oNhap.value);
  var i;
  var muc = null;

  for (i = 0; i < TU_DIEN_VIET_HAN.length; i++) {
    if (
      TU_DIEN_VIET_HAN[i].khoa === tuKhoa ||
      (tuKhoa && TU_DIEN_VIET_HAN[i].khoa.indexOf(tuKhoa) !== -1)
    ) {
      muc = TU_DIEN_VIET_HAN[i];
      break;
    }
  }

  if (muc) {
    document.getElementById("hienChuHan").innerHTML = muc.han;
    document.getElementById("hienHanViet").innerHTML = muc.hanViet;
    document.getElementById("hienNghiaViet").innerHTML = muc.nghia;
    document.getElementById("hienPali").innerHTML = muc.pali;
  } else {
    document.getElementById("hienChuHan").innerHTML = "Chưa có trong bảng ngoại tuyến";
    document.getElementById("hienHanViet").innerHTML = oNhap.value || "";
    document.getElementById("hienNghiaViet").innerHTML = "Thêm mục mới vào tra-viet-han.js để dùng không cần mạng.";
    document.getElementById("hienPali").innerHTML = "";
  }
}

function chonMau(cumTu) {
  var oNhap = document.getElementById("oGoViet");
  if (!oNhap) return;
  oNhap.value = cumTu;
  doiVietSangHan();
}

var oGo = document.getElementById("oGoViet");
if (oGo) {
  oGo.onkeydown = function (e) {
    var phim = e || window.event;
    if (phim.keyCode === 13) {
      doiVietSangHan();
    }
  };
}
