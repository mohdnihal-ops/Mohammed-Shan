export function renderHeader(content) {
  const { header, navigation, meta } = content;

  const navLinksHtml = navigation
    .map(
      (item) => `
        <a class="menu-overlay__link" href="${item.href}" data-menu-link>
          <span class="label-type menu-overlay__num">${item.number}</span>
          <span>${item.label}</span>
        </a>`
    )
    .join('');

  return `
    <header class="site-header" role="banner">
      <button
        type="button"
        class="label-type site-header__menu"
        aria-expanded="false"
        aria-controls="site-menu-overlay"
        data-menu-open
      >
        ${header.menuLabel}
      </button>

      <a href="#top" class="site-header__brand" aria-label="${meta.fullName} — Home">
        ${header.brand}
      </a>

      <span aria-hidden="true"></span>
    </header>

    <div
      id="site-menu-overlay"
      class="menu-overlay surface-dark"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden="true"
    >
      <div class="film-grain" aria-hidden="true"></div>

      <div class="menu-overlay__top">
        <button
          type="button"
          class="label-type menu-overlay__close"
          data-menu-close
        >
          ${header.closeLabel}
        </button>
        <span class="menu-overlay__brand">${header.brand}</span>
        <span aria-hidden="true"></span>
      </div>

      <nav class="menu-overlay__nav" aria-label="Primary">
        ${navLinksHtml}
      </nav>

      <div class="menu-overlay__footer label-type">
        <span>${meta.role} · ${meta.location}</span>
        <a href="mailto:${meta.email}">${meta.email}</a>
      </div>
    </div>
  `;
}

export function initHeader({ getLenis }) {
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const overlay = document.getElementById('site-menu-overlay');
  if (!openBtn || !closeBtn || !overlay) return;

  const menuLinks = overlay.querySelectorAll('[data-menu-link]');

  const setOpen = (isOpen, { restoreFocus = true } = {}) => {
    overlay.classList.toggle('is-open', isOpen);
    overlay.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    const lenis = getLenis?.();
    if (isOpen) {
      lenis?.stop();
      closeBtn.focus({ preventScroll: true });
    } else {
      lenis?.start();
      if (restoreFocus) {
        openBtn.focus({ preventScroll: true });
      }
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false, { restoreFocus: false });
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}
