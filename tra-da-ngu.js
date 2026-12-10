var TU_DIEN_DA_NGU = [
  {
    han: "如是我聞。",
    hanViet: "Như thị ngã văn.",
    viet: "Tôi nghe như vầy.",
    pali: "Evaṃ me sutaṃ.",
    anh: "Thus have I heard.",
    duc: "So habe ich gehört.",
    nhat: "如是我聞 (nyoze gamon)",
    tuKhoa: ["nhu thi nga van", "toi nghe nhu vay", "thus have i heard", "so habe ich gehort", "nyoze gamon"]
  },
  {
    han: "佛",
    hanViet: "Phật",
    viet: "Bậc giác ngộ",
    pali: "Buddha",
    anh: "Buddha; awakened one",
    duc: "Buddha; Erwachter",
    nhat: "仏 (hotoke / butsu)",
    tuKhoa: ["phat", "bac giac ngo", "awakened", "erwachter", "hotoke", "butsu"]
  },
  {
    han: "法",
    hanViet: "Pháp",
    viet: "Lời dạy, chân lý, hiện tượng",
    pali: "Dhamma",
    anh: "Dhamma; teaching; phenomenon",
    duc: "Dhamma; Lehre; Erscheinung",
    nhat: "法 (hō)",
    tuKhoa: ["phap", "loi day", "chan ly", "teaching", "lehre", "ho"]
  },
  {
    han: "僧",
    hanViet: "Tăng",
    viet: "Đoàn thể người tu hòa hợp",
    pali: "Saṅgha",
    anh: "Saṅgha; monastic community",
    duc: "Saṅgha; Ordensgemeinschaft",
    nhat: "僧 (sō)",
    tuKhoa: ["tang", "doan the", "community", "ordensgemeinschaft", "so"]
  },
  {
    han: "心",
    hanViet: "Tâm",
    viet: "Tâm ý, nhận thức",
    pali: "Citta",
    anh: "mind; heart",
    duc: "Geist; Herz",
    nhat: "心 (kokoro / shin)",
    tuKhoa: ["tam", "tam y", "mind", "heart", "geist", "herz", "kokoro", "shin"]
  },
  {
    han: "道",
    hanViet: "Đạo",
    viet: "Con đường tu tập",
    pali: "Magga",
    anh: "path; way",
    duc: "Pfad; Weg",
    nhat: "道 (michi / dō)",
    tuKhoa: ["dao", "con duong", "path", "way", "pfad", "weg", "michi", "do"]
  },
  {
    han: "般若",
    hanViet: "Bát-nhã",
    viet: "Trí tuệ thấu suốt",
    pali: "Paññā",
    anh: "wisdom; insight",
    duc: "Weisheit; Einsicht",
    nhat: "般若 (hannya)",
    tuKhoa: ["bat nha", "tri tue", "wisdom", "insight", "weisheit", "einsicht", "hannya"]
  },
  {
    han: "菩薩",
    hanViet: "Bồ-tát",
    viet: "Người phát nguyện giác ngộ, giúp đời",
    pali: "Bodhisatta",
    anh: "bodhisattva",
    duc: "Bodhisattva",
    nhat: "菩薩 (bosatsu)",
    tuKhoa: ["bo tat", "bosatsu"]
  },
  {
    han: "五蘊",
    hanViet: "Ngũ uẩn",
    viet: "Năm nhóm tạo nên thân tâm",
    pali: "Pañcakkhandhā",
    anh: "five aggregates",
    duc: "fünf Daseinsgruppen",
    nhat: "五蘊 (go-un)",
    tuKhoa: ["ngu uan", "five aggregates", "funf daseinsgruppen", "daseinsgruppen", "go un", "goun"]
  },
  {
    han: "無常",
    hanViet: "Vô thường",
    viet: "Luôn đổi thay, không đứng yên mãi",
    pali: "Anicca",
    anh: "impermanence",
    duc: "Vergänglichkeit",
    nhat: "無常 (mujō)",
    tuKhoa: ["vo thuong", "impermanence", "verganglichkeit", "mujo"]
  },
  {
    han: "無我",
    hanViet: "Vô ngã",
    viet: "Không có cái tôi cố định",
    pali: "Anattā",
    anh: "non-self",
    duc: "Nicht-Selbst",
    nhat: "無我 (muga)",
    tuKhoa: ["vo nga", "non self", "nonself", "nicht selbst", "muga"]
  },
  {
    han: "涅槃",
    hanViet: "Niết-bàn",
    viet: "Trạng thái lắng dịu tham, sân, si",
    pali: "Nibbāna",
    anh: "nibbāna; nirvana",
    duc: "Nibbāna; Nirwana",
    nhat: "涅槃 (nehan)",
    tuKhoa: ["niet ban", "nirvana", "nirwana", "nehan"]
  },
  {
    han: "慈悲",
    hanViet: "Từ bi",
    viet: "Mong an vui và thương người bớt khổ",
    pali: "Mettā-Karuṇā",
    anh: "loving-kindness and compassion",
    duc: "Güte und Mitgefühl",
    nhat: "慈悲 (jihi)",
    tuKhoa: ["tu bi", "compassion", "loving kindness", "gute", "mitgefuhl", "jihi"]
  },
  {
    han: "正念",
    hanViet: "Chánh niệm",
    viet: "Biết rõ điều đang diễn ra",
    pali: "Sammā-sati",
    anh: "right mindfulness",
    duc: "rechte Achtsamkeit",
    nhat: "正念 (shōnen)",
    tuKhoa: ["chanh niem", "mindfulness", "achtsamkeit", "shonen"]
  },
  {
    han: "解脫",
    hanViet: "Giải thoát",
    viet: "Ra khỏi trói buộc phiền não",
    pali: "Vimutti",
    anh: "liberation",
    duc: "Befreiung",
    nhat: "解脱 (gedatsu)",
    tuKhoa: ["giai thoat", "liberation", "befreiung", "gedatsu"]
  }
];

function chuanHoaDaNgu(chuoi) {
  var s = (chuoi || "").toLowerCase();
  s = s.replace(/[àáạảãâầấậẩẫăằắặẳẵā]/g, "a");
  s = s.replace(/[èéẹẻẽêềếệểễē]/g, "e");
  s = s.replace(/[ìíịỉĩī]/g, "i");
  s = s.replace(/[òóọỏõôồốộổỗơờớợởỡō]/g, "o");
  s = s.replace(/[ùúụủũưừứựửữū]/g, "u");
  s = s.replace(/[ỳýỵỷỹ]/g, "y");
  s = s.replace(/[ä]/g, "a").replace(/[ö]/g, "o").replace(/[ü]/g, "u").replace(/ß/g, "ss");
  s = s.replace(/[ṃṁ]/g, "m").replace(/[ṅṇñ]/g, "n").replace(/[ṭ]/g, "t").replace(/[ḍđ]/g, "d");
  s = s.replace(/[.,;:!?()\/\-。、；：「」『』]/g, " ");
  return s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}

function datChuDaNgu(id, giaTri) {
  var el = document.getElementById(id);
  if (el) {
    el.textContent = giaTri || "";
  }
}

function gomChuoiTim(muc) {
  var danhSach = [muc.han, muc.hanViet, muc.viet, muc.pali, muc.anh, muc.duc, muc.nhat];
  var i;
  if (muc.tuKhoa) {
    for (i = 0; i < muc.tuKhoa.length; i++) {
      danhSach.push(muc.tuKhoa[i]);
    }
  }
  return danhSach;
}

function timMucDaNgu(nhapTho) {
  var goc = (nhapTho || "").replace(/^\s+|\s+$/g, "");
  var khoa = chuanHoaDaNgu(goc);
  var i, j, ds, chuan;
  if (!goc) return null;

  for (i = 0; i < TU_DIEN_DA_NGU.length; i++) {
    ds = gomChuoiTim(TU_DIEN_DA_NGU[i]);
    for (j = 0; j < ds.length; j++) {
      chuan = chuanHoaDaNgu(ds[j]);
      if ((ds[j] && ds[j].indexOf(goc) !== -1) || (khoa && chuan === khoa)) {
        return TU_DIEN_DA_NGU[i];
      }
    }
  }
  for (i = 0; i < TU_DIEN_DA_NGU.length; i++) {
    ds = gomChuoiTim(TU_DIEN_DA_NGU[i]);
    for (j = 0; j < ds.length; j++) {
      chuan = chuanHoaDaNgu(ds[j]);
      if (khoa && chuan && (chuan.indexOf(khoa) !== -1 || khoa.indexOf(chuan) !== -1)) {
        return TU_DIEN_DA_NGU[i];
      }
    }
  }
  return null;
}

function traDaNgu() {
  var oNhap = document.getElementById("oTraDaNgu");
  if (!oNhap) return;

  var muc = timMucDaNgu(oNhap.value);
  if (muc) {
    datChuDaNgu("dnHan", muc.han);
    datChuDaNgu("dnHanViet", muc.hanViet);
    datChuDaNgu("dnViet", muc.viet);
    datChuDaNgu("dnPali", muc.pali);
    datChuDaNgu("dnAnh", muc.anh);
    datChuDaNgu("dnDuc", muc.duc);
    datChuDaNgu("dnNhat", muc.nhat);
  } else {
    datChuDaNgu("dnHan", "Chưa có trong bảng ngoại tuyến");
    datChuDaNgu("dnHanViet", oNhap.value || "");
    datChuDaNgu("dnViet", "Gõ 1 thuật ngữ (Hán, Việt, Pāli, Anh, Đức, Nhật) hoặc thêm mục vào tra-da-ngu.js.");
    datChuDaNgu("dnPali", "");
    datChuDaNgu("dnAnh", "");
    datChuDaNgu("dnDuc", "");
    datChuDaNgu("dnNhat", "");
  }
}

function chonTuDaNgu(tu) {
  var oNhap = document.getElementById("oTraDaNgu");
  if (!oNhap) return;
  oNhap.value = tu;
  traDaNgu();
}

var oDaNgu = document.getElementById("oTraDaNgu");
if (oDaNgu) {
  oDaNgu.onkeydown = function (e) {
    var phim = e || window.event;
    if (phim.keyCode === 13) {
      traDaNgu();
    }
  };
}

