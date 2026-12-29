// 共享轻量脚本：当前导航高亮与页脚年份
(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var path = window.location.pathname.replace(/\/+$/, '') || '/index.html';
  var file = path.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.nav-links a');
  links.forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('/').pop().split('#')[0] || 'index.html';
    if (href === file) a.setAttribute('aria-current', 'page');
  });
})();
