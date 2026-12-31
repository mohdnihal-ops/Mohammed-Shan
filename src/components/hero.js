import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function buildSlideMedia(clip) {
  const media = clip.wide;

  if (media?.mp4 || media?.webm) {
    const sources = [
      media.webm ? `<source src="${media.webm}" type="video/webm" />` : '',
      media.mp4 ? `<source src="${media.mp4}" type="video/mp4" />` : '',
    ]
      .filter(Boolean)
      .join('');

    return `
      <video
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        ${media.poster ? `poster="${media.poster}"` : ''}
        data-hero-video
      >
        ${sources}
      </video>
    `;
  }

  if (media?.poster) {
    return `<img src="${media.poster}" alt="" loading="eager" decoding="async" />`;
  }

  return '';
}

function renderSkewWords(text, startIndex) {
  return text
    .trim()
    .split(/\s+/)
    .map(
      (word, offset) =>
        `<span class="hero-word-mask"><span class="hero-word-scroll" data-hero-word-scroll><span class="hero-word-skew" style="--word-i: ${startIndex + offset}">${word}</span></span></span>`
    )
    .join(' ');
}

export function renderHero(content) {
  const { hero } = content;
  const prefixWords = hero.prefix.trim().split(/\s+/).length;

  const slidesHtml = hero.clips
    .map(
      (clip, index) => `
        <div class="hero-slide ${index === 0 ? 'is-active' : ''}" data-slide-index="${index}">
          ${buildSlideMedia(clip)}
        </div>`
    )
    .join('');

  return `
    <section id="top" class="hero-track" aria-label="Introduction">
      <div class="hero-stage">
        <div class="hero-cinema-frame" data-hero-frame>
          <div class="hero-clip-layer" data-hero-clips>
            ${slidesHtml}
          </div>
          <div class="hero-scrim" data-hero-scrim aria-hidden="true"></div>
        </div>

        <div class="hero-overlay" data-hero-overlay>
          <h1 class="hero-headline">
            <span class="hero-headline__line">${renderSkewWords(hero.prefix, 0)}</span>
            <span class="hero-headline__line">${renderSkewWords(hero.suffixItalic, prefixWords)}</span>
          </h1>

          <div class="hero-actions">
            <a href="#showreel" class="hero-btn hero-btn--primary">
              <span class="hero-btn__play" aria-hidden="true"></span>
              <span>Watch Showreel</span>
            </a>
            <a href="#credits" class="hero-btn hero-btn--glass">
              <span>Selected Credits</span>
            </a>
          </div>
        </div>

        <div class="hero-scroll-cue label-type" data-hero-scroll-cue aria-hidden="true">
          <div class="hero-scroll-cue__inner">
            <span>SCROLL</span>
            <span class="hero-scroll-cue__line"></span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initHero(content) {
  const track = document.querySelector('.hero-track');
  const stage = document.querySelector('.hero-stage');
  const frame = document.querySelector('[data-hero-frame]');
  const overlay = document.querySelector('[data-hero-overlay]');
  const scrollCue = document.querySelector('[data-hero-scroll-cue]');
  const skewScrollWords = Array.from(stage?.querySelectorAll('[data-hero-word-scroll]') || []);

  if (!track || !stage || !frame) return;

  const slides = Array.from(stage.querySelectorAll('.hero-slide'));
  const clips = content.hero.clips;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeIndex = 0;
  let cycleTimer = null;

  const syncSlidePlayback = (index) => {
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      const video = slide.querySelector('video');
      if (video) {
        if (active && !reducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    });
  };

  syncSlidePlayback(0);

  if (!reducedMotion && clips.length > 1) {
    cycleTimer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % clips.length;
      syncSlidePlayback(activeIndex);
    }, content.hero.cycleIntervalMs);
  }

  if (reducedMotion) {
    return () => {
      if (cycleTimer) window.clearInterval(cycleTimer);
    };
  }

  const aboutSection = document.getElementById('about');
  const aboutContent = aboutSection?.querySelector('.about-section');
  const aboutGrid = aboutSection?.querySelector('.cream-grid-lines');
  const aboutPortrait = aboutSection?.querySelector('.about-portrait');
  const aboutCols = aboutSection ? Array.from(aboutSection.querySelectorAll('.about-col')) : [];

  // Scroll choreography:
  // 1) Hero text animates away while video holds full-bleed
  // 2) Full-bleed Hero stage (z-index 3) dissolves cleanly out over #F5F5F7 as About fades in
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        stage.style.pointerEvents = self.progress > 0.55 ? 'none' : 'auto';
      },
    },
  });

  if (skewScrollWords.length) {
    tl.to(
      skewScrollWords,
      {
        yPercent: -115,
        skewY: -6,
        skewX: 6,
        opacity: 0,
        stagger: 0.06,
        ease: 'power2.inOut',
        duration: 0.34,
      },
      0
    );
  }

  tl.to(
    overlay,
    {
      opacity: 0,
      y: -44,
      scale: 0.95,
      filter: 'blur(6px)',
      ease: 'power2.inOut',
      duration: 0.42,
    },
    0.06
  ).to(
    scrollCue,
    {
      opacity: 0,
      y: 12,
      ease: 'power2.inOut',
      duration: 0.25,
    },
    0
  );

  if (aboutSection) {
    tl.to(
      stage,
      {
        opacity: 0,
        ease: 'power1.inOut',
        duration: 0.58,
      },
      0.36
    );

    if (aboutContent) {
      tl.fromTo(
        aboutContent,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          duration: 0.54,
        },
        0.44
      );
    }

    if (aboutGrid) {
      tl.fromTo(
        aboutGrid,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'power1.inOut',
          duration: 0.5,
        },
        0.46
      );
    }

    if (aboutPortrait) {
      tl.fromTo(
        aboutPortrait,
        { scale: 0.9 },
        {
          scale: 1,
          ease: 'power2.out',
          duration: 0.52,
        },
        0.46
      );
    }

    if (aboutCols.length) {
      tl.fromTo(
        aboutCols,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.035,
          ease: 'power2.out',
          duration: 0.45,
        },
        0.54
      );
    }
  }

  return () => {
    if (cycleTimer) window.clearInterval(cycleTimer);
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
