document.addEventListener("DOMContentLoaded", () => {
  // 設定
  const scrollLinks = document.querySelectorAll(".scroll-link");
  const nav = document.getElementById('navArea');
  const btn = document.querySelector('.toggle_btn');
  const mask = document.getElementById('mask');
  const closeMenu = document.querySelectorAll('.close-menu');
  const open = 'open'; // クラス名

  // スムーズスクロール
  function scrollToElement(targetEl) {
    const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });
  }

  // スクロールリンクのイベント設定
  scrollLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // ページ内リンク以外は通常遷移
      if (!href || !href.startsWith("#")) return;

      e.preventDefault();

      const targetEl = document.querySelector(href);

      if (targetEl) {
        // メニューを閉じる
        nav.classList.remove(open);
        btn.classList.remove('active');

        // メニューを閉じた後にスクロール
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const targetPosition =
              targetEl.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
              top: targetPosition,
              behavior: "smooth"
            });
          });
        });
      }
    });
  });

  // メニューの開閉
  function toggleMenu() {
    nav.classList.toggle(open);
    btn.classList.toggle('active');
  }

  // toggle_btn のクリックでメニューを開閉
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMenu();
  });

  // mask クリックでメニューを閉じる
  mask.addEventListener('click', () => {
    nav.classList.remove(open);
    btn.classList.remove('active');
  });

  // close-menu クリックでメニューを閉じる
  closeMenu.forEach(close => {
    close.addEventListener('click', () => {
      nav.classList.remove(open);
      btn.classList.remove('active');
    });
  });
});