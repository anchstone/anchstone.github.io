/* ============================================================
   main.js — Works のカテゴリフィルター
   data-f（ボタン）と data-cat（カード）を突き合わせて表示切替。
   ============================================================ */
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
