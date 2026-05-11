const hamburger = document.getElementById('js-hamburger');
const nav = document.getElementById('js-nav');

hamburger.addEventListener('click', function() {
  // 自身とメニューに is-active クラスを付与/削除
  hamburger.classList.toggle('is-active');
  nav.classList.toggle('is-active');
});