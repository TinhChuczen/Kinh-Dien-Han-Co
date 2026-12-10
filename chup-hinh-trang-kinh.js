(function () {
  var DA_NAP = false;

  function napTesseract(xong, loi) {
    if (window.Tesseract) { xong(); return; }
    if (!navigator.onLine) { loi("Đang mất mạng, chưa đọc ảnh được."); return; }
    if (DA_NAP) { loi("Đang tải bộ đọc chữ, đợi vài giây rồi thử lại."); return; }
    DA_NAP = true;
    var s = document.createElement("script");
    var gocCdn = "https://cdn." + "jsdelivr.net";
    s.src = gocCdn + "/npm/tesseract.js@5" + "/dist/tesseract.min.js";
    s.onload = function () { xong(); };
    s.onerror = function () { DA_NAP = false; loi("Không tải được bộ đọc chữ."); };
    document.head.appendChild(s);
  }

 function khoiTao() {
    if (document.getElementById("nut-chup-canh-noi")) { return; }

    var inputCam = document.createElement("input");
    inputCam.type = "file";
    inputCam.accept = "image/*";
    inputCam.setAttribute("capture", "environment");
    inputCam.style.display = "none";

    var inputTep = document.createElement("input");
    inputTep.type = "file";
    inputTep.accept = "image/*";
    inputTep.style.display = "none";

    var nutCam = document.createElement("button");
    nutCam.id = "nut-chup-canh-noi";
    nutCam.type = "button";
    nutCam.textContent = "Chụp ảnh";
    nutCam.style.cssText =
      "font-size:15px;font-weight:700;padding:8px 10px;border:0;" +
      "border-radius:8px;background:#c97a2b;color:#fff;cursor:pointer;";

    var nutTep = document.createElement("button");
    nutTep.type = "button";
    nutTep.textContent = "Chọn ảnh";
    nutTep.style.cssText =
      "font-size:14px;padding:8px 10px;border:1px solid #cbb279;" +
      "border-radius:8px;background:#f7e7c4;color:#4a3518;cursor:pointer;";

    var trangThai = document.createElement("div");
    trangThai.style.cssText = "width:100%;font-size:13px;color:#6e4b1f;";

    function timONhapDich() {
      var el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
        return el;
      }
      return document.querySelector("input[type='text'], input:not([type]), textarea");
    }

    function docAnh(file) {
      if (!file) { return; }
      trangThai.textContent = "Đang tải bộ đọc chữ (lần đầu hơi chậm)...";
      napTesseract(function () {
        trangThai.textContent = "Đang đọc chữ trong ảnh...";
        window.Tesseract.recognize(file, "chi_tra+vie").then(function (res) {
          var text = (res && res.data && res.data.text) ? res.data.text : "";
          text = text.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
          if (!text) {
            trangThai.textContent = "Chưa thấy chữ rõ. Chụp sát 1–2 dòng đủ sáng.";
            return;
          }
          var o = timONhapDich();
          if (o) {
            o.value = text;
            o.focus();
            try {
              o.dispatchEvent(new Event("input", { bubbles: true }));
              o.dispatchEvent(new Event("change", { bubbles: true }));
            } catch (e) {}
          }
          trangThai.textContent = "Đã đưa chữ vào ô: " + text;
        }).catch(function () {
          trangThai.textContent = "Không đọc được ảnh này. Thử ảnh nhỏ, rõ hơn.";
        });
      }, function (msg) {
        trangThai.textContent = msg;
      });
    }

    nutCam.onclick = function () { inputCam.value = ""; inputCam.click(); };
    nutTep.onclick = function () { inputTep.value = ""; inputTep.click(); };
    inputCam.onchange = function () { docAnh(inputCam.files && inputCam.files[0]); };
   inputTep.onchange = function () { docAnh(inputTep.files && inputTep.files[0]); };

    function ganCanhNoi(lan) {
      var dsNut = document.querySelectorAll("button");
      var i, nutNoi = null;
      for (i = 0; i < dsNut.length; i++) {
        if (dsNut[i].offsetParent !== null &&
            (dsNut[i].textContent || "").indexOf("Nói") !== -1) {
          nutNoi = dsNut[i];
          break;
        }
      }
      if (nutNoi && nutNoi.parentElement) {
        var thanh = nutNoi.parentElement;
        thanh.appendChild(nutCam);
        thanh.appendChild(nutTep);
        thanh.appendChild(inputCam);
        thanh.appendChild(inputTep);
        thanh.appendChild(trangThai);
        return;
      }
      if (lan < 12) {
        setTimeout(function () { ganCanhNoi(lan + 1); }, 250);
      }
    }
    ganCanhNoi(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiTao);
  } else {
    khoiTao();
  }
})();
