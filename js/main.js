/* ============================================================
   main.js
   1. モバイルのバーガーメニュー開閉
   2. Works のカテゴリフィルター
   ============================================================ */

/* ---- 1. バーガーメニュー ----
   .nav に .open を付け外しするだけ。表示切替は CSS 側（880px以下）が担当。 */
(function () {
  const nav = document.querySelector('.nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (!nav || !burger || !menu) return;

  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };

  burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));

  // メニュー内のリンクを踏んだら閉じる（同一ページ内アンカーなので手動で閉じる必要がある）
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // 外側クリック / Esc で閉じる
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // PC幅に戻したときに開きっぱなしの状態を残さない
  window.matchMedia('(min-width:881px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
})();

/* ---- 2. Works のカテゴリフィルター ----
   data-f（ボタン）と data-cat（カード）を突き合わせて表示切替。 */
(function () {
  const fbar = document.getElementById('filters');
  if (!fbar) return;
  const cards = [...document.querySelectorAll('#grid .card')];

  fbar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    fbar.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const f = btn.dataset.f;
    cards.forEach((c) => {
      c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
    });
  });
})();
