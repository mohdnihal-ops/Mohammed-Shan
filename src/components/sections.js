function renderCreamGridLines() {
  return `
    <div class="cream-grid-lines" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
}

function renderAboutIcon(kind) {
  switch (kind) {
    case 'user':
      return `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="12" r="5.5"/><path d="M7.5 30c1.6-5.2 5.4-8 10.5-8s8.9 2.8 10.5 8"/></svg>`;
    case 'screen':
      return `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="7" width="27" height="18" rx="1.5"/><path d="M8.5 11h19v10h-19z"/><path d="M13 29h10M18 25v4"/></svg>`;
    case 'gears':
      return `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="14.5" cy="20.5" r="3.5"/><path d="M14.5 13.5v2M14.5 25.5v2M7.5 20.5h2M19.5 20.5h2M9.6 15.6l1.4 1.4M18 24l1.4 1.4M19.4 15.6L18 17M11 24l-1.4 1.4"/><circle cx="24.5" cy="12.5" r="2.2"/><path d="M24.5 7.8v1.4M24.5 15.8v1.4M19.8 12.5h1.4M27.8 12.5h1.4M21.2 9.2l1 1M26.8 14.8l1 1M27.8 9.2l-1 1M22.2 14.8l-1 1"/></svg>`;
    case 'pin':
    default:
      return `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 31s9-8.8 9-16a9 9 0 1 0-18 0c0 7.2 9 16 9 16z"/><circle cx="18" cy="15" r="3.2"/></svg>`;
  }
}

export function renderAbout(content) {
  const { about } = content;
  const colsHtml = about.columns
    .map(
      (col) => `
        <article class="about-col" data-reveal-item>
          <div class="about-col__icon">${renderAboutIcon(col.icon)}</div>
          <h3 class="about-col__title">${col.title}</h3>
          <p class="about-col__body">${col.body}</p>
        </article>`
    )
    .join('');

  return `
    <section id="about" class="surface-cream" aria-labelledby="about-heading">
      ${renderCreamGridLines()}
      <div class="section-inner about-section">
        <div class="about-header">
          <h2 id="about-heading" class="about-title" data-reveal-line>
            ${about.heading}
          </h2>
          <span class="about-rule" aria-hidden="true"></span>
        </div>

        <div class="about-portrait-wrap">
          <div class="about-portrait" data-scale-reveal>
            <img src="${about.portrait}" alt="${about.portraitAlt}" loading="lazy" decoding="async" />
          </div>
        </div>

        <div class="about-columns" data-reveal-group>
          ${colsHtml}
        </div>

        <div class="about-cta">
          <a href="${about.linkHref}" class="editorial-link">${about.linkLabel}</a>
        </div>
      </div>
    </section>
  `;
}

