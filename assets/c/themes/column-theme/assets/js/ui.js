(function () {
  // ピックアップ：横スライド（左右ボタン＋ドット）
  document.querySelectorAll(".pickup").forEach(function (box) {
    var track = box.querySelector(".pickup-track");
    if (!track) return;
    var prev = document.createElement("button"), next = document.createElement("button");
    prev.className = "pk-btn pk-prev"; prev.type = "button"; prev.setAttribute("aria-label", "前へ");
    next.className = "pk-btn pk-next"; next.type = "button"; next.setAttribute("aria-label", "次へ");
    box.appendChild(prev); box.appendChild(next);
    var step = function () { var c = track.querySelector("li"); return c ? c.getBoundingClientRect().width + 16 : 300; };
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    var items = track.querySelectorAll(":scope > li"), dots = document.createElement("div");
    dots.className = "pk-dots";
    items.forEach(function (_, i) {
      var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", (i + 1) + "番目");
      d.addEventListener("click", function () { track.scrollTo({ left: i * step(), behavior: "smooth" }); });
      dots.appendChild(d);
    });
    box.appendChild(dots);
    var mark = function () { var i = Math.round(track.scrollLeft / step()); dots.querySelectorAll("button").forEach(function (d, k) { d.classList.toggle("is-active", k === i); }); };
    track.addEventListener("scroll", function () { window.requestAnimationFrame(mark); }); mark();
  });

  // 新着記事／人気記事のタブ
  document.querySelectorAll(".list-tabs").forEach(function (tabs) {
    var wrap = tabs.parentElement;
    var show = function (name) {
      tabs.querySelectorAll("button").forEach(function (b) { var on = b.getAttribute("data-tab") === name; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
      wrap.querySelectorAll(".tab-panel").forEach(function (p) { p.hidden = !p.classList.contains("tab-" + name); });
    };
    tabs.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-tab")); }); });
    show("new");
  });

  // ページ上部へ（少しスクロールしてから表示）
  var tops = document.querySelectorAll(".page-top");
  var toggleTop = function () { tops.forEach(function (a) { a.classList.toggle("is-visible", window.scrollY > 400); }); };
  window.addEventListener("scroll", toggleTop, { passive: true }); toggleTop();
  tops.forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  });
})();
