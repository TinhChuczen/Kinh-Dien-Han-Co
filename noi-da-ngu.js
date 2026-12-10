(function () {
  var NGON_NGU = [
    { ma: "vi-VN", ten: "Tiếng Việt" },
    { ma: "zh-CN", ten: "Tiếng Trung (Phổ thông)" },
    { ma: "zh-TW", ten: "Tiếng Trung (Phồn thể)" },
    { ma: "en-US", ten: "Tiếng Anh" },
    { ma: "ja-JP", ten: "Tiếng Nhật" },
    { ma: "ko-KR", ten: "Tiếng Hàn" },
    { ma: "de-DE", ten: "Tiếng Đức" },
    { ma: "fr-FR", ten: "Tiếng Pháp" },
    { ma: "th-TH", ten: "Tiếng Thái" },
    { ma: "hi-IN", ten: "Tiếng Hindi (gần Pāli/Phạn)" }
  ];

  var oDangChon = null;
  var dangNghe = false;
  var recHienTai = null;

  function laONhap(el) {
    if (!el) { return false; }
    if (el.tagName === "TEXTAREA") { return true; }
    if (el.tagName === "INPUT") {
      var t = (el.type || "text").toLowerCase();
      return t === "text" || t === "search" || t === "";
    }
    return false;
  }

  document.addEventListener("focusin", function (e) {
    if (laONhap(e.target)) { oDangChon = e.target; }
  });

  function timONhap() {
    if (oDangChon && document.body.contains(oDangChon)) { return oDangChon; }
    var ds = document.querySelectorAll('input[type="text"], input[type="search"], input:not([type]), textarea');
    return ds.length ? ds[0] : null;
  }

 function chenChu(o, chu) {
  var sach = (chu || "").trim();
  if (!sach) { return; }
  var cu = o.value || "";
  o.value = cu ? (cu.replace(/\s+$/, "") + " " + sach) : sach;
  o.focus();
  try {
    o.dispatchEvent(new Event("input", { bubbles: true }));
    o.dispatchEvent(new Event("change", { bubbles: true }));
  } catch (e) {}
}

  function khoiTao() {
    if (document.getElementById("ndn-bar")) { return; }

    var bar = document.createElement("div");
    bar.id = "ndn-bar";
   bar.style.cssText =
    "max-width:960px;margin:10px auto;" +
    "background:#fff8e6;border:1px solid #d9b86c;border-radius:12px;" +
    "padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;" +
    "box-shadow:0 4px 12px rgba(0,0,0,.15);font-family:sans-serif;";

    var sel = document.createElement("select");
    sel.id = "ndn-lang";
    sel.style.cssText = "flex:1;min-width:140px;font-size:16px;padding:8px;border-radius:8px;border:1px solid #d9b86c;background:#fff;";

    var i, opt;
    for (i = 0; i < NGON_NGU.length; i++) {
      opt = document.createElement("option");
      opt.value = NGON_NGU[i].ma;
      opt.textContent = NGON_NGU[i].ten;
      sel.appendChild(opt);
    }

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "ndn-btn";
    btn.textContent = "🎤 Nói";
    btn.style.cssText = "font-size:16px;font-weight:700;padding:8px 14px;border:0;border-radius:8px;background:#c98a18;color:#fff;cursor:pointer;";

    var msg = document.createElement("div");
    msg.id = "ndn-msg";
    msg.style.cssText = "width:100%;font-size:13px;color:#6e4f16;";

    bar.appendChild(sel);
    bar.appendChild(btn);
    bar.appendChild(msg);
 function ganVaoKhung(lan) {
    var oDau = timONhap();
    var khung = oDau && oDau.parentElement;
    while (khung && khung !== document.body && khung.querySelectorAll("button").length < 2) {
      khung = khung.parentElement;
    }
    if (khung && khung !== document.body) {
      var dsNut = khung.querySelectorAll("button");
      for (var k = 0; k < dsNut.length; k++) {
        if (dsNut[k] !== btn && (dsNut[k].textContent || "").indexOf("Nói") !== -1) {
          dsNut[k].style.display = "none";
        }
      }
      bar.style.maxWidth = "none";
      bar.style.margin = "0 0 8px 0";
      bar.style.boxShadow = "none";
      khung.insertBefore(bar, khung.firstChild);
      return;
    }
    if (lan < 10) {
      setTimeout(function () { ganVaoKhung(lan + 1); }, 250);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }
  ganVaoKhung(0);
  document.body.style.paddingTop = "0px"; 

    function bao(s) { msg.textContent = s || ""; }
    btn.onclick = function () {
      var o = timONhap();
      if (!o) {
        bao("Chưa thấy ô gõ chữ nào trên trang.");
        return;
      }

      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        o.focus();
        bao("Trình duyệt này không có micro web. Dùng micro trên bàn phím.");
        return;
      }

      if (dangNghe && recHienTai) {
        try { recHienTai.stop(); } catch (e) {}
        return;
      }

      if (navigator.onLine === false) {
        o.focus();
        bao("Đang mất mạng. Có mạng bấm lại sẽ nói được.");
        return;
      }

      try {
        var rec = new SR();
        recHienTai = rec;
        rec.lang = sel.value;
        rec.interimResults = false;
        rec.maxAlternatives = 1;

        rec.onstart = function () {
          dangNghe = true;
          btn.textContent = "⏹ Dừng";
          bao("Đang nghe (" + sel.options[sel.selectedIndex].text + ")...");
        };

        rec.onresult = function (ev) {
          var chu = "";
          var k;
          for (k = 0; k < ev.results.length; k++) {
            chu += ev.results[k][0].transcript;
          }
          chenChu(o, chu);
        };

        rec.onerror = function (ev) {
          var loi = ev && ev.error ? ev.error : "";
          if (loi === "not-allowed" || loi === "service-not-allowed") {
            bao("Micro bị chặn: bấm ổ khóa cạnh địa chỉ web → Cho phép micro.");
          } else if (loi === "language-not-supported") {
            bao("Máy này chưa hỗ trợ nghe thứ tiếng vừa chọn.");
          } else {
            o.focus();
            bao("Không nghe được. Mở bằng Chrome/Edge/Safari hoặc dùng micro bàn phím.");
          }
        };

        rec.onend = function () {
          dangNghe = false;
          recHienTai = null;
          btn.textContent = "🎤 Nói";
        };

        rec.start();
      } catch (err) {
        dangNghe = false;
        btn.textContent = "🎤 Nói";
        o.focus();
        bao("Không mở được micro.");
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiTao);
  } else {
    khoiTao();
  }
})();

