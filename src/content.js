/**
 * Centralized portfolio copy, credits, experience, and media manifest.
 * Swap clip URLs and posters here once showreel.mp4 clips are exported.
 */
export const siteContent = {
  meta: {
    brandName: 'Muhammed Shan',
    fullName: 'Muhammed Shan K S',
    nickname: 'Shanu',
    role: 'VFX Compositor',
    location: 'DNEG, Bengaluru',
    origin: 'Kerala, India',
    email: 'shanu.shanu009@gmail.com',
    linkedin: 'https://linkedin.com/in/mohammed-shan-ks-936a1417b',
    youtubeUrl: 'https://youtu.be/xqC0WvVFQE8',
    youtubeId: 'xqC0WvVFQE8',
  },

  header: {
    menuLabel: 'MENU',
    closeLabel: 'CLOSE',
    brand: 'Muhammed Shan',
    ctaLabel: 'HIRE ME',
    ctaHref: '#contact',
  },

  navigation: [
    { label: 'Showreel', href: '#showreel', number: '01' },
    { label: 'Frames', href: '#frames', number: '02' },
    { label: 'Credits', href: '#credits', number: '03' },
    { label: 'Experience', href: '#experience', number: '04' },
    { label: 'Toolkit', href: '#toolkit', number: '05' },
    { label: 'Contact', href: '#contact', number: '06' },
  ],

  hero: {
    prefix: 'Every layer',
    suffixItalic: 'invisible.',
    captionRole: 'VFX COMPOSITOR',
    captionStudio: 'DNEG, BENGALURU',
    cycleIntervalMs: 4200,
    /**
     * Horizontal 16:9 rapid-cut montage compiled from all 5 cropped showreel shots.
     */
    clips: [
      {
        id: '01',
        number: '01',
        portrait: {
          mp4: '/media/hero-montage.mp4',
          webm: '/media/hero-montage.webm',
          poster: '/media/hero-montage.webp',
        },
        wide: {
          mp4: '/media/hero-montage.mp4',
          webm: '/media/hero-montage.webm',
          poster: '/media/hero-montage.webp',
        },
        placeholder: {
          slate: '#1c2129',
          glow: 'rgba(147, 59, 45, 0.42)',
          accent: 'rgba(241, 236, 227, 0.08)',
          plateNote: 'PLATE 01 · STANDBY',
        },
      },
    ],
  },

  about: {
    heading: 'GET TO KNOW ME',
    portrait: '/media/portrait.webp',
    portraitAlt: 'Muhammed Shan K S — VFX Compositor',
    linkLabel: 'Watch the showreel',
    linkHref: '#showreel',
    columns: [
      {
        icon: 'user',
        title: 'WHO AM I?',
        body: "I'm Muhammed Shan K S (Shanu), a VFX compositor with 8+ years across film, series and commercials—working closely with directors, editors and fellow artists.",
      },
      {
        icon: 'screen',
        title: 'WHAT DO I DO?',
        body: 'I bring many layers of picture together until they read as one shot—matching colour, light, keying, tracking and detail so the work disappears into the story.',
      },
      {
        icon: 'gears',
        title: 'HOW DO I DO IT?',
        body: 'Using Nuke, Silhouette, Mocha, Cinema 4D, Blender and After Effects, I pair technical problem-solving with careful note-taking to deliver on deadline.',
      },
      {
        icon: 'pin',
        title: 'WHERE AM I?',
        body: "Kerala-born and experienced across studios in Thrissur, Ernakulam, Pune and Bengaluru, I'm currently working as a Compositor at DNEG in Bengaluru.",
      },
    ],
  },

  showreel: {
    eyebrow: 'SHOWREEL',
    headingPrefix: 'Selected compositing',
    headingItalic: 'reel.',
    playLabel: 'PLAY REEL',
    durationNote: 'YOUTUBE · HD',
    poster: '/media/showreel-poster.webp',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xqC0WvVFQE8?autoplay=1&rel=0',
  },

  reelFrames: {
    eyebrow: 'SHOT BREAKDOWN',
    headingPrefix: 'Plate to',
    headingItalic: 'final.',
    dragHint: 'DRAG TO COMPARE',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    items: [
      {
        number: '01',
        beforeImg: '/media/bd-01-before.webp',
        afterImg: '/media/bd-01-after.webp',
        initialSplit: 48,
      },
      {
        number: '02',
        beforeImg: '/media/bd-02-before.webp',
        afterImg: '/media/bd-02-after.webp',
        initialSplit: 50,
      },
      {
        number: '03',
        beforeImg: '/media/bd-03-before.webp',
        afterImg: '/media/bd-03-after.webp',
        initialSplit: 52,
      },
      {
        number: '04',
        beforeImg: '/media/bd-04-before.webp',
        afterImg: '/media/bd-04-after.webp',
        initialSplit: 50,
      },
    ],
  },

  credits: {
    eyebrow: 'SELECTED CREDITS',
    items: [
      { title: 'Dhurandhar: The Revenge', meta: '2026' },
      { title: 'Brazil 70: The Third Star', meta: '2026' },
      { title: 'Ant-Man and the Wasp: Quantumania', meta: '2023' },
      { title: 'The Little Mermaid', meta: '2023' },
      { title: 'One Hundred Years of Solitude', meta: 'Series' },
      { title: 'NASCAR', meta: 'Advertising' },
      { title: 'Marks & Spencer', meta: 'Advertising' },
      { title: 'Toyota Corolla GT', meta: 'Advertising' },
      { title: 'Carlsberg', meta: 'Advertising' },
    ],
  },

  experience: {
    eyebrow: 'EXPERIENCE',
    headingPrefix: 'Studios &',
    headingItalic: 'roles.',
    rows: [
      { role: 'Compositor', studio: 'DNEG, Bengaluru', period: 'Sep 2026 – Present' },
      { role: 'Compositor', studio: 'Philm CGI, Pune', period: 'Feb 2026 – Aug 2026' },
      { role: 'Compositor', studio: 'Round Media Entertainments, Thrissur', period: 'Jan 2024 – Jan 2026' },
      { role: 'Compositor', studio: 'The Mill, Bengaluru', period: 'Aug 2022 – Dec 2023' },
      { role: 'Junior Compositor', studio: 'Round Media Entertainments, Thrissur', period: 'Jun 2020 – Jul 2022' },
      { role: 'Junior Compositor', studio: 'Digital Turbo Media, Ernakulam', period: 'Nov 2019 – May 2020' },
      { role: 'Trainee Compositor', studio: 'Infoprism, Koratty, Thrissur', period: 'May 2018 – Oct 2019' },
    ],
  },

  toolkit: {
    eyebrow: 'TOOLKIT & BACKGROUND',
    groups: [
      {
        title: 'Software',
        items: ['Nuke', 'Silhouette', 'Mocha', 'Cinema 4D', 'Blender', 'After Effects'],
      },
      {
        title: 'Expertise',
        items: [
          'Advanced compositing',
          'Element integration',
          'Colour correction',
          'Technical problem-solving',
          'Collaboration with directors and editors',
        ],
      },
      {
        title: 'Education',
        items: [
          'Professional Diploma in Multimedia Animation, Smart College, Thrissur (2017)',
          'Diploma in CCNA, Lark Institution, Ernakulam (2014)',
        ],
      },
      {
        title: 'Languages',
        items: ['English', 'Malayalam', 'Hindi', 'Tamil'],
      },
    ],
  },

  contact: {
    eyebrow: 'AVAILABLE FOR FILM, SERIES & COMMERCIALS',
    headingPrefix: 'Your next shot is',
    headingItalic: 'waiting.',
    emailLabel: 'shanu.shanu009@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/mohammed-shan-ks-936a1417b' },
      { label: 'YouTube', href: 'https://youtu.be/xqC0WvVFQE8' },
    ],
    footerLeft: 'Muhammed Shan K S · VFX Compositor',
    footerRight: 'Kerala-born · Bengaluru',
  },
};
