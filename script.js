/* =========================================================
   Meta Minds Primary School — Interactive Script & CMS Loader
   Loads ./content.json (with fallback content for file:// usage)
   ========================================================= */

const FALLBACK_CONTENT = {
  schoolName: 'Meta Minds',
  taglineShort: 'Primary School • Tirupati',
  announcement: {
    enabled: true,
    label: 'Admissions Open',
    text: 'Enrollments are now open for Nursery to Class 5 (Academic Year 2026–27) — Limited seats per class!',
    linkText: 'Apply Now',
    linkUrl: '#admissions',
  },
  hero: {
    badge: 'Nursery to Class 5 • State Board',
    heading: 'Meta Minds',
    tagline: 'Where Curious Little Minds Grow Bright, Confident & Happy.',
    subtext:
      'A warm, joyful, and safe new primary school in Tirupati blending strong State Board foundations with playful discovery and caring mentorship.',
    image: './images/hero-learning.jpg',
    imageAlt:
      'Smiling young children learning together with their teacher in a bright Meta Minds classroom',
    primaryButtonText: 'Apply for Admission',
    secondaryButtonText: 'Chat on WhatsApp',
    quickStats: [
      { title: 'Nursery – Class 5', subtitle: 'State Board Curriculum' },
      { title: '9:00 AM – 4:00 PM', subtitle: 'Monday to Saturday' },
      { title: 'Tirupati, AP', subtitle: 'Safe CCTV Campus' },
    ],
  },
  noticeBoard: {
    heading: 'Notice Board & Updates',
    subtitle:
      'Stay up to date with our latest school dates, campus tours, and admission announcements.',
    notices: [
      {
        date: '22 Dec 2026',
        category: 'Admissions',
        title: 'Admissions Open for 2026–27 Academic Year',
        description:
          'Applications are now open for Nursery, LKG, UKG, and Classes 1 to 5. Submit your interest online or visit our school office.',
      },
      {
        date: '05 Jan 2027',
        category: 'Event',
        title: 'Parent Campus Walk-Through & Open House',
        description:
          'Meet our caring teachers, explore the smart classrooms and play area, and learn about our daily routine between 10:00 AM and 1:00 PM.',
      },
      {
        date: '18 Jan 2027',
        category: 'Update',
        title: 'Founding Batch Early Inquiry Window',
        description:
          'Parents inquiring early receive priority scheduling for friendly student interactions and seat confirmation.',
      },
    ],
  },
  about: {
    eyebrow: 'About Meta Minds',
    heading: 'A Caring Beginning for Lifelong Learning',
    description:
      'Meta Minds is a newly established primary school in Tirupati created with one simple promise: every child deserves to feel safe, noticed, and excited to walk into school every morning.',
    secondParagraph:
      'Following the Andhra Pradesh State Board curriculum from Nursery through Class 5, we combine strong reading, writing, and numeracy foundations with storytelling, creative activities, hands-on smart learning, and everyday values.',
    curriculumBadge: 'Andhra Pradesh State Board • Activity-Rich Primary Learning',
    programs: [
      {
        title: 'Early Years',
        grades: 'Nursery, LKG & UKG',
        description:
          'Play-based phonics, early numbers, rhymes, motor skills, and gentle social confidence in a cozy, joyful setting.',
      },
      {
        title: 'Foundational Primary',
        grades: 'Classes 1 & 2',
        description:
          'Building fluent reading, expressive language, core mathematics, curiosity about nature, and happy classroom habits.',
      },
      {
        title: 'Upper Primary',
        grades: 'Classes 3, 4 & 5',
        description:
          'Strong State Board concepts across subjects, smart board visuals, creative projects, teamwork, and clear communication.',
      },
    ],
  },
  facilities: {
    heading: 'Facilities & Highlights',
    subtitle:
      'Thoughtfully designed spaces and caring people that help young learners thrive every day.',
    items: [
      {
        icon: 'cctv',
        title: 'CCTV-Monitored Campus',
        description:
          'Round-the-clock camera coverage across entry gates, corridors, and common zones for complete peace of mind.',
      },
      {
        icon: 'playground',
        title: 'Dedicated Play Area',
        description:
          'A clean, child-safe outdoor play zone that builds strength, balance, friendships, and joyful daily movement.',
      },
      {
        icon: 'teachers',
        title: 'Experienced & Caring Teachers',
        description:
          'Warm, patient educators who give personal attention and celebrate every small milestone your child achieves.',
      },
      {
        icon: 'smartboard',
        title: 'Smart Classrooms',
        description:
          'Interactive digital lessons paired with hands-on activities so State Board topics feel vivid and easy to remember.',
      },
      {
        icon: 'water',
        title: 'Safe Drinking Water',
        description:
          'Clean, purified RO drinking water available at child-friendly stations throughout the school day.',
      },
    ],
  },
  gallery: {
    heading: 'Campus & Activities Gallery',
    subtitle:
      'Take a peek inside our cheerful learning rooms, play spaces, and joyful school moments.',
    items: [
      {
        image: './images/gallery-classroom.jpg',
        caption: 'Bright & Cheerful Classrooms',
        alt: 'Sunlit primary school classroom with rounded wooden desks and colorful yellow and blue chairs',
      },
      {
        image: './images/gallery-play-area.jpg',
        caption: 'Safe Dedicated Play Area',
        alt: 'Safe outdoor school play area with soft green turf, slide, and swings under a shaded canopy',
      },
      {
        image: './images/gallery-art-activities.jpg',
        caption: 'Creative Art & Craft Activities',
        alt: 'Young children happily painting and crafting colorful art projects with their teacher',
      },
      {
        image: './images/gallery-smart-board.jpg',
        caption: 'Interactive Smart Board Learning',
        alt: 'Smiling teacher presenting colorful lessons on an interactive digital smart board to engaged students',
      },
      {
        image: './images/gallery-reading-corner.jpg',
        caption: 'Cozy Story & Reading Corner',
        alt: 'Warm reading corner with low bookshelves, picture books, soft cushions, and a circular rug',
      },
      {
        image: './images/gallery-campus.jpg',
        caption: 'Welcoming Tirupati Campus',
        alt: 'Exterior view of the clean Meta Minds school building with sunshine-yellow and sky-blue accents in Tirupati',
      },
    ],
  },
  timings: {
    days: 'Monday to Saturday',
    hours: '9:00 AM – 4:00 PM',
    officeHours: '9:00 AM – 3:30 PM (Monday to Saturday)',
    note: 'Closed on Sundays and declared State Government public holidays.',
  },
  admissions: {
    heading: 'Admissions & School Timings',
    subtitle:
      "Joining the Meta Minds family is simple, friendly, and transparent. Start your child's application online in under two minutes.",
    badge: 'Now Enrolling • Nursery to Class 5',
    ctaText: 'Fill Admission Google Form',
    steps: [
      {
        title: 'Submit Online Inquiry',
        description:
          'Click the button below to share basic student and parent details through our quick Google Form.',
      },
      {
        title: 'Campus Visit & Friendly Chat',
        description:
          'Our admissions team calls to invite you for a relaxed tour of our classrooms, play area, and facilities.',
      },
      {
        title: 'Confirm Enrollment',
        description:
          'Complete simple documentation and welcome your child to Meta Minds for an exciting year ahead.',
      },
    ],
    eligibilityNote:
      "Required documents at enrollment: Child's Birth Certificate, Aadhaar copy (if available), Passport-size photos, and previous school Transfer Certificate for Classes 1–5.",
  },
  contact: {
    heading: 'Contact & Location',
    subtitle:
      'Have a question about classes, admissions, or school timings? Call us, drop a message on WhatsApp, or visit our campus in Tirupati.',
    phoneDisplay: '+91 98765 43210',
    phoneHref: '+919876543210',
    whatsappNumber: '919876543210',
    whatsappMessage:
      'Hello Meta Minds! I would like to know more about admissions for Nursery to Class 5.',
    email: 'admissions@metamindsschool.example',
    formUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfExampleMetaMindsAdmissionForm/viewform',
    addressLine1: 'Plot No. 12, Near Main Road (Replace with Exact Landmark)',
    addressLine2: 'Tirupati, Andhra Pradesh 517501',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Tirupati,%20Andhra%20Pradesh,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Tirupati,+Andhra+Pradesh,+India',
  },
  footer: {
    summary:
      'A warm, joyful, and safe State Board primary school in Tirupati nurturing curious learners from Nursery to Class 5.',
    copyright: '© 2026 Meta Minds Primary School, Tirupati. All rights reserved.',
  },
};

