/* =========================================================
   Meta Minds Primary School — Upgraded Interactive Script
   • Loads ./content.json (with full FALLBACK_CONTENT for file://)
   • CMS Color Palettes (6 presets + optional custom hex overrides)
   • System-aware Dark Mode + Sun/Moon Toggle (localStorage)
   • Gemini-inspired 0.8s Splash Loader (once/session, reduced-motion safe)
   • Swipeable Campus Highlights Carousel (5s auto-advance + pause)
   • Tabbed Daily Timetable, Academic Calendar, Safety Strip, Founder Note
   • In-Page Fee Structure Modal (auto-calculated ₹ totals, 2 tabs)
   • Interactive Admission Age Calculator (editable cutoff date)
   • Accessible Gallery Lightbox & Parent FAQ Accordion
   ========================================================= */

const VALID_PALETTES = ['sunshine', 'ocean', 'mint', 'berry', 'sunset', 'forest'];
const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

const FALLBACK_CONTENT = {
  schoolName: 'Meta Minds',
  taglineShort: 'English Medium • Tirupati',
  theme: { palette: 'sunshine', customPrimary: '', customSecondary: '', customAccent: '' },
  announcement: {
    enabled: true,
    label: 'Admissions Open',
    text: 'Enrollments open for Academic Year 2027–28 — English Medium • Nursery to Class 5 (Limited seats per class)!',
    linkText: 'See Admissions',
    linkUrl: '#admissions',
  },
  hero: {
    badge: 'English Medium • AP State Board • Nursery to Class 5',
    heading: 'Meta Minds',
    tagline: 'Where Curious Little Minds Grow Bright, Confident & Happy.',
    subtext:
      'A warm, joyful, and safe English Medium primary school in Tirupati blending strong Andhra Pradesh State Board foundations with Telugu & Hindi, playful discovery, and caring mentorship.',
    image: './images/hero-learning.jpg',
    imageAlt: 'Smiling young children learning together with their teacher in a bright Meta Minds classroom',
    primaryButtonText: 'Apply for Admission',
    secondaryButtonText: 'Chat on WhatsApp',
    feeButtonText: 'View Fee Structure',
    quickStats: [
      { title: 'Nursery – Class 5', subtitle: 'English Medium • State Board' },
      { title: '9:00 AM – 4:00 PM', subtitle: 'Monday to Saturday' },
      { title: 'Tirupati, AP', subtitle: 'Safe CCTV Campus' },
    ],
  },
  slideshow: {
    heading: 'Campus Highlights',
    subtitle: 'Swipe through bright classrooms, safe play zones, interactive lessons, and joyful moments at Meta Minds.',
    slides: [
      { image: './images/hero-learning.jpg', alt: 'Happy young Indian students exploring wooden blocks and picture books with their teacher', caption: 'Joyful Hands-On Learning Every Morning' },
      { image: './images/gallery-classroom.jpg', alt: 'Sunlit primary classroom with rounded wooden tables and sky-blue and sunshine-yellow chairs', caption: 'Bright, Child-Safe English Medium Classrooms' },
      { image: './images/gallery-smart-board.jpg', alt: 'Teacher guiding engaged primary school students beside an interactive digital smart board', caption: 'Interactive Smart Board Sessions' },
      { image: './images/gallery-play-area.jpg', alt: 'Dedicated outdoor primary school play area with soft green turf, slide, and swings', caption: 'Shaded & Safe Outdoor Play Area' },
      { image: './images/gallery-art-activities.jpg', alt: 'Young children painting with watercolors and doing colorful paper craft activities', caption: 'Creative Art, Craft & Expression Time' },
      { image: './images/gallery-campus.jpg', alt: 'Exterior view of the Meta Minds primary school campus in Tirupati with green hills behind', caption: 'Welcoming Tirupati Campus' },
    ],
  },
  noticeBoard: {
    heading: 'Notice Board & Updates',
    subtitle: 'Stay up to date with our latest school dates, campus tours, and 2027–28 admission announcements.',
    notices: [
      {
        date: '22 Dec 2026',
        tag: 'Admissions',
        title: 'Admissions Open for 2027–28 Academic Year',
        summary: 'English Medium applications are now open for Nursery, LKG, UKG, and Classes 1 to 5 under the AP State Board curriculum.',
        actionLabel: 'Submit Inquiry Form',
        actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfExampleMetaMindsAdmissionForm/viewform',
      },
      {
        date: '09 Jan 2027',
        tag: 'Event',
        title: 'Parent Campus Walk-Through & Open House',
        summary: 'Meet our caring teachers, tour the smart classrooms and play area, and review daily routines from 10:00 AM to 1:00 PM.',
        actionLabel: 'Book a Visit on WhatsApp',
        actionUrl: 'https://wa.me/919876543210?text=Hello%20Meta%20Minds!%20I%20would%20like%20to%20book%20a%20campus%20visit%20for%20the%202027-28%20academic%20year.',
      },
      {
        date: '25 Jan 2027',
        tag: 'Update',
        title: 'Fee Structure & Age Eligibility Published',
        summary: "Check illustrative 2027–28 tuition details and instantly verify your child's eligible class using our new online tools.",
        actionLabel: 'View Admissions Tools',
        actionUrl: '#admissions',
      },
    ],
  },
  about: {
    eyebrow: 'About Meta Minds',
    heading: 'A Caring Beginning for Lifelong Learning',
    description:
      'Meta Minds is a newly established English Medium primary school in Tirupati created with one simple promise: every child deserves to feel safe, noticed, and excited to walk into school every morning.',
    secondParagraph:
      'Following the Andhra Pradesh State Board curriculum from Nursery through Class 5, we build strong English communication, reading, writing, and numeracy foundations alongside Telugu & Hindi language learning, storytelling, smart visuals, creative activities, and everyday values.',
    curriculumBadge: 'English Medium • Andhra Pradesh State Board • Telugu & Hindi Taught',
    programs: [
      { title: 'Early Years', grades: 'Nursery, LKG & UKG', description: 'Play-based English phonics, early numbers, rhymes, motor skills, gentle Telugu introductions, and happy social confidence.' },
      { title: 'Foundational Primary', grades: 'Classes 1 & 2', description: 'Fluent English reading and speaking, core math, structured Telugu & Hindi basics, curiosity about nature, and joyful habits.' },
      { title: 'Upper Primary', grades: 'Classes 3, 4 & 5', description: 'Strong AP State Board concepts across English, Telugu, Hindi, Math & EVS with smart board visuals, teamwork, and projects.' },
    ],
  },
  founder: {
    eyebrow: 'Welcome Message',
    heading: "From the Founder & Principal's Desk",
    portrait: './images/founder-portrait.svg',
    portraitAlt: 'Warm portrait of the Founder and Principal of Meta Minds Primary School',
    name: 'Mrs. Lakshmi Devi (Placeholder Name)',
    role: 'Founder & Principal, Meta Minds Primary School',
    quote: 'Every child blooms best when warmth comes first and curiosity is welcomed.',
    message:
      "As a parent and educator, I know choosing your child's first school is a deeply personal decision. At Meta Minds, we built a calm, sunlit campus where English Medium excellence meets strong Telugu & Hindi roots, caring attention, and joyful discovery—so your little one grows confident, kind, and truly eager to learn every single day.",
  },
  safety: {
    heading: 'Safety & Caregiver Standards',
    subtitle: "Thoughtful everyday safeguards designed for your child's comfort and your complete peace of mind.",
    items: [
      { icon: 'cctv', title: 'CCTV-Monitored Zones', detail: 'Gates, corridors & common spaces' },
      { icon: 'ratio', title: 'Small Class Ratio', detail: 'Personal attention for every child' },
      { icon: 'firstaid', title: 'First-Aid Readiness', detail: 'Trained staff & equipped care kit' },
      { icon: 'verified', title: 'Verified Caring Staff', detail: 'Background-checked educators & helpers' },
      { icon: 'pickup', title: 'Secure Pick-Up Protocol', detail: 'Authorized parent ID verification' },
    ],
  },
  facilities: {
    heading: 'Facilities & Highlights',
    subtitle: 'Thoughtfully designed spaces and caring people that help young learners thrive every day.',
    items: [
      { icon: 'cctv', title: 'CCTV-Monitored Campus', description: 'Round-the-clock camera coverage across entry gates, corridors, and common zones for complete peace of mind.' },
      { icon: 'playground', title: 'Dedicated Play Area', description: 'A clean, child-safe outdoor play zone that builds strength, balance, friendships, and joyful daily movement.' },
      { icon: 'teachers', title: 'Experienced & Caring Teachers', description: 'Warm, patient educators who give personal attention and celebrate every small milestone your child achieves.' },
      { icon: 'smartboard', title: 'Smart Classrooms', description: 'Interactive digital lessons paired with hands-on activities so State Board topics feel vivid and easy to remember.' },
      { icon: 'water', title: 'Safe Drinking Water', description: 'Clean, purified RO drinking water available at child-friendly stations throughout the school day.' },
    ],
  },
  timetable: {
    heading: 'Daily School Timetable',
    subtitle: 'A balanced 9:00 AM – 4:00 PM rhythm (Monday to Saturday) blending strong academics, movement, creativity, and rest.',
    tabs: [
      {
        id: 'early',
        label: 'Nursery – UKG',
        note: 'Gentle play-first pace with extra snack breaks, rhymes, motor skills, and story time.',
        rows: [
          { time: '9:00 – 9:20 AM', subject: 'Morning Welcome & Prayer Assembly', type: 'Assembly' },
          { time: '9:20 – 10:15 AM', subject: 'Circle Time, Phonics & English Rhymes', type: 'Academics' },
          { time: '10:15 – 10:35 AM', subject: 'Short Fruit Snack & Water Break', type: 'Break / Lunch' },
          { time: '10:35 – 11:30 AM', subject: 'Numbers, Shapes & Hands-On Sorting', type: 'Academics' },
          { time: '11:30 – 12:15 PM', subject: 'Outdoor Play & Motor Games', type: 'Activity / Play' },
          { time: '12:15 – 1:00 PM', subject: 'Lunch Break & Quiet Reset', type: 'Break / Lunch' },
          { time: '1:00 – 1:50 PM', subject: 'Art, Craft, Clay & Music Time', type: 'Activity / Play' },
          { time: '1:50 – 2:45 PM', subject: 'Storytelling, Telugu Songs & Picture Talk', type: 'Academics' },
          { time: '2:45 – 3:05 PM', subject: 'Afternoon Break', type: 'Break / Lunch' },
          { time: '3:05 – 4:00 PM', subject: 'Smart Board Fun & Supervised Dismissal', type: 'Activity / Play' },
        ],
      },
      {
        id: 'primary-low',
        label: 'Classes 1 & 2',
        note: 'Foundational AP State Board literacy and numeracy with active breaks and visual smart lessons.',
        rows: [
          { time: '9:00 – 9:25 AM', subject: 'Morning Assembly, Thought & Values', type: 'Assembly' },
          { time: '9:25 – 10:20 AM', subject: 'English Reading, Phonics & Writing', type: 'Academics' },
          { time: '10:20 – 10:40 AM', subject: 'Morning Snack & Water Break', type: 'Break / Lunch' },
          { time: '10:40 – 11:35 AM', subject: 'Mathematics & Mental Puzzles', type: 'Academics' },
          { time: '11:35 – 12:25 PM', subject: 'Telugu Language & Oral Expression', type: 'Academics' },
          { time: '12:25 – 1:10 PM', subject: 'Lunch Break', type: 'Break / Lunch' },
          { time: '1:10 – 2:00 PM', subject: 'EVS (Nature & Surroundings) + Smart Board', type: 'Academics' },
          { time: '2:00 – 2:45 PM', subject: 'Hindi Basics / Reading Corner', type: 'Academics' },
          { time: '2:45 – 3:00 PM', subject: 'Short Rest & Water Break', type: 'Break / Lunch' },
          { time: '3:00 – 4:00 PM', subject: 'Games, Art & Diary Wrap-Up', type: 'Activity / Play' },
        ],
      },
      {
        id: 'primary-high',
        label: 'Classes 3 – 5',
        note: 'Structured English Medium AP State Board learning preparing confident, curious learners.',
        rows: [
          { time: '9:00 – 9:25 AM', subject: 'Morning Assembly & Current Affairs', type: 'Assembly' },
          { time: '9:25 – 10:15 AM', subject: 'English Grammar & Comprehension', type: 'Academics' },
          { time: '10:15 – 10:30 AM', subject: 'Short Break & Water', type: 'Break / Lunch' },
          { time: '10:30 – 11:25 AM', subject: 'Mathematics & Problem Solving', type: 'Academics' },
          { time: '11:25 – 12:20 PM', subject: 'Science / EVS with Smart Board Visuals', type: 'Academics' },
          { time: '12:20 – 1:05 PM', subject: 'Lunch Break', type: 'Break / Lunch' },
          { time: '1:05 – 1:55 PM', subject: 'Telugu Literature & Writing', type: 'Academics' },
          { time: '1:55 – 2:45 PM', subject: 'Hindi Language & Conversation', type: 'Academics' },
          { time: '2:45 – 3:00 PM', subject: 'Afternoon Break', type: 'Break / Lunch' },
          { time: '3:00 – 4:00 PM', subject: 'Sports, Library, Projects & Revision', type: 'Activity / Play' },
        ],
      },
    ],
  },
  gallery: {
    heading: 'Campus & Activities Gallery',
    subtitle: 'Take a peek inside our cheerful learning rooms, play spaces, and joyful school moments.',
    items: [
      { image: './images/gallery-classroom.jpg', caption: 'Bright & Cheerful Classrooms', alt: 'Sunlit primary school classroom with rounded wooden desks and colorful yellow and blue chairs' },
      { image: './images/gallery-play-area.jpg', caption: 'Safe Dedicated Play Area', alt: 'Safe outdoor school play area with soft green turf, slide, and swings under a shaded canopy' },
      { image: './images/gallery-art-activities.jpg', caption: 'Creative Art & Craft Activities', alt: 'Young children happily painting and crafting colorful art projects with their teacher' },
      { image: './images/gallery-smart-board.jpg', caption: 'Interactive Smart Board Learning', alt: 'Smiling teacher presenting colorful lessons on an interactive digital smart board to engaged students' },
      { image: './images/gallery-reading-corner.jpg', caption: 'Cozy Story & Reading Corner', alt: 'Warm reading corner with low bookshelves, picture books, soft cushions, and a circular rug' },
      { image: './images/gallery-campus.jpg', caption: 'Welcoming Tirupati Campus', alt: 'Exterior view of the clean Meta Minds school building with sunshine-yellow and sky-blue accents in Tirupati' },
    ],
  },
  calendar: {
    heading: 'Academic Calendar & Key Dates (2027–28)',
    subtitle: 'A quick look at key school reopening dates, celebrations, and declared AP holidays. Dates are subject to final State calendar updates.',
    items: [
      { date: '12 Jun 2027', title: 'School Reopening — Academic Year 2027–28', type: 'School Date' },
      { date: '15 Aug 2027', title: 'Independence Day Celebration', type: 'Celebration' },
      { date: '05 Sep 2027', title: "Teachers' Day Activities", type: 'Event' },
      { date: 'Oct 2027', title: 'Dasara / Dussehra Holidays (Term 1 Break)', type: 'Holiday' },
      { date: '14 Nov 2027', title: "Children's Day & Annual Fun Fair", type: 'Celebration' },
      { date: 'Jan 2028', title: 'Sankranti Festival Holidays', type: 'Holiday' },
      { date: '26 Jan 2028', title: 'Republic Day Celebration', type: 'Celebration' },
      { date: 'Apr 2028', title: 'Annual Day & Summer Vacation Begins', type: 'School Date' },
    ],
  },
  timings: {
    days: 'Monday to Saturday',
    hours: '9:00 AM – 4:00 PM',
    officeHours: '9:00 AM – 3:30 PM (Monday to Saturday)',
    note: 'Closed on Sundays and declared State Government public holidays.',
  },
  feeStructure: {
    modalTitle: 'Fee Structure (2027–28)',
    disclaimer: 'Illustrative Demo Figures — Final fees confirmed at the school office',
    currencySymbol: '₹',
    termLabels: 'Term 1 (Jun) / Term 2 (Oct) / Term 3 (Jan)',
    tuitionRows: [
      { grade: 'Nursery', admissionFee: 5000, annualTuition: 18000, booksUniform: 4500, activityFee: 1500 },
      { grade: 'LKG', admissionFee: 5000, annualTuition: 21000, booksUniform: 5000, activityFee: 1800 },
      { grade: 'UKG', admissionFee: 5000, annualTuition: 22500, booksUniform: 5200, activityFee: 2000 },
      { grade: 'Class 1', admissionFee: 6000, annualTuition: 25500, booksUniform: 5800, activityFee: 2200 },
      { grade: 'Class 2', admissionFee: 6000, annualTuition: 27000, booksUniform: 6000, activityFee: 2200 },
      { grade: 'Class 3', admissionFee: 6000, annualTuition: 28500, booksUniform: 6400, activityFee: 2500 },
      { grade: 'Class 4', admissionFee: 6000, annualTuition: 30000, booksUniform: 6600, activityFee: 2500 },
      { grade: 'Class 5', admissionFee: 6000, annualTuition: 31500, booksUniform: 6800, activityFee: 2500 },
    ],
    transportTitle: 'Optional School Transport Slabs (Annual Estimate)',
    transportSlabs: [
      { distance: '0 – 3 km radius', monthly: '₹900 / month', annual: '₹9,000 (10 months)' },
      { distance: '3 – 6 km radius', monthly: '₹1,200 / month', annual: '₹12,000 (10 months)' },
      { distance: '6 – 10 km radius', monthly: '₹1,500 / month', annual: '₹15,000 (10 months)' },
    ],
    notes: [
      'Tuition fee is payable comfortably in 3 equal terms: June, October, and January.',
      'Sibling Concession: 10% waiver on Annual Tuition Fee for the second child enrolled together.',
      'One-time Admission Fee applies only to new enrollments in the joining year.',
      'Books, workbooks, and uniforms are estimated amounts and confirmed at the school office before reopening.',
    ],
  },
  ageCalculator: {
    heading: 'Check Eligible Class (2027–28)',
    subtitle: "Select your child's Date of Birth to instantly see the suggested class for the 2027–28 academic year.",
    cutoffDate: '2027-03-31',
    cutoffNote: 'Note: Age guidelines shown above are indicative. Please confirm final Andhra Pradesh State Board age-cutoff rules at the school office.',
  },
  admissions: {
    heading: 'Admissions & School Timings',
    subtitle: "Joining the Meta Minds family for 2027–28 is simple, friendly, and transparent. Start your child's application online in under two minutes.",
    badge: 'Now Enrolling 2027–28 • English Medium',
    ctaText: 'Fill Admission Google Form',
    feeBtnText: 'View Fee Structure',
    steps: [
      { title: 'Submit Online Inquiry', description: 'Click the button below to share basic student and parent details through our quick Google Form.' },
      { title: 'Campus Visit & Friendly Chat', description: 'Our admissions team calls to invite you for a relaxed tour of our classrooms, play area, and facilities.' },
      { title: 'Confirm Enrollment', description: 'Complete simple documentation and welcome your child to Meta Minds for an exciting 2027–28 year ahead.' },
    ],
    eligibilityNote: "Required documents at enrollment: Child's Birth Certificate, Passport-size photographs, Address proof, and Transfer Certificate (for Classes 1–5).",
  },
  faqs: {
    heading: 'Frequently Asked Questions',
    subtitle: 'Quick answers to the questions Tirupati parents ask us most often.',
    items: [
      { question: 'What medium of instruction and languages are taught?', answer: 'Meta Minds is an English Medium school following the Andhra Pradesh State Board curriculum from Nursery to Class 5. Along with strong spoken and written English, children learn Telugu and Hindi in a supportive, age-appropriate way.' },
      { question: 'Is school transport available across Tirupati?', answer: 'Yes, optional safe school van/bus routes are planned around nearby Tirupati residential areas (up to a 10 km radius). Final routes and stops are confirmed during admission based on family locations.' },
      { question: 'How are uniforms, books, and notebooks arranged?', answer: "A neat, breathable uniform set and curriculum-aligned textbooks/workbooks are coordinated through the school office ahead of the June reopening so parents don't have to run around multiple stores." },
      { question: 'What is the daily snack and lunch routine?', answer: 'Parents pack healthy home-cooked snacks and lunch in labeled boxes. Children enjoy a short fruit/water break in the morning and a supervised, cheerful lunch break around midday with clean purified RO water available all day.' },
      { question: 'How do you keep children safe inside the campus?', answer: 'Entry gates, corridors, and common zones are CCTV-monitored. All teachers and support staff are verified, a stocked first-aid kit is always on hand, and children are released only to authorized parents or guardians.' },
      { question: 'How does the 3-term fee payment schedule work?', answer: "Annual tuition can be paid easily across three equal installments in June, October, and January. Click 'View Fee Structure' in the Admissions section to see illustrative 2027–28 estimates." },
    ],
  },
  contact: {
    heading: 'Contact & Location',
    subtitle: 'Have a question about classes, 2027–28 admissions, or school timings? Call us, drop a message on WhatsApp, or visit our campus in Tirupati.',
    phoneDisplay: '+91 98765 43210',
    phoneHref: '+919876543210',
    whatsappNumber: '919876543210',
    whatsappMessage: 'Hello Meta Minds! I would like to know more about 2027–28 English Medium admissions for Nursery to Class 5.',
    email: 'admissions@metamindsschool.example',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfExampleMetaMindsAdmissionForm/viewform',
    addressLine1: 'Plot No. 12, Near Main Road (Replace with Exact Landmark)',
    addressLine2: 'Tirupati, Andhra Pradesh 517501',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Tirupati,%20Andhra%20Pradesh,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Tirupati,+Andhra+Pradesh,+India',
  },
  footer: {
    summary: 'A warm, joyful, and safe English Medium AP State Board primary school in Tirupati nurturing curious learners from Nursery to Class 5.',
    copyrightHolder: 'Meta Minds Primary School, Tirupati. All rights reserved.',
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

const SAFETY_EMOJIS = { cctv: '🛡️', ratio: '👩‍🏫', firstaid: '🩹', verified: '✅', pickup: '🔐' };

let galleryItemsState = [];
let activeLightboxIndex = 0;
let lastFocusBeforeModal = null;
let carouselState = { index: 0, count: 0, timer: null, paused: false };
let ageCutoffDate = '2027-03-31';

/* ---------- Helpers ---------- */
function normalizeMediaPath(path) {
  if (!path || typeof path !== 'string') return '';
  const t = path.trim();
  if (/^(https?:|data:|\/|\.\/)/i.test(t)) return t;
  return `./${t}`;
}

function buildWhatsAppUrl(number, message) {
  const digits = String(number || '').replace(/[^\d]/g, '');
  const msg = encodeURIComponent(message || '');
  return `https://wa.me/${digits}${msg ? `?text=${msg}` : ''}`;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined && val !== null) el.textContent = String(val);
}

function setHref(id, val) {
  const el = document.getElementById(id);
  if (el && val) el.setAttribute('href', val);
}

function createEl(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined && text !== null) el.textContent = String(text);
  return el;
}