export function renderShowreel(content) {
  const { showreel } = content;
  const posterMedia = showreel.poster
    ? `<img src="${showreel.poster}" alt="Showreel frame" class="showreel-poster__img" data-scale-reveal />`
    : '';

  return `
    <section id="showreel" class="surface-dark surface-dark--elevated" aria-labelledby="showreel-heading">
      <div class="film-grain" aria-hidden="true"></div>
      <div class="section-inner">
        <div class="showreel-header">
          <div>
            <span class="label-type section-eyebrow">${showreel.eyebrow}</span>
            <h2 id="showreel-heading" class="display-type section-heading" data-reveal-line>
              ${showreel.headingPrefix} <em>${showreel.headingItalic}</em>
            </h2>
          </div>
        </div>

        <div class="showreel-stage-wrap">
          <div class="showreel-stage" data-showreel-stage data-embed-url="${showreel.embedUrl}">
            <div class="showreel-poster" data-showreel-poster>
              ${posterMedia}
              <div class="showreel-poster__frame">
                <button
                  type="button"
                  class="showreel-play"
                  aria-label="Play Muhammed Shan VFX Showreel"
                  data-showreel-play
                >
                  <span class="showreel-play__icon" aria-hidden="true"></span>
                  <span class="showreel-play__text">PLAY</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderBreakdownCard(item, labels) {
  const split = item.initialSplit ?? 50;
  return `
    <article class="breakdown-card" style="--wipe: ${split}%" data-breakdown data-reveal-item>
      <div
        class="breakdown-viewport"
        data-breakdown-viewport
        role="slider"
        tabindex="0"
        aria-label="Shot ${item.number} before and after compositing comparison"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${split}"
      >
        <img
          class="breakdown-img breakdown-img--after"
          src="${item.afterImg}"
          alt="Shot ${item.number} after compositing"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <img
          class="breakdown-img breakdown-img--before"
          src="${item.beforeImg}"
          alt="Shot ${item.number} before raw plate"
          loading="lazy"
          decoding="async"
          draggable="false"
        />

        <span class="breakdown-badge breakdown-badge--before">${labels.beforeLabel}</span>
        <span class="breakdown-badge breakdown-badge--after">${labels.afterLabel}</span>

        <div class="breakdown-divider" aria-hidden="true">
          <div class="breakdown-handle">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>

      <div class="breakdown-controls">
        <div
          class="breakdown-track"
          data-breakdown-track
          aria-hidden="true"
        >
          <div class="breakdown-track__fill"></div>
          <div class="breakdown-track__knob">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderReelFrames(content) {
  const { reelFrames } = content;
  const cardsHtml = reelFrames.items.map((item) => renderBreakdownCard(item, reelFrames)).join('');

  return `
    <section id="frames" class="surface-dark surface-dark--breakdown" aria-labelledby="frames-heading">
      <div class="film-grain" aria-hidden="true"></div>
      <div class="section-inner breakdown-inner">
        <div class="breakdown-header">
          <div>
            <span class="label-type section-eyebrow">${reelFrames.eyebrow}</span>
            <h2 id="frames-heading" class="display-type section-heading" data-reveal-line>
              ${reelFrames.headingPrefix} <em>${reelFrames.headingItalic}</em>
            </h2>
          </div>
          <span class="label-type breakdown-hint">${reelFrames.dragHint}</span>
        </div>

        <div class="breakdown-grid" data-reveal-group>
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderCredits(content) {
  const { credits } = content;
  const rowsHtml = credits.items
    .map(
      (item) => `
        <li class="credits-row" data-reveal-item>
          <p class="credits-row__title">${item.title}</p>
          <span class="label-type credits-row__meta">${item.meta}</span>
        </li>`
    )
    .join('');

  return `
    <section id="credits" class="surface-dark" aria-labelledby="credits-heading">
      <div class="film-grain" aria-hidden="true"></div>
      <div class="section-inner">
        <h2 id="credits-heading" class="label-type section-eyebrow">${credits.eyebrow}</h2>
        <ul class="credits-list" data-reveal-group>
          ${rowsHtml}
        </ul>
      </div>
    </section>
  `;
}

export function renderExperienceAndToolkit(content) {
  const { experience, toolkit } = content;

  const experienceRowsHtml = experience.rows
    .map(
      (row) => `
        <div class="experience-row" role="row" data-reveal-item>
          <div class="experience-role" role="cell">${row.role}</div>
          <div class="experience-studio" role="cell">${row.studio}</div>
          <div class="experience-period label-type" role="cell">${row.period}</div>
        </div>`
    )
    .join('');

  const toolkitGroupsHtml = toolkit.groups
    .map(
      (group) => `
        <div class="toolkit-col" data-reveal-item>
          <h3 class="label-type toolkit-col__title">${group.title}</h3>
          <ul class="toolkit-list">
            ${group.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>`
    )
    .join('');

  return `
    <section id="experience" class="surface-cream" aria-labelledby="experience-heading">
      ${renderCreamGridLines()}
      <div class="section-inner">
        <div class="experience-header">
          <span class="label-type section-eyebrow">${experience.eyebrow}</span>
          <h2 id="experience-heading" class="display-type section-heading" data-reveal-line>
            ${experience.headingPrefix} <em>${experience.headingItalic}</em>
          </h2>
        </div>

        <div class="experience-table" role="table" aria-label="Work experience" data-reveal-group>
          <div class="experience-row experience-row--head label-type" role="row">
            <div role="columnheader">Role</div>
            <div role="columnheader">Studio</div>
            <div class="experience-period" role="columnheader">Period</div>
          </div>
          ${experienceRowsHtml}
        </div>

        <div id="toolkit" class="toolkit-divider section-inner--compact-top" aria-labelledby="toolkit-heading">
          <h2 id="toolkit-heading" class="label-type section-eyebrow">${toolkit.eyebrow}</h2>
          <div class="toolkit-grid" data-reveal-group>
            ${toolkitGroupsHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderContact(content) {
  const { contact, meta } = content;
  const socialLinksHtml = contact.links
    .map(
      (link) => `
        <a
          href="${link.href}"
          target="_blank"
          rel="noopener noreferrer"
          class="label-type contact-social"
        >
          ${link.label}
        </a>`
    )
    .join('');

  return `
    <section id="contact" class="surface-dark surface-dark--ember-strong" aria-labelledby="contact-heading">
      <div class="film-grain" aria-hidden="true"></div>
      <div class="contact-inner">
        <div class="contact-main">
          <span class="label-type section-eyebrow">${contact.eyebrow}</span>
          <h2 id="contact-heading" class="display-type contact-heading" data-reveal-line>
            ${contact.headingPrefix} <em>${contact.headingItalic}</em>
          </h2>
          <div class="contact-actions">
            <a href="mailto:${meta.email}" class="label-type contact-email-btn">
              ${contact.emailLabel}
            </a>
            <div class="contact-links">
              ${socialLinksHtml}
            </div>
          </div>
        </div>

        <footer class="site-footer label-type">
          <span>${contact.footerLeft}</span>
          <span>${contact.footerRight}</span>
        </footer>
      </div>
    </section>
  `;
}

export function initShowreel() {
  const stage = document.querySelector('[data-showreel-stage]');
  const playBtn = document.querySelector('[data-showreel-play]');
  if (!stage || !playBtn) return;

  playBtn.addEventListener('click', () => {
    const embedUrl = stage.dataset.embedUrl;
    if (!embedUrl) return;

    const iframe = document.createElement('iframe');
    iframe.className = 'showreel-embed';
    iframe.src = embedUrl;
    iframe.title = 'Muhammed Shan K S — VFX Showreel';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    stage.replaceChildren(iframe);
  });
}

export function initBreakdownSlider() {
  const cards = document.querySelectorAll('[data-breakdown]');
  if (!cards.length) return;

  cards.forEach((root) => {
    const viewport = root.querySelector('[data-breakdown-viewport]');
    const track = root.querySelector('[data-breakdown-track]');
    if (!viewport) return;

    let current = Number(viewport.getAttribute('aria-valuenow')) || 50;

    const setSplit = (pct) => {
      current = Math.max(0, Math.min(100, pct));
      root.style.setProperty('--wipe', `${current.toFixed(2)}%`);
      viewport.setAttribute('aria-valuenow', String(Math.round(current)));
    };

    const updateFromClientX = (clientX, targetEl) => {
      const rect = targetEl.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    };

    const bindDragSurface = (surfaceEl) => {
      if (!surfaceEl) return;
      let dragging = false;

      surfaceEl.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        dragging = true;
        surfaceEl.setPointerCapture(event.pointerId);
        root.classList.add('is-dragging');
        updateFromClientX(event.clientX, surfaceEl);
      });

      surfaceEl.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        updateFromClientX(event.clientX, surfaceEl);
      });

      const stopDrag = (event) => {
        if (!dragging) return;
        dragging = false;
        root.classList.remove('is-dragging');
        if (surfaceEl.hasPointerCapture(event.pointerId)) {
          surfaceEl.releasePointerCapture(event.pointerId);
        }
      };

      surfaceEl.addEventListener('pointerup', stopDrag);
      surfaceEl.addEventListener('pointercancel', stopDrag);
    };

    bindDragSurface(viewport);
    bindDragSurface(track);

    viewport.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setSplit(current - 4);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setSplit(current + 4);
      }
    });
  });
}