const FACILITY_ICONS = {
  cctv: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"/><path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"/><path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"/><path d="M2 21v-4"/></svg>',
  playground: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><path d="M5 21V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12"/><path d="M2 21h20"/><path d="M9 14h6"/><path d="M9 10v11M15 10v11"/></svg>',
  teachers: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  smartboard: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 10l3 2 5-4"/></svg>',
  water: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  bus: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
};

const FACILITY_ACCENTS = [
  'accent-coral',
  'accent-mint',
  'accent-yellow',
  'accent-sky',
  'accent-lavender',
];

const PROGRAM_ACCENTS = ['program-yellow', 'program-sky', 'program-mint'];

let galleryItemsState = [];
let activeLightboxIndex = 0;

function normalizeMediaPath(path) {
  if (!path || typeof path !== 'string') return '';
  const trimmed = path.trim();
  if (/^(https?:|data:|\/|\.\/)/i.test(trimmed)) {
    return trimmed;
  }
  return `./${trimmed}`;
}

function buildWhatsAppUrl(number, message) {
  const cleanNum = String(number || '').replace(/[^\d]/g, '');
  const encodedMsg = encodeURIComponent(message || '');
  return `https://wa.me/${cleanNum}${encodedMsg ? `?text=${encodedMsg}` : ''}`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) {
    el.textContent = String(value);
  }
}