function formatINR(num, symbol = '₹') {
  const n = Number(num) || 0;
  return `${symbol}${n.toLocaleString('en-IN')}`;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function darkenHex(hex, factor = 0.16) {
  const { r, g, b } = hexToRgb(hex);
  const d = (v) => Math.max(0, Math.round(v * (1 - factor)));
  return `#${[d(r), d(g), d(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function contrastInk(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? '#133c55' : '#ffffff';
}

function softTint(hex, alpha = 0.16) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ---------- 1. Gemini-Inspired 0.8s Splash Loader ---------- */
function runSplashLoader() {
  const splash = document.getElementById('splash-loader');
  if (!splash) return;
  if (document.documentElement.classList.contains('splash-skip')) return;

  try {
    sessionStorage.setItem('mm_splash_seen', 'true');
  } catch (_) {}

  const finish = () => {
    if (splash.classList.contains('is-done')) return;
    splash.classList.add('is-hiding');
    window.setTimeout(() => {
      splash.classList.add('is-done');
    }, 280);
  };

  window.setTimeout(finish, 800);
  // Absolute failsafe so loader can never get stuck
  window.setTimeout(finish, 1250);
}

/* ---------- 2. Dark Mode & CMS Color Palettes ---------- */
function applyThemeMode(mode, persist = false) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (persist) {
    try {
      localStorage.setItem('mm_theme_mode', next);
    } catch (_) {}
  }
}

function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyThemeMode(current, false);

  if (btn) {
    btn.addEventListener('click', () => {
      const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyThemeMode(now, true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e) => {
      let saved = null;
      try { saved = localStorage.getItem('mm_theme_mode'); } catch (_) {}
      if (!saved) applyThemeMode(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', listener);
  }
}

function applyCmsPalette(themeCfg) {
  const cfg = themeCfg || {};
  const preset = VALID_PALETTES.includes(String(cfg.palette).toLowerCase())
    ? String(cfg.palette).toLowerCase()
    : 'sunshine';
  document.documentElement.setAttribute('data-palette', preset);

  const root = document.documentElement.style;
  ['--primary', '--primary-dark', '--primary-ink', '--primary-soft', '--orb-1',
   '--secondary', '--secondary-dark', '--secondary-soft', '--orb-2',
   '--accent', '--accent-dark', '--accent-soft', '--orb-3'].forEach((prop) => root.removeProperty(prop));

  const setColorSet = (role, hex) => {
    if (!hex || !HEX_REGEX.test(hex.trim())) return;
    const h = hex.trim();
    root.setProperty(`--${role}`, h);
    root.setProperty(`--${role}-dark`, darkenHex(h, 0.16));
    root.setProperty(`--${role}-soft`, softTint(h, 0.16));
    if (role === 'primary') {
      root.setProperty('--primary-ink', contrastInk(h));
      root.setProperty('--orb-1', softTint(h, 0.25));
      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', h);
    } else if (role === 'secondary') {
      root.setProperty('--orb-2', softTint(h, 0.22));
    } else if (role === 'accent') {
      root.setProperty('--orb-3', softTint(h, 0.18));
    }
  };

  setColorSet('primary', cfg.customPrimary);
  setColorSet('secondary', cfg.customSecondary);
  setColorSet('accent', cfg.customAccent);
}

/* ---------- 3. Carousel / Slideshow ---------- */
function goToSlide(index) {
  const track = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  if (!track || carouselState.count === 0) return;

  carouselState.index = (index + carouselState.count) % carouselState.count;
  track.style.transform = `translateX(-${carouselState.index * 100}%)`;

  if (dotsWrap) {
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === carouselState.index);
      dot.setAttribute('aria-selected', String(i === carouselState.index));
    });
  }
}

function startCarouselTimer() {
  stopCarouselTimer();
  if (carouselState.count <= 1) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  carouselState.timer = window.setInterval(() => {
    if (!carouselState.paused) goToSlide(carouselState.index + 1);
  }, 5000);
}

function stopCarouselTimer() {
  if (carouselState.timer) {
    window.clearInterval(carouselState.timer);
    carouselState.timer = null;
  }
}

function renderSlideshow(slideshowCfg) {
  const cfg = slideshowCfg || FALLBACK_CONTENT.slideshow;
  setText('slideshow-heading', cfg.heading);
  setText('slideshow-subtitle', cfg.subtitle);

  const track = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  const slides = Array.isArray(cfg.slides) ? cfg.slides : [];
  if (!track || !dotsWrap || !slides.length) return;

  track.innerHTML = '';
  dotsWrap.innerHTML = '';
  slides.forEach((s, idx) => {
    const fig = createEl('figure', 'carousel-slide');
    const img = document.createElement('img');
    img.src = normalizeMediaPath(s.image);
    img.alt = s.alt || s.caption || 'Meta Minds campus highlight';
    img.loading = idx === 0 ? 'eager' : 'lazy';
    fig.appendChild(img);
    if (s.caption) fig.appendChild(createEl('figcaption', 'carousel-caption glass-caption', s.caption));
    track.appendChild(fig);

    const dot = createEl('button', `carousel-dot${idx === 0 ? ' is-active' : ''}`);
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.setAttribute('aria-selected', String(idx === 0));
    dot.addEventListener('click', () => {
      goToSlide(idx);
      startCarouselTimer();
    });
    dotsWrap.appendChild(dot);
  });

  carouselState.count = slides.length;
  carouselState.index = 0;
  goToSlide(0);
  startCarouselTimer();
}

function setupCarouselControls() {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;

  document.getElementById('carousel-prev')?.addEventListener('click', () => {
    goToSlide(carouselState.index - 1);
    startCarouselTimer();
  });
  document.getElementById('carousel-next')?.addEventListener('click', () => {
    goToSlide(carouselState.index + 1);
    startCarouselTimer();
  });

  carousel.addEventListener('mouseenter', () => { carouselState.paused = true; });
  carousel.addEventListener('mouseleave', () => { carouselState.paused = false; });
  carousel.addEventListener('focusin', () => { carouselState.paused = true; });
  carousel.addEventListener('focusout', () => { carouselState.paused = false; });

  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { goToSlide(carouselState.index - 1); startCarouselTimer(); }
    if (e.key === 'ArrowRight') { goToSlide(carouselState.index + 1); startCarouselTimer(); }
  });

  // Touch swipe support
  let startX = 0;
  let dragging = false;
  carousel.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].clientX;
    dragging = true;
    carouselState.paused = true;
  }, { passive: true });
  carousel.addEventListener('touchend', (e) => {
    if (!dragging) return;
    const dx = e.changedTouches[0].clientX - startX;
    dragging = false;
    carouselState.paused = false;
    if (Math.abs(dx) > 42) {
      goToSlide(carouselState.index + (dx < 0 ? 1 : -1));
      startCarouselTimer();
    }
  }, { passive: true });
}

/* ---------- 4. Tabbed Daily Timetable ---------- */
function badgeClassForType(typeStr) {
  const t = String(typeStr || '').toLowerCase();
  if (t.includes('activity') || t.includes('play')) return 'badge-activity';
  if (t.includes('break') || t.includes('lunch')) return 'badge-break';
  if (t.includes('assembly')) return 'badge-assembly';
  return 'badge-academics';
}

function renderTimetable(ttCfg) {
  const cfg = ttCfg || FALLBACK_CONTENT.timetable;
  setText('timetable-heading', cfg.heading);
  setText('timetable-subtitle', cfg.subtitle);

  const tabBar = document.getElementById('timetable-tabs');
  const noteEl = document.getElementById('timetable-note');
  const panel = document.getElementById('timetable-panel');
  const tabs = Array.isArray(cfg.tabs) ? cfg.tabs : [];
  if (!tabBar || !panel || !tabs.length) return;

  const showTab = (idx) => {
    const active = tabs[idx];
    tabBar.querySelectorAll('.tab-btn').forEach((btn, i) => {
      const sel = i === idx;
      btn.classList.toggle('is-active', sel);
      btn.setAttribute('aria-selected', String(sel));
      btn.setAttribute('tabindex', sel ? '0' : '-1');
    });
    if (noteEl) noteEl.textContent = active.note || '';
    panel.innerHTML = '';
    const list = createEl('div', 'tt-list');
    (active.rows || []).forEach((row) => {
      const item = createEl('div', 'tt-row');
      const info = createEl('div', 'tt-info');
      info.appendChild(createEl('span', 'tt-time', row.time));
      info.appendChild(createEl('span', 'tt-subject', row.subject));
      item.appendChild(info);
      item.appendChild(createEl('span', `tt-badge ${badgeClassForType(row.type)}`, row.type || 'Academics'));
      list.appendChild(item);
    });
    panel.appendChild(list);
  };

  tabBar.innerHTML = '';
  tabs.forEach((tab, idx) => {
    const btn = createEl('button', `tab-btn${idx === 0 ? ' is-active' : ''}`, tab.label);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.id = `tt-tab-${tab.id || idx}`;
    btn.addEventListener('click', () => showTab(idx));
    tabBar.appendChild(btn);
  });
  showTab(0);
}

/* ---------- 5. Fee Structure In-Page Modal ---------- */
function renderFeeModal(feeCfg, contactCfg) {
  const cfg = feeCfg || FALLBACK_CONTENT.feeStructure;
  const sym = cfg.currencySymbol || '₹';
  setText('fee-modal-title', cfg.modalTitle || 'Fee Structure (2027–28)');
  setText('fee-disclaimer-badge', cfg.disclaimer || 'Illustrative Demo Figures — Final fees confirmed at the school office');
  setText('fee-term-sub', `(${cfg.termLabels || 'Jun / Oct / Jan'})`);

  const tbody = document.getElementById('fee-table-body');
  if (tbody) {
    tbody.innerHTML = '';
    (cfg.tuitionRows || []).forEach((row) => {
      const tr = document.createElement('tr');
      const adm = Number(row.admissionFee) || 0;
      const tui = Number(row.annualTuition) || 0;
      const books = Number(row.booksUniform) || 0;
      const act = Number(row.activityFee) || 0;
      const term = Math.round(tui / 3);
      const total = adm + tui + books + act;

      tr.appendChild(createEl('td', '', row.grade));
      tr.appendChild(createEl('td', '', formatINR(adm, sym)));
      tr.appendChild(createEl('td', '', formatINR(tui, sym)));
      tr.appendChild(createEl('td', '', `${formatINR(term, sym)} × 3`));
      tr.appendChild(createEl('td', '', formatINR(books, sym)));
      tr.appendChild(createEl('td', '', formatINR(act, sym)));
      tr.appendChild(createEl('td', '', formatINR(total, sym)));
      tbody.appendChild(tr);
    });
  }

  setText('transport-title', cfg.transportTitle || 'Optional School Transport Slabs');
  const slabsWrap = document.getElementById('transport-slabs');
  if (slabsWrap) {
    slabsWrap.innerHTML = '';
    (cfg.transportSlabs || []).forEach((slab) => {
      const card = createEl('div', 'transport-card');
      card.appendChild(createEl('strong', '', slab.distance));
      card.appendChild(createEl('span', 't-month', slab.monthly));
      card.appendChild(createEl('span', 't-year', slab.annual));
      slabsWrap.appendChild(card);
    });
  }

  const notesList = document.getElementById('fee-notes-list');
  if (notesList) {
    notesList.innerHTML = '';
    (cfg.notes || []).forEach((note) => {
      notesList.appendChild(createEl('li', '', note));
    });
  }

  if (contactCfg?.formUrl) setHref('modal-apply-btn', contactCfg.formUrl);
  const feeWaUrl = buildWhatsAppUrl(
    contactCfg?.whatsappNumber,
    'Hello Meta Minds! I have a question about the 2027–28 fee structure.'
  );
  setHref('modal-whatsapp-btn', feeWaUrl);
}

function setupFeeModal() {
  const modal = document.getElementById('fee-modal');
  if (!modal) return;

  const openModal = (trigger) => {
    lastFocusBeforeModal = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('fee-modal-close')?.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
      lastFocusBeforeModal.focus();
    }
  };

  document.querySelectorAll('[data-open-fee-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });
  document.getElementById('fee-modal-close')?.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close-fee-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  // Modal tabs
  const tTab = document.getElementById('fee-tab-tuition');
  const trTab = document.getElementById('fee-tab-transport');
  const tPanel = document.getElementById('fee-panel-tuition');
  const trPanel = document.getElementById('fee-panel-transport');
  const switchTab = (showTransport) => {
    tTab?.classList.toggle('is-active', !showTransport);
    trTab?.classList.toggle('is-active', showTransport);
    tTab?.setAttribute('aria-selected', String(!showTransport));
    trTab?.setAttribute('aria-selected', String(showTransport));
    if (tPanel) tPanel.hidden = showTransport;
    if (trPanel) trPanel.hidden = !showTransport;
  };
  tTab?.addEventListener('click', () => switchTab(false));
  trTab?.addEventListener('click', () => switchTab(true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* ---------- 6. Interactive Admission Age Calculator ---------- */
function calculateAgeRecommendation() {
  const input = document.getElementById('child-dob');
  const result = document.getElementById('age-calc-result');
  if (!input || !result) return;

  const val = input.value;
  if (!val) {
    result.hidden = false;
    result.classList.add('is-warn');
    result.innerHTML = 'Please choose your child’s <strong>Date of Birth</strong> to check eligibility.';
    return;
  }

  const [by, bm, bd] = val.split('-').map(Number);
  const [cy, cm, cd] = ageCutoffDate.split('-').map(Number);
  const dob = new Date(by, bm - 1, bd);
  const cutoff = new Date(cy, cm - 1, cd);

  if (dob > cutoff) {
    result.hidden = false;
    result.classList.add('is-warn');
    result.innerHTML = 'The selected date is after the cutoff date. Please enter a valid Date of Birth.';
    return;
  }

  let years = cy - by;
  let months = cm - bm;
  if (cd < bd) months -= 1;
  if (months < 0) { years -= 1; months += 12; }

  const classMap = [
    [3, 'Nursery'],
    [4, 'LKG'],
    [5, 'UKG'],
    [6, 'Class 1'],
    [7, 'Class 2'],
    [8, 'Class 3'],
    [9, 'Class 4'],
    [10, 'Class 5'],
  ];

  const cutoffLabel = cutoff.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  result.hidden = false;

  if (years < 3) {
    result.classList.add('is-warn');
    result.innerHTML = `Age on <strong>${cutoffLabel}</strong>: <strong>${years} yr ${months} mo</strong>. Our Nursery program typically welcomes children aged <strong>3+ years</strong>. Feel free to call our office to discuss upcoming batches!`;
  } else if (years >= 11) {
    result.classList.add('is-warn');
    result.innerHTML = `Age on <strong>${cutoffLabel}</strong>: <strong>${years} yr ${months} mo</strong>. Meta Minds currently offers classes up to <strong>Class 5</strong> (around 10–11 years). Please contact our office for guidance.`;
  } else {
    const match = classMap.find((entry) => entry[0] === years);
    const recommended = match ? match[1] : 'Class 5';
    result.classList.remove('is-warn');
    result.innerHTML = `Age on <strong>${cutoffLabel}</strong>: <strong>${years} yr ${months} mo</strong> — Suggested Class: <strong>${recommended}</strong> (English Medium, 2027–28).`;
  }
}

function setupAgeCalculator() {
  const form = document.getElementById('age-calc-form');
  const input = document.getElementById('child-dob');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateAgeRecommendation();
    });
  }
  if (input) {
    input.addEventListener('change', () => {
      if (input.value) calculateAgeRecommendation();
    });
  }
}

/* ---------- 7. Main Content Renderer ---------- */
function renderContent(data) {
  const c = data || FALLBACK_CONTENT;
  const contact = c.contact || FALLBACK_CONTENT.contact;
  const waUrl = buildWhatsAppUrl(contact.whatsappNumber, contact.whatsappMessage);

  // Theme & CMS palette
  applyCmsPalette(c.theme);

  // Title & brand
  if (c.schoolName) {
    document.title = `${c.schoolName} Primary School | English Medium • Nursery to Class 5 • Tirupati`;
    setText('nav-school-name', c.schoolName);
    setText('footer-school-name', c.schoolName);
  }
  if (c.taglineShort) {
    setText('nav-school-subtitle', c.taglineShort);
    setText('footer-school-subtitle', c.taglineShort);
  }

  // Announcement bar
  const ann = c.announcement || {};
  const bar = document.getElementById('announcement-bar');
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('mm_announcement_dismissed') === 'true'; } catch (_) {}
  if (bar) {
    if (ann.enabled === false || dismissed) {
      bar.classList.add('is-hidden');
    } else {
      bar.classList.remove('is-hidden');
      setText('announcement-label', ann.label || 'Update');
      setText('announcement-text', ann.text || '');
      const link = document.getElementById('announcement-link');
      if (link) {
        if (ann.linkText && ann.linkUrl) {
          link.textContent = `${ann.linkText} →`;
          link.setAttribute('href', ann.linkUrl);
          if (/^https?:\/\//i.test(ann.linkUrl)) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
          } else {
            link.removeAttribute('target');
            link.removeAttribute('rel');
          }
          link.style.display = 'inline';
        } else {
          link.style.display = 'none';
        }
      }
    }
  }

  // Hero
  const hero = c.hero || {};
  const badge = document.getElementById('hero-badge');
  if (badge && hero.badge) {
    badge.innerHTML = '';
    badge.appendChild(createEl('span', 'badge-dot'));
    badge.appendChild(createEl('span', '', hero.badge));
  }
  setText('hero-heading', hero.heading || c.schoolName);
  setText('hero-tagline', hero.tagline);
  setText('hero-subtext', hero.subtext);
  setText('hero-primary-btn-text', hero.primaryButtonText || 'Apply for Admission');
  setText('hero-secondary-btn-text', hero.secondaryButtonText || 'Chat on WhatsApp');
  setText('hero-fee-btn-text', hero.feeButtonText || 'View Fee Structure');

  const heroImg = document.getElementById('hero-image');
  if (heroImg && hero.image) {
    heroImg.setAttribute('src', normalizeMediaPath(hero.image));
    if (hero.imageAlt) heroImg.setAttribute('alt', hero.imageAlt);
  }

  if (Array.isArray(hero.quickStats)) {
    const statsWrap = document.getElementById('hero-quick-stats');
    if (statsWrap) {
      statsWrap.innerHTML = '';
      hero.quickStats.forEach((s) => {
        const chip = createEl('div', 'stat-chip glass-card-subtle');
        chip.appendChild(createEl('strong', 'stat-title', s.title));
        chip.appendChild(createEl('span', 'stat-sub', s.subtitle));
        statsWrap.appendChild(chip);
      });
    }
  }

  // Slideshow
  renderSlideshow(c.slideshow);

  // Notice Board
  const nb = c.noticeBoard || {};
  setText('notices-heading', nb.heading);
  setText('notices-subtitle', nb.subtitle);
  if (Array.isArray(nb.notices)) {
    const grid = document.getElementById('notices-grid');
    if (grid) {
      grid.innerHTML = '';
      nb.notices.forEach((n) => {
        const card = createEl('article', 'notice-card surface-card reveal');
        const meta = createEl('div', 'notice-meta');
        meta.appendChild(createEl('span', 'notice-date', n.date));
        const tag = String(n.tag || n.category || 'Update');
        meta.appendChild(createEl('span', `notice-tag tag-${tag.toLowerCase()}`, tag));
        card.appendChild(meta);
        card.appendChild(createEl('h3', '', n.title));
        card.appendChild(createEl('p', '', n.summary || n.description || ''));
        if (n.actionLabel && n.actionUrl) {
          const a = createEl('a', 'notice-action', `${n.actionLabel} →`);
          a.setAttribute('href', n.actionUrl);
          if (/^https?:\/\//i.test(n.actionUrl)) {
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener noreferrer');
          }
          card.appendChild(a);
        }
        grid.appendChild(card);
      });
    }
  }

  // About & Academics
  const about = c.about || {};
  setText('about-eyebrow', about.eyebrow);
  setText('about-heading', about.heading);
  setText('about-description', about.description);
  setText('about-second', about.secondParagraph);
  const currSpan = document.querySelector('#about-curriculum-badge span');
  if (currSpan && about.curriculumBadge) currSpan.textContent = about.curriculumBadge;
  if (Array.isArray(about.programs)) {
    const list = document.getElementById('programs-list');
    if (list) {
      list.innerHTML = '';
      about.programs.forEach((p, idx) => {
        const card = createEl('div', `program-card surface-card program-${(idx % 3) + 1} reveal`);
        card.appendChild(createEl('div', 'program-badge', p.grades));
        card.appendChild(createEl('h3', '', p.title));
        card.appendChild(createEl('p', '', p.description));
        list.appendChild(card);
      });
    }
  }

  // Founder's Welcome
  const f = c.founder || {};
  setText('founder-eyebrow', f.eyebrow);
  setText('founder-heading', f.heading);
  setText('founder-quote', f.quote ? `“${f.quote}”` : '');
  setText('founder-message', f.message);
  setText('founder-name', f.name);
  setText('founder-role', f.role);
  const fImg = document.getElementById('founder-portrait');
  if (fImg && f.portrait) {
    fImg.src = normalizeMediaPath(f.portrait);
    if (f.portraitAlt) fImg.alt = f.portraitAlt;
  }

  // Safety Strip
  const saf = c.safety || {};
  setText('safety-heading', saf.heading);
  setText('safety-subtitle', saf.subtitle);
  if (Array.isArray(saf.items)) {
    const sg = document.getElementById('safety-grid');
    if (sg) {
      sg.innerHTML = '';
      saf.items.forEach((item) => {
        const box = createEl('div', 'safety-item reveal');
        const ic = createEl('div', 'safety-icon', SAFETY_EMOJIS[item.icon] || '🛡️');
        ic.setAttribute('aria-hidden', 'true');
        box.appendChild(ic);
        box.appendChild(createEl('strong', '', item.title));
        box.appendChild(createEl('span', '', item.detail));
        sg.appendChild(box);
      });
    }
  }

  // Facilities
  const fac = c.facilities || {};
  setText('facilities-heading', fac.heading);
  setText('facilities-subtitle', fac.subtitle);
  if (Array.isArray(fac.items)) {
    const fg = document.getElementById('facilities-grid');
    if (fg) {
      fg.innerHTML = '';
      fac.items.forEach((item, idx) => {
        const card = createEl('div', `facility-card surface-card accent-${(idx % 5) + 1} reveal`);
        const iconWrap = createEl('div', 'facility-icon');
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML = FACILITY_ICONS[item.icon] || FACILITY_ICONS.shield;
        card.appendChild(iconWrap);
        card.appendChild(createEl('h3', '', item.title));
        card.appendChild(createEl('p', '', item.description));
        fg.appendChild(card);
      });
    }
  }

  // Timetable
  renderTimetable(c.timetable);

  // Gallery (accessible button inside figure)
  const gal = c.gallery || {};
  setText('gallery-heading', gal.heading);
  setText('gallery-subtitle', gal.subtitle);
  if (Array.isArray(gal.items)) {
    galleryItemsState = gal.items.map((item) => ({
      image: normalizeMediaPath(item.image),
      caption: item.caption || '',
      alt: item.alt || item.caption || 'Meta Minds campus photo',
    }));
    const gg = document.getElementById('gallery-grid');
    if (gg) {
      gg.innerHTML = '';
      galleryItemsState.forEach((item, idx) => {
        const fig = createEl('figure', 'gallery-item surface-card reveal');
        const btn = createEl('button', 'gallery-card-btn');
        btn.type = 'button';
        btn.setAttribute('aria-label', `View ${item.caption}`);
        const wrap = createEl('div', 'gallery-img-wrap');
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt;
        img.loading = 'lazy';
        wrap.appendChild(img);
        btn.appendChild(wrap);
        btn.appendChild(createEl('figcaption', '', item.caption));
        btn.addEventListener('click', () => openLightbox(idx, btn));
        fig.appendChild(btn);
        gg.appendChild(fig);
      });
    }
  }

  // Academic Calendar
  const cal = c.calendar || {};
  setText('calendar-heading', cal.heading);
  setText('calendar-subtitle', cal.subtitle);
  if (Array.isArray(cal.items)) {
    const cg = document.getElementById('calendar-grid');
    if (cg) {
      cg.innerHTML = '';
      cal.items.forEach((item) => {
        const card = createEl('div', 'cal-card');
        const top = createEl('div', 'cal-top');
        top.appendChild(createEl('span', 'cal-date', item.date));
        const typeKey = String(item.type || '').toLowerCase().replace(/\s+/g, '-');
        top.appendChild(createEl('span', `cal-pill type-${typeKey}`, item.type || 'Date'));
        card.appendChild(top);
        card.appendChild(createEl('h3', '', item.title));
        cg.appendChild(card);
      });
    }
  }

  // Admissions & Age Calculator
  const adm = c.admissions || {};
  setText('admissions-badge', adm.badge);
  setText('admissions-heading', adm.heading);
  setText('admissions-subtitle', adm.subtitle);
  setText('admissions-cta-text', adm.ctaText || 'Fill Admission Google Form');
  setText('admissions-fee-btn-text', adm.feeBtnText || 'View Fee Structure');
  setText('admissions-note', adm.eligibilityNote);
  if (Array.isArray(adm.steps)) {
    const stepsEl = document.getElementById('admissions-steps');
    if (stepsEl) {
      stepsEl.innerHTML = '';
      adm.steps.forEach((step, idx) => {
        const li = createEl('li', 'step-item surface-card');
        li.appendChild(createEl('span', 'step-num', idx + 1));
        const body = document.createElement('div');
        body.appendChild(createEl('h3', '', step.title));
        body.appendChild(createEl('p', '', step.description));
        li.appendChild(body);
        stepsEl.appendChild(li);
      });
    }
  }

  const ac = c.ageCalculator || {};
  setText('age-calc-heading', ac.heading);
  setText('age-calc-subtitle', ac.subtitle);
  setText('age-calc-note', ac.cutoffNote);
  if (ac.cutoffDate && /^\d{4}-\d{2}-\d{2}$/.test(ac.cutoffDate)) {
    ageCutoffDate = ac.cutoffDate;
    const dobInput = document.getElementById('child-dob');
    if (dobInput) dobInput.setAttribute('max', ageCutoffDate);
  }

  // Timings
  const timings = c.timings || {};
  setText('timings-hours', timings.hours);
  setText('timings-days', timings.days);
  setText('timings-office', timings.officeHours);
  setText('timings-note', timings.note);
  setText('footer-hours', timings.hours);
  setText('footer-days', timings.days);

  // Fee Modal
  renderFeeModal(c.feeStructure, contact);

  // FAQ Accordion
  const faq = c.faqs || {};
  setText('faq-heading', faq.heading);
  setText('faq-subtitle', faq.subtitle);
  if (Array.isArray(faq.items)) {
    const fl = document.getElementById('faq-list');
    if (fl) {
      fl.innerHTML = '';
      faq.items.forEach((item, idx) => {
        const details = createEl('details', 'faq-item');
        if (idx === 0) details.open = true;
        details.appendChild(createEl('summary', '', item.question));
        details.appendChild(createEl('div', 'faq-answer', item.answer));
        fl.appendChild(details);
      });
    }
  }

  // Contact & Links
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
  if (mapIframe && contact.mapEmbedUrl) mapIframe.setAttribute('src', contact.mapEmbedUrl);

  if (contact.formUrl) {
    setHref('nav-apply-btn', contact.formUrl);
    setHref('hero-apply-btn', contact.formUrl);
    setHref('admissions-apply-btn', contact.formUrl);
  }
  setHref('hero-whatsapp-btn', waUrl);
  setHref('contact-whatsapp-btn', waUrl);
  setHref('floating-whatsapp', waUrl);

  // Footer with auto-updated current year
  const footer = c.footer || {};
  setText('footer-summary', footer.summary);
  const year = new Date().getFullYear();
  const holder = footer.copyrightHolder || 'Meta Minds Primary School, Tirupati. All rights reserved.';
  setText('footer-copyright', `© ${year} ${holder}`);

  observeReveals();
}

/* ---------- 8. Lightbox, Menu, Banner & Scroll Reveal ---------- */
function openLightbox(index, trigger) {
  if (!galleryItemsState.length) return;
  lastFocusBeforeModal = trigger || document.activeElement;
  activeLightboxIndex = (index + galleryItemsState.length) % galleryItemsState.length;
  const item = galleryItemsState[activeLightboxIndex];
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !img || !cap) return;

  img.src = item.image;
  img.alt = item.alt;
  cap.textContent = item.caption;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lightbox-close')?.focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
    lastFocusBeforeModal.focus();
  }
}

function setupLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal) return;
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));
  modal.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', closeLightbox));
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  });
}

function setupAnnouncementBanner() {
  const btn = document.getElementById('announcement-dismiss');
  const bar = document.getElementById('announcement-bar');
  if (!btn || !bar) return;
  btn.addEventListener('click', () => {
    bar.classList.add('is-hidden');
    try { sessionStorage.setItem('mm_announcement_dismissed', 'true'); } catch (_) {}
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function setupStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
  }
  els.forEach((el) => {
    if (!el.classList.contains('is-visible')) revealObserver.observe(el);
  });
}

async function loadSiteContent() {
  try {
    const res = await fetch('./content.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    renderContent(await res.json());
  } catch (err) {
    console.info('Using built-in fallback content:', err.message);
    renderContent(FALLBACK_CONTENT);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-ready');
  runSplashLoader();
  setupThemeToggle();
  setupAnnouncementBanner();
  setupMobileMenu();
  setupStickyHeader();
  setupCarouselControls();
  setupFeeModal();
  setupAgeCalculator();
  setupLightbox();
  loadSiteContent();
});
