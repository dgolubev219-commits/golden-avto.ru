(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('[data-mail]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [...data.entries()].map(([key, value]) => `${key}: ${value}`).join('\n');
    const subject = encodeURIComponent('Заявка с сайта GoldenAuto');
    window.location.href = `mailto:golden-auto@mail.ru?subject=${subject}&body=${encodeURIComponent(lines)}`;
  }));
  document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', event => {
    if (window.matchMedia('(max-width: 760px)').matches) return;
    event.preventDefault();
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = '<button aria-label="Закрыть">×</button><img alt="Увеличенное фото">';
    overlay.querySelector('img').src = link.href;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  }));
})();
