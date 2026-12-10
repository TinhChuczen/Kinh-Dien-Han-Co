(function () {
  var THU_TU = [
    "Tiếng Việt",
    "Trung phồn thể",
    "Trung giản thể",
    "Pāli / Phạn",
    "Tiếng Anh",
    "Tiếng Nhật",
    "Tiếng Hàn",
    "Tiếng Đức"
  ];

  var BANG = {
    "a di da": {
      han: "阿彌陀佛。",
      cacNgu: {
        "Tiếng Việt": "A Di Đà Phật — Vô Lượng Quang, Vô Lượng Thọ",
        "Trung phồn thể": "阿彌陀佛",
        "Trung giản thể": "阿弥陀佛",
        "Pāli / Phạn": "Amitābha / Amitāyus (Phạn; không có trong kinh Pāli)",
        "Tiếng Anh": "Amitabha Buddha (Infinite Light / Infinite Life)",
        "Tiếng Nhật": "阿弥陀如来（あみだにょらい）",
        "Tiếng Hàn": "아미타불 (Amitabul)",
        "Tiếng Đức": "Amitabha-Buddha (Unermessliches Licht)"
      }
    },
    "nhu thi nga van": {
      han: "如是我聞。",
      cacNgu: {
        "Tiếng Việt": "Như thị ngã văn — Tôi nghe như vầy",
        "Trung phồn thể": "如是我聞。",
        "Trung giản thể": "如是我闻。",
        "Pāli / Phạn": "Evaṃ me sutaṃ (Pāli)",
        "Tiếng Anh": "Thus have I heard.",
        "Tiếng Nhật": "如是我聞（にょぜがもん）",
        "Tiếng Hàn": "여시아문 (Yeosiamun)",
        "Tiếng Đức": "So habe ich gehört."
      }
    },
    "bat nha": {
      han: "般若。",
      cacNgu: {
        "Tiếng Việt": "Bát-nhã — trí tuệ thấy rõ các pháp duyên sinh",
        "Trung phồn thể": "般若智慧",
        "Trung giản thể": "般若智慧",
        "Pāli / Phạn": "Paññā (Pāli) / Prajñā (Phạn)",
        "Tiếng Anh": "Wisdom / insight (prajna)",
        "Tiếng Nhật": "般若（はんにゃ）",
        "Tiếng Hàn": "반야 (Banya)",
        "Tiếng Đức": "Weisheit / Einsicht (Prajna)"
      }
    },
    "ngu uan": {
      han: "五蘊。",
      cacNgu: {
        "Tiếng Việt": "Ngũ uẩn — sắc, thọ, tưởng, hành, thức",
        "Trung phồn thể": "五蘊",
        "Trung giản thể": "五蕴",
        "Pāli / Phạn": "Pañcakkhandhā (Pāli)",
        "Tiếng Anh": "Five aggregates",
        "Tiếng Nhật": "五蘊（ごうん）",
        "Tiếng Hàn": "오온 (Oon)",
        "Tiếng Đức": "Fünf Daseinsgruppen"
      }
    },
    "vo thuong": {
      han: "無常。",
      cacNgu: {
        "Tiếng Việt": "Vô thường — sinh diệt đổi thay, không giữ nguyên mãi",
        "Trung phồn thể": "無常",
        "Trung giản thể": "无常",
        "Pāli / Phạn": "Anicca (Pāli) / Anitya (Phạn)",
        "Tiếng Anh": "Impermanence",
        "Tiếng Nhật": "無常（むじょう）",
        "Tiếng Hàn": "무상 (Musang)",
        "Tiếng Đức": "Vergänglichkeit"
      }
    },
    "chanh niem": {
      han: "正念。",
      cacNgu: {
        "Tiếng Việt": "Chánh niệm — hay biết rõ ràng ngay hiện tại",
        "Trung phồn thể": "正念",
        "Trung giản thể": "正念",
        "Pāli / Phạn": "Sammā-sati (Pāli)",
        "Tiếng Anh": "Right mindfulness",
        "Tiếng Nhật": "正念（しょうねん）",
        "Tiếng Hàn": "정념 (Jeongnyeom)",
        "Tiếng Đức": "Rechte Achtsamkeit"
      }
    },
    "niet ban": {
      han: "涅槃。",
      cacNgu: {
        "Tiếng Việt": "Niết-bàn — lắng tắt tham, sân, si và khổ đau",
        "Trung phồn thể": "涅槃",
        "Trung giản thể": "涅槃",
        "Pāli / Phạn": "Nibbāna (Pāli) / Nirvāṇa (Phạn)",
        "Tiếng Anh": "Nibbana / Nirvana",
        "Tiếng Nhật": "涅槃（ねはん）",
        "Tiếng Hàn": "열반 (Yeolban)",
        "Tiếng Đức": "Nibbana / Nirwana"
      }
    },
    "quan the am": {
      han: "觀世音菩薩。",
      cacNgu: {
        "Tiếng Việt": "Quán Thế Âm Bồ-tát — lắng nghe tiếng kêu khổ của thế gian",
        "Trung phồn thể": "觀世音菩薩",
        "Trung giản thể": "观世音菩萨",
        "Pāli / Phạn": "Avalokiteśvara (Phạn)",
        "Tiếng Anh": "Avalokiteshvara Bodhisattva",
        "Tiếng Nhật": "観世音菩薩（かんぜおんぼさつ）",
        "Tiếng Hàn": "관세음보살 (Gwanseeumbosal)",
        "Tiếng Đức": "Bodhisattva Avalokiteshvara"
      }
    },
    "tu bi": {
      han: "慈悲。",
      cacNgu: {
        "Tiếng Việt": "Từ bi — mong người an vui và muốn cứu khổ",
        "Trung phồn thể": "慈悲",
        "Trung giản thể": "慈悲",
        "Pāli / Phạn": "Mettā – Karuṇā (Pāli)",
        "Tiếng Anh": "Loving-kindness and compassion",
        "Tiếng Nhật": "慈悲（じひ）",
        "Tiếng Hàn": "자비 (Jabi)",
        "Tiếng Đức": "Liebende Güte und Mitgefühl"
      }
    }
  };

  function chuanHoa(s) {
    var t = (s || "").toLowerCase();
    t = t.replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a");
    t = t.replace(/[èéẹẻẽêềếệểễ]/g, "e");
    t = t.replace(/[ìíịỉĩ]/g, "i");
    t = t.replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o");
    t = t.replace(/[ùúụủũưừứựửữ]/g, "u");
    t = t.replace(/[ỳýỵỷỹ]/g, "y");
    t = t.replace(/đ/g, "d");
    t = t.replace(/[^a-z0-9]+/g, " ").replace(/^\s+|\s+$/g, "");
    t = t.replace(/^nam mo\s+/, "").replace(/\s+phat$/, "");
    return t;
  }

  function timKhungVang() {
    var o = document.querySelector("input[type='text'], input:not([type])");
    var el = o && o.parentElement;
    while (el && el !== document.body && el.querySelectorAll("button").length < 4) {
      el = el.parentElement;
    }
    return el;
  }

  function ganHienThi(lan) {
    if (document.getElementById("o-hien-han-pali")) { return; }
var khung = timKhungVang();
    if (!khung) {
      if (lan < 12) { setTimeout(function () { ganHienThi(lan + 1); }, 250); }
      return;
    }

    var oNhap = khung.querySelector("input[type='text'], input:not([type])");
    var dsNut = khung.querySelectorAll("button");
    var i, nutRa = null;
    for (i = 0; i < dsNut.length; i++) {
      if ((dsNut[i].textContent || "").indexOf("Ra chữ Hán") !== -1) {
        nutRa = dsNut[i];
        break;
      }
    }
    if (!oNhap || !nutRa) { return; }
nutRa.textContent = "Dịch";
    var hop = document.createElement("div");
    hop.id = "o-hien-han-pali";
    hop.style.cssText =
      "margin:10px 0;padding:12px;border-radius:10px;" +
      "background:#fffdf7;border:1px solid #e2c98d;";

    var dongHan = document.createElement("div");
    dongHan.style.cssText = "font-size:32px;font-weight:700;line-height:1.35;color:#2c2214;margin-bottom:6px;";
    hop.appendChild(dongHan);

    var oDong = {};
    var dong, nhan, giaTri;
    for (i = 0; i < THU_TU.length; i++) {
      dong = document.createElement("div");
      dong.style.cssText =
        "display:flex;flex-wrap:wrap;gap:6px;padding:4px 0;" +
        "border-top:1px solid #f0e1bc;font-size:14px;line-height:1.45;";
      nhan = document.createElement("strong");
      nhan.textContent = THU_TU[i] + ":";
      nhan.style.cssText = "min-width:120px;color:#6e4b1f;";
      giaTri = document.createElement("span");
      giaTri.style.cssText = "color:#3d2c14;";
      dong.appendChild(nhan);
      dong.appendChild(giaTri);
      hop.appendChild(dong);
      oDong[THU_TU[i]] = giaTri;
    }

    var moc = nutRa.parentElement || khung;
    if (moc.parentElement === khung && moc.nextSibling) {
      khung.insertBefore(hop, moc.nextSibling);
    } else {
      khung.appendChild(hop);
    }

    function capNhat(chu) {
      var khoa = chuanHoa(chu);
      var muc = BANG[khoa];
      var j;
      if (muc) {
        dongHan.textContent = muc.han;
        for (j = 0; j < THU_TU.length; j++) {
          oDong[THU_TU[j]].textContent = muc.cacNgu[THU_TU[j]] || "—";
        }
        return;
      }
      if (!chu) {
        capNhat("nhu thi nga van");
        return;
      }
      dongHan.textContent = "「" + chu + "」";
      for (j = 0; j < THU_TU.length; j++) {
        oDong[THU_TU[j]].textContent = (THU_TU[j] === "Tiếng Việt")
          ? chu
          : "(chưa có trong bảng cài sẵn)";
      }
    }

    capNhat("");

    nutRa.addEventListener("click", function () {
      capNhat((oNhap.value || "").replace(/^\s+|\s+$/g, ""));
    });

    for (i = 0; i < dsNut.length; i++) {
      (function (btn) {
        var txt = (btn.textContent || "").replace(/^\s+|\s+$/g, "");
        if (BANG[chuanHoa(txt)]) {
          btn.addEventListener("click", function () { capNhat(txt); });
        }
      })(dsNut[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { ganHienThi(0); });
  } else {
    ganHienThi(0);
    }
})();
