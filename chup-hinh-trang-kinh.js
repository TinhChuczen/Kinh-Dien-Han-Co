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
    if (document.getElementById("khung-chup-kinh")) { return; }

    var hop = document.createElement("div");
    hop.id = "khung-chup-kinh";
    hop.style.cssText =
      "max-width:960px;margin:12px auto;background:#fffaf0;" +
      "border:1px solid #d9b86c;border-radius:12px;padding:12px;" +
      "font-family:sans-serif;color:#2c2214;";

    var tieuDe = document.createElement("div");
    tieuDe.textContent = "Chụp trang kinh lấy chữ rồi dịch";
    tieuDe.style.cssText = "font-weight:700;font-size:16px;margin-bottom:8px;";

    var hang = document.createElement("div");
    hang.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;";

    var selChu = document.createElement("select");
    selChu.style.cssText =
      "font-size:15px;padding:7px 8px;border:1px solid #cbb279;" +
      "border-radius:8px;background:#fff;";
    var loaiChu = [
      ["Chữ Hán phồn thể + Việt", "chi_tra+vie"],
      ["Chữ Hán giản thể + Việt", "chi_sim+vie"],
      ["Chỉ tiếng Việt", "vie"],
      ["Pāli / Anh (chữ Latinh)", "eng"]
    ];
    var i, opt;
    for (i = 0; i < loaiChu.length; i++) {
      opt = document.createElement("option");
      opt.value = loaiChu[i][1];
      opt.textContent = loaiChu[i][0];
      selChu.appendChild(opt);
    }

    var chonAnh = document.createElement("input");
    chonAnh.type = "file";
    chonAnh.accept = "image/*";
    chonAnh.setAttribute("capture", "environment");

    var trangThai = document.createElement("div");
    trangThai.style.cssText = "font-size:14px;color:#6e4b1f;margin-bottom:8px;";
    trangThai.textContent = "Chụp sát 1–2 dòng chữ rõ, đủ sáng để máy cũ đỡ đơ.";

    var oChu = document.createElement("textarea");
    oChu.rows = 3;
    oChu.placeholder = "Chữ đọc từ ảnh sẽ hiện ở đây để bạn sửa lại nếu sai...";
    oChu.style.cssText =
      "width:100%;box-sizing:border-box;font-size:16px;padding:8px 10px;" +
      "border:1px solid #cbb279;border-radius:8px;background:#fff;margin-bottom:8px;";

    var nutDay = document.createElement("button");
    nutDay.type = "button";
    nutDay.textContent = "Đưa xuống khung dịch";
    nutDay.style.cssText =
      "font-size:15px;font-weight:700;padding:8px 14px;border:0;" +
      "border-radius:8px;background:#c97a2b;color:#fff;cursor:pointer;";

    chonAnh.onchange = function () {
      var file = chonAnh.files && chonAnh.files[0];
      if (!file) { return; }
      trangThai.textContent = "Đang tải bộ đọc chữ (lần đầu hơi chậm)...";
      napTesseract(function () {
        trangThai.textContent = "Đang đọc chữ trong ảnh...";
        window.Tesseract.recognize(file, selChu.value).then(function (res) {
          var text = (res && res.data && res.data.text) ? res.data.text : "";
          text = text.replace(/^\s+|\s+$/g, "");
          oChu.value = text;
          trangThai.textContent = text
            ? "Đã lấy chữ. Sửa nhanh nếu sai rồi bấm Đưa xuống khung dịch."
            : "Không thấy chữ rõ. Chụp gần hơn và đủ sáng.";
        }).catch(function () {
          trangThai.textContent = "Đọc ảnh không thành công. Thử ảnh nhỏ hoặc rõ hơn.";
        });
      }, function (msg) {
        trangThai.textContent = msg;
      });
    };

    nutDay.onclick = function () {
      var sach = (oChu.value || "").replace(/^\s+|\s+$/g, "");
      if (!sach) {
        trangThai.textContent = "Chưa có chữ để đưa xuống.";
        return;
      }
      var oDich = document.getElementById("o-dich-9-ngu");
      if (!oDich) {
        trangThai.textContent = "Chưa thấy khung Dịch 9 ngữ trên trang.";
        return;
      }
      oDich.value = sach;
      var khung = document.getElementById("khung-dich-9-ngu");
      var dsNut = khung ? khung.querySelectorAll("button") : [];
      var k;
      for (k = 0; k < dsNut.length; k++) {
        if ((dsNut[k].textContent || "").indexOf("Dịch") !== -1) {
          dsNut[k].click();
          break;
        }
      }
      if (khung && khung.scrollIntoView) { khung.scrollIntoView(); }
    };

    hang.appendChild(selChu);
    hang.appendChild(chonAnh);
    hop.appendChild(tieuDe);
    hop.appendChild(hang);
    hop.appendChild(trangThai);
    hop.appendChild(oChu);
    hop.appendChild(nutDay);

    var khungDich = document.getElementById("khung-dich-9-ngu");
    if (khungDich && khungDich.parentElement) {
      khungDich.parentElement.insertBefore(hop, khungDich);
    } else {
      document.body.appendChild(hop);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiTao);
  } else {
    khoiTao();
  }
})();