function setHref(id, value) {
  const el = document.getElementById(id);
  if (el && value) {
    el.setAttribute('href', value);
  }
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = String(text);
  return el;
}

function renderContent(data) {
  const content = data || FALLBACK_CONTENT;
  const contact = content.contact || FALLBACK_CONTENT.contact;
  const waUrl = buildWhatsAppUrl(contact.whatsappNumber, contact.whatsappMessage);

  // Page Title & Brand
  if (content.schoolName) {
    document.title = `${content.schoolName} Primary School | Nursery to Class 5 • Tirupati`;
    setText('nav-school-name', content.schoolName);
    setText('footer-school-name', content.schoolName);
  }
  if (content.taglineShort) {
    setText('nav-school-subtitle', content.taglineShort);
    setText('footer-school-subtitle', content.taglineShort);
  }

  // 1. Announcement Banner
  const ann = content.announcement || {};
  const bar = document.getElementById('announcement-bar');
  const dismissed = sessionStorage.getItem('mm_announcement_dismissed') === 'true';
  if (bar) {
    if (ann.enabled === false || dismissed) {
      bar.classList.add('is-hidden');
    } else {
      bar.classList.remove('is-hidden');
      setText('announcement-label', ann.label || 'Update');
      setText('announcement-text', ann.text || '');
      const annLink = document.getElementById('announcement-link');
      if (annLink) {
        if (ann.linkText && ann.linkUrl) {
          annLink.textContent = `${ann.linkText} →`;
          annLink.setAttribute('href', ann.linkUrl);
          if (/^https?:\/\//i.test(ann.linkUrl)) {
            annLink.setAttribute('target', '_blank');
            annLink.setAttribute('rel', 'noopener noreferrer');
          } else {
            annLink.removeAttribute('target');
            annLink.removeAttribute('rel');
          }
          annLink.style.display = 'inline';
        } else {
          annLink.style.display = 'none';
        }
      }
    }
  }

  // 2. Hero Section
  const hero = content.hero || {};
  const heroBadge = document.getElementById('hero-badge');
  if (heroBadge && hero.badge) {
    heroBadge.innerHTML = '';
    heroBadge.appendChild(createEl('span', 'badge-dot'));
    heroBadge.appendChild(createEl('span', '', hero.badge));
  }
  setText('hero-heading', hero.heading || content.schoolName);
  setText('hero-tagline', hero.tagline);
  setText('hero-subtext', hero.subtext);
  setText('hero-primary-btn-text', hero.primaryButtonText || 'Apply for Admission');
  setText('hero-secondary-btn-text', hero.secondaryButtonText || 'Chat on WhatsApp');

  const heroImg = document.getElementById('hero-image');
  if (heroImg && hero.image) {
    heroImg.setAttribute('src', normalizeMediaPath(hero.image));
    if (hero.imageAlt) heroImg.setAttribute('alt', hero.imageAlt);
  }

  if (Array.isArray(hero.quickStats)) {
    const statsWrap = document.getElementById('hero-quick-stats');
    if (statsWrap) {
      statsWrap.innerHTML = '';
      hero.quickStats.forEach((item) => {
        const chip = createEl('div', 'stat-chip');
        chip.appendChild(createEl('strong', 'stat-title', item.title));
        chip.appendChild(createEl('span', 'stat-sub', item.subtitle));
        statsWrap.appendChild(chip);
      });
    }
  }

  // 3. Notice Board
  const nb = content.noticeBoard || {};
  setText('notices-heading', nb.heading);
  setText('notices-subtitle', nb.subtitle);
  if (Array.isArray(nb.notices)) {
    const grid = document.getElementById('notices-grid');
    if (grid) {
      grid.innerHTML = '';
      nb.notices.forEach((notice) => {
        const card = createEl('article', 'notice-card reveal');
        const meta = createEl('div', 'notice-meta');
        meta.appendChild(createEl('span', 'notice-date', notice.date));
        const cat = String(notice.category || 'Update').toLowerCase();
        meta.appendChild(createEl('span', `notice-tag tag-${cat}`, notice.category || 'Update'));
        card.appendChild(meta);
        card.appendChild(createEl('h3', '', notice.title));
        card.appendChild(createEl('p', '', notice.description));
        grid.appendChild(card);
      });
    }
  }

  // 4. About & Academics
  const about = content.about || {};
  setText('about-eyebrow', about.eyebrow);
  setText('about-heading', about.heading);
  setText('about-description', about.description);
  setText('about-second', about.secondParagraph);
  const currBadge = document.getElementById('about-curriculum-badge');
  if (currBadge && about.curriculumBadge) {
    const span = currBadge.querySelector('span');
    if (span) span.textContent = about.curriculumBadge;
  }
  if (Array.isArray(about.programs)) {
    const list = document.getElementById('programs-list');
    if (list) {
      list.innerHTML = '';
      about.programs.forEach((prog, idx) => {
        const accent = PROGRAM_ACCENTS[idx % PROGRAM_ACCENTS.length];
        const card = createEl('div', `program-card ${accent} reveal`);
        card.appendChild(createEl('div', 'program-badge', prog.grades));
        card.appendChild(createEl('h3', '', prog.title));
        card.appendChild(createEl('p', '', prog.description));
        list.appendChild(card);
      });
    }
  }

  // 5. Facilities
  const fac = content.facilities || {};
  setText('facilities-heading', fac.heading);
  setText('facilities-subtitle', fac.subtitle);
  if (Array.isArray(fac.items)) {
    const grid = document.getElementById('facilities-grid');
    if (grid) {
      grid.innerHTML = '';
      fac.items.forEach((item, idx) => {
        const accent = FACILITY_ACCENTS[idx % FACILITY_ACCENTS.length];
        const card = createEl('div', `facility-card ${accent} reveal`);
        const iconWrap = createEl('div', 'facility-icon');
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML = FACILITY_ICONS[item.icon] || FACILITY_ICONS.shield;
        card.appendChild(iconWrap);
        card.appendChild(createEl('h3', '', item.title));
        card.appendChild(createEl('p', '', item.description));
        grid.appendChild(card);
      });
    }
  }

  // 6. Photo Gallery
  const gal = content.gallery || {};
  setText('gallery-heading', gal.heading);
  setText('gallery-subtitle', gal.subtitle);
  if (Array.isArray(gal.items)) {
    galleryItemsState = gal.items.map((item) => ({
      image: normalizeMediaPath(item.image),
      caption: item.caption || '',
      alt: item.alt || item.caption || 'Meta Minds campus photo',
    }));
    const grid = document.getElementById('gallery-grid');
    if (grid) {
      grid.innerHTML = '';
      galleryItemsState.forEach((item, idx) => {
        const fig = createEl('figure', 'gallery-item reveal');
        fig.setAttribute('tabindex', '0');
        fig.setAttribute('role', 'button');
        fig.setAttribute('aria-label', `View ${item.caption}`);
        const wrap = createEl('div', 'gallery-img-wrap');
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt;
        img.loading = 'lazy';
        wrap.appendChild(img);
        fig.appendChild(wrap);
        fig.appendChild(createEl('figcaption', '', item.caption));
        fig.addEventListener('click', () => openLightbox(idx));
        fig.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(idx);
          }
        });
        grid.appendChild(fig);
      });
    }
  }

  // 7. Admissions & Timings
  const adm = content.admissions || {};
  setText('admissions-badge', adm.badge);
  setText('admissions-heading', adm.heading);
  setText('admissions-subtitle', adm.subtitle);
  setText('admissions-cta-text', adm.ctaText || 'Fill Admission Google Form');
  setText('admissions-note', adm.eligibilityNote);
  if (Array.isArray(adm.steps)) {
    const stepsEl = document.getElementById('admissions-steps');
    if (stepsEl) {
      stepsEl.innerHTML = '';
      adm.steps.forEach((step, idx) => {
        const li = createEl('li', 'step-item');
        li.appendChild(createEl('span', 'step-num', idx + 1));
        const body = document.createElement('div');
        body.appendChild(createEl('h3', '', step.title));
        body.appendChild(createEl('p', '', step.description));
        li.appendChild(body);
        stepsEl.appendChild(li);
      });
    }
  }

  const timings = content.timings || {};
  setText('timings-hours', timings.hours);
  setText('timings-days', timings.days);
  setText('timings-office', timings.officeHours);
  setText('timings-note', timings.note);
  setText('footer-hours', timings.hours);
  setText('footer-days', timings.days);

  // 8. Contact & Links
  setText('contact-heading', contact.heading);
  setText('contact-subtitle', contact.subtitle);
  setText('contact-phone', contact.phoneDisplay);
  setHref('contact-phone', `tel:${contact.phoneHref || String(contact.phoneDisplay || '').replace(/[^\d+]/g, '')}`);
  setText('contact-email', contact.email);
  setHref('contact-email', `mailto:${contact.email}`);
  setText('contact-address-1', contact.addressLine1);
  setText('contact-address-2', contact.addressLine2);
  setHref('contact-directions-link', contact.mapDirectionsUrl);

  const mapIframe = document.getElementById('contact-map');
  if (mapIframe && contact.mapEmbedUrl) {
    mapIframe.setAttribute('src', contact.mapEmbedUrl);
  }

  // Google Form & WhatsApp Links everywhere
  if (contact.formUrl) {
    setHref('nav-apply-btn', contact.formUrl);
    setHref('hero-apply-btn', contact.formUrl);
    setHref('admissions-apply-btn', contact.formUrl);
  }
  setHref('hero-whatsapp-btn', waUrl);
  setHref('contact-whatsapp-btn', waUrl);
  setHref('floating-whatsapp', waUrl);

  // 9. Footer
  const footer = content.footer || {};
  setText('footer-summary', footer.summary);
  setText('footer-copyright', footer.copyright);

  // Re-attach scroll reveal observer to newly rendered elements
  observeReveals();
}

/* =========================================================
   UI Interactions: Announcement, Mobile Menu, Scroll, Lightbox
   ========================================================= */
function setupAnnouncementBanner() {
  const dismissBtn = document.getElementById('announcement-dismiss');
  const bar = document.getElementById('announcement-bar');
  if (dismissBtn && bar) {
    dismissBtn.addEventListener('click', () => {
      bar.classList.add('is-hidden');
      try {
        sessionStorage.setItem('mm_announcement_dismissed', 'true');
      } catch (_) {
        // ignore storage errors
      }
    });
  }
}

function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open', !isExpanded);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

function setupStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

let revealObserver = null;
function observeReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
  }

  els.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

function openLightbox(index) {
  if (!galleryItemsState.length) return;
  activeLightboxIndex = (index + galleryItemsState.length) % galleryItemsState.length;
  const item = galleryItemsState[activeLightboxIndex];
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  if (!modal || !img || !caption) return;

  img.src = item.image;
  img.alt = item.alt;
  caption.textContent = item.caption;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lightbox-close')?.focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function setupLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal) return;

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    openLightbox(activeLightboxIndex - 1);
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    openLightbox(activeLightboxIndex + 1);
  });
  modal.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  });
}

async function loadSiteContent() {
  try {
    const response = await fetch('./content.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();
    renderContent(json);
  } catch (err) {
    // Graceful fallback when opened directly via file:// or when offline
    console.info('Using built-in fallback content for Meta Minds:', err.message);
    renderContent(FALLBACK_CONTENT);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-ready');
  setupAnnouncementBanner();
  setupMobileMenu();
  setupStickyHeader();
  setupLightbox();
  loadSiteContent();
});
