/* =========================================================
   Meta Minds Primary School — Interactive Script
   • Loads ./content.json (with full FALLBACK_CONTENT for file://)
   • Gemini-Style Shimmer Loader on Images (No Initial Splash!)
   • 6 CMS Color Palettes + Optional Hex Overrides + Dark Mode
   • Swipeable Campus Highlights Carousel (5s auto-advance)
   • 8 Separate Grade Weekly Timetable Tables (Nursery–Class 5)
   • Real Downloads: Fee Sheet (CSV / PDF) & Timetables (CSV / PDF)
   • In-Page Admission Form -> Private Google Sheet (Apps Script) + WhatsApp + CSV
   • In-Page Fee Structure Modal (2 tabs, auto ₹ totals)
   • Interactive Admission Age Calculator & FAQ Accordion
   ========================================================= */

const VALID_PALETTES = ['sunshine', 'ocean', 'mint', 'berry', 'sunset', 'forest'];
const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

const FALLBACK_TIMETABLE_GRADES = [
  {
    id: 'nursery',
    label: 'Nursery',
    note: 'Gentle play-based English Medium schedule with rhymes, sensory play, storytelling, extra snacks, and joyful routines.',
    rows: [
      { time: '9:00 – 9:20 AM', type: 'Assembly', mon: 'Welcome & Prayer', tue: 'Action Songs', wed: 'Welcome & Prayer', thu: 'Good Habits Talk', fri: 'Action Songs', sat: 'Cheerful Assembly' },
      { time: '9:20 – 10:10 AM', type: 'Academics', mon: 'Circle Time & ABC', tue: 'English Rhymes', wed: 'Alphabet Tracing', thu: 'Picture Talk', fri: 'Phonics Sounds', sat: 'Story & Show-Tell' },
      { time: '10:10 – 10:35 AM', type: 'Break', mon: 'Fruit Snack Break', tue: 'Fruit Snack Break', wed: 'Fruit Snack Break', thu: 'Fruit Snack Break', fri: 'Fruit Snack Break', sat: 'Fruit Snack Break' },
      { time: '10:35 – 11:25 AM', type: 'Academics', mon: 'Shapes & Colors', tue: 'Counting 1–10', wed: 'Big / Small Play', thu: 'Number Rhymes', fri: 'Sorting Beads', sat: 'Puzzle Corner' },
      { time: '11:25 – 12:15 PM', type: 'Activity', mon: 'Outdoor Play', tue: 'Music & Dance', wed: 'Outdoor Play', thu: 'Yoga Stretches', fri: 'Outdoor Play', sat: 'Fun Games' },
      { time: '12:15 – 1:05 PM', type: 'Break', mon: 'Lunch & Quiet Time', tue: 'Lunch & Quiet Time', wed: 'Lunch & Quiet Time', thu: 'Lunch & Quiet Time', fri: 'Lunch & Quiet Time', sat: 'Lunch & Quiet Time' },
      { time: '1:05 – 1:55 PM', type: 'Activity', mon: 'Clay Modeling', tue: 'Finger Painting', wed: 'Paper Tearing', thu: 'Crayon Coloring', fri: 'Craft Activity', sat: 'Puppet Show' },
      { time: '1:55 – 2:45 PM', type: 'Language', mon: 'Telugu Oral Rhymes', tue: 'Story Corner', wed: 'Telugu Oral Words', thu: 'English Flashcards', fri: 'Story Corner', sat: 'Moral Story' },
      { time: '2:45 – 3:05 PM', type: 'Break', mon: 'Snack & Water', tue: 'Snack & Water', wed: 'Snack & Water', thu: 'Snack & Water', fri: 'Snack & Water', sat: 'Snack & Water' },
      { time: '3:05 – 4:00 PM', type: 'Activity', mon: 'Smart Board Videos', tue: 'Free Toy Play', wed: 'Smart Board Songs', thu: 'Blocks & Building', fri: 'Nature Walk', sat: 'Pack-Up & Games' },
    ],
  },
  {
    id: 'lkg',
    label: 'LKG',
    note: 'Building early English phonics, pre-writing strokes, numbers, and joyful Telugu oral vocabulary.',
    rows: [
      { time: '9:00 – 9:20 AM', type: 'Assembly', mon: 'Morning Assembly', tue: 'Rhyme & Rhythm', wed: 'Morning Assembly', thu: 'Good Manners', fri: 'Morning Assembly', sat: 'Talent Circle' },
      { time: '9:20 – 10:15 AM', type: 'Academics', mon: 'English Phonics', tue: 'Letter Writing', wed: 'English Reading', thu: 'Rhymes & Speaking', fri: 'Sight Words', sat: 'English Fun Quiz' },
      { time: '10:15 – 10:35 AM', type: 'Break', mon: 'Fruit & Water Break', tue: 'Fruit & Water Break', wed: 'Fruit & Water Break', thu: 'Fruit & Water Break', fri: 'Fruit & Water Break', sat: 'Fruit & Water Break' },
      { time: '10:35 – 11:30 AM', type: 'Academics', mon: 'Numbers 1–50', tue: 'Shapes & Patterns', wed: 'Number Writing', thu: 'Counting Objects', fri: 'Math Games', sat: 'Number Puzzles' },
      { time: '11:30 – 12:15 PM', type: 'Language', mon: 'Telugu Oral & Song', tue: 'Telugu Letters', wed: 'Telugu Oral & Song', thu: 'Hindi Oral Rhymes', fri: 'Telugu Words', sat: 'Reading Corner' },
      { time: '12:15 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Academics', mon: 'My World (EVS)', tue: 'Animals & Birds', wed: 'Colors & Seasons', thu: 'Smart Board EVS', fri: 'Good Habits', sat: 'Nature Observation' },
      { time: '1:55 – 2:45 PM', type: 'Activity', mon: 'Art & Coloring', tue: 'Outdoor Play', wed: 'Clay & Craft', thu: 'Outdoor Play', fri: 'Music & Dance', sat: 'Group Games' },
      { time: '2:45 – 3:05 PM', type: 'Break', mon: 'Afternoon Break', tue: 'Afternoon Break', wed: 'Afternoon Break', thu: 'Afternoon Break', fri: 'Afternoon Break', sat: 'Afternoon Break' },
      { time: '3:05 – 4:00 PM', type: 'Activity', mon: 'Storytelling', tue: 'Smart Board Fun', wed: 'Building Blocks', thu: 'Action Games', fri: 'Craft Showcase', sat: 'Weekly Recap' },
    ],
  },
  {
    id: 'ukg',
    label: 'UKG',
    note: 'Strong bridge from Early Years into Class 1 with reading fluency, simple addition, Telugu & introductory Hindi.',
    rows: [
      { time: '9:00 – 9:20 AM', type: 'Assembly', mon: 'Assembly & Pledge', tue: 'Thought of Day', wed: 'Assembly & Pledge', thu: 'Values Story', fri: 'Assembly & Pledge', sat: 'Show & Tell' },
      { time: '9:20 – 10:15 AM', type: 'Academics', mon: 'English Phonics', tue: '3-Letter Words', wed: 'Sentence Reading', thu: 'Cursive Practice', fri: 'Dictation & Story', sat: 'Spoken English' },
      { time: '10:15 – 10:35 AM', type: 'Break', mon: 'Snack Break', tue: 'Snack Break', wed: 'Snack Break', thu: 'Snack Break', fri: 'Snack Break', sat: 'Snack Break' },
      { time: '10:35 – 11:30 AM', type: 'Academics', mon: 'Numbers 1–100', tue: 'Simple Addition', wed: 'Simple Subtraction', thu: 'Time & Coins', fri: 'Shapes & Sizes', sat: 'Math Worksheets' },
      { time: '11:30 – 12:20 PM', type: 'Language', mon: 'Telugu Achulu', tue: 'Telugu Hallulu', wed: 'Hindi Swar Intro', thu: 'Telugu Reading', fri: 'Hindi Oral Words', sat: 'Library Stories' },
      { time: '12:20 – 1:10 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:10 – 2:00 PM', type: 'Academics', mon: 'EVS: My Family', tue: 'EVS: Plants', wed: 'Smart Board Quiz', thu: 'EVS: Helpers', fri: 'EVS: Cleanliness', sat: 'Project Corner' },
      { time: '2:00 – 2:45 PM', type: 'Activity', mon: 'Drawing & Craft', tue: 'Music & Dance', wed: 'Outdoor Play', thu: 'Yoga & Balance', fri: 'Origami Craft', sat: 'Team Play' },
      { time: '2:45 – 3:05 PM', type: 'Break', mon: 'Water & Rest', tue: 'Water & Rest', wed: 'Water & Rest', thu: 'Water & Rest', fri: 'Water & Rest', sat: 'Water & Rest' },
      { time: '3:05 – 4:00 PM', type: 'Activity', mon: 'Guided Play', tue: 'Flashcard Games', wed: 'Reading Circle', thu: 'Outdoor Sports', fri: 'Smart Board Story', sat: 'Diary & Revision' },
    ],
  },
  {
    id: 'class-1',
    label: 'Class 1',
    note: 'English Medium AP State Board foundation building fluent reading, writing, arithmetic, Telugu & Hindi basics.',
    rows: [
      { time: '9:00 – 9:25 AM', type: 'Assembly', mon: 'Prayer & News', tue: 'Prayer & Values', wed: 'Prayer & News', thu: 'English Poem', fri: 'Prayer & Values', sat: 'Student Assembly' },
      { time: '9:25 – 10:15 AM', type: 'Academics', mon: 'English Literature', tue: 'English Grammar', wed: 'English Reading', thu: 'English Writing', fri: 'English Speaking', sat: 'Spellings & Quiz' },
      { time: '10:15 – 10:35 AM', type: 'Break', mon: 'Morning Break', tue: 'Morning Break', wed: 'Morning Break', thu: 'Morning Break', fri: 'Morning Break', sat: 'Morning Break' },
      { time: '10:35 – 11:25 AM', type: 'Academics', mon: 'Mathematics', tue: 'Mathematics', wed: 'Mental Math', thu: 'Mathematics', fri: 'Math Activity', sat: 'Number Lab' },
      { time: '11:25 – 12:15 PM', type: 'Language', mon: 'Telugu', tue: 'Telugu', wed: 'Hindi', thu: 'Telugu', fri: 'Hindi', sat: 'Telugu Stories' },
      { time: '12:15 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Academics', mon: 'EVS', tue: 'EVS (Smart Board)', wed: 'EVS', thu: 'EVS Activity', fri: 'General Knowledge', sat: 'Art & Craft' },
      { time: '1:55 – 2:45 PM', type: 'Language', mon: 'Handwriting', tue: 'Hindi Basics', wed: 'Reading Corner', thu: 'Spoken English', fri: 'Library', sat: 'Music / Dance' },
      { time: '2:45 – 3:00 PM', type: 'Break', mon: 'Water & Rest', tue: 'Water & Rest', wed: 'Water & Rest', thu: 'Water & Rest', fri: 'Water & Rest', sat: 'Water & Rest' },
      { time: '3:00 – 4:00 PM', type: 'Activity', mon: 'Sports & Play', tue: 'Drawing & Craft', wed: 'Smart Board Fun', thu: 'Sports & Yoga', fri: 'Club Activities', sat: 'Weekly Revision' },
    ],
  },
  {
    id: 'class-2',
    label: 'Class 2',
    note: 'Strengthening comprehension, core math operations, AP State Board EVS, Telugu writing & Hindi conversation.',
    rows: [
      { time: '9:00 – 9:25 AM', type: 'Assembly', mon: 'Prayer & Pledge', tue: 'Prayer & Thought', wed: 'Prayer & News', thu: 'Telugu Song', fri: 'Prayer & Pledge', sat: 'Class Showcase' },
      { time: '9:25 – 10:15 AM', type: 'Academics', mon: 'Mathematics', tue: 'Mathematics', wed: 'Mathematics', thu: 'Mental Math', fri: 'Mathematics', sat: 'Math Puzzles' },
      { time: '10:15 – 10:35 AM', type: 'Break', mon: 'Morning Break', tue: 'Morning Break', wed: 'Morning Break', thu: 'Morning Break', fri: 'Morning Break', sat: 'Morning Break' },
      { time: '10:35 – 11:25 AM', type: 'Academics', mon: 'English Prose', tue: 'English Grammar', wed: 'English Reading', thu: 'English Poem', fri: 'Spoken English', sat: 'Story Writing' },
      { time: '11:25 – 12:15 PM', type: 'Language', mon: 'Telugu', tue: 'Hindi', wed: 'Telugu', thu: 'Hindi', fri: 'Telugu', sat: 'Hindi Rhymes' },
      { time: '12:15 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Academics', mon: 'EVS', tue: 'EVS', wed: 'EVS (Smart Board)', thu: 'EVS Notebook', fri: 'GK & Values', sat: 'Science Fun' },
      { time: '1:55 – 2:45 PM', type: 'Activity', mon: 'Computer Intro', tue: 'Art & Craft', wed: 'Reading Corner', thu: 'Music & Dance', fri: 'Handwriting', sat: 'Library' },
      { time: '2:45 – 3:00 PM', type: 'Break', mon: 'Water & Rest', tue: 'Water & Rest', wed: 'Water & Rest', thu: 'Water & Rest', fri: 'Water & Rest', sat: 'Water & Rest' },
      { time: '3:00 – 4:00 PM', type: 'Activity', mon: 'Outdoor Games', tue: 'Yoga & Drills', wed: 'Creative Club', thu: 'Outdoor Games', fri: 'Smart Board Quiz', sat: 'Revision & Diary' },
    ],
  },
  {
    id: 'class-3',
    label: 'Class 3',
    note: 'Concept-rich AP State Board subjects across English, Telugu, Hindi, Math, EVS & interactive Smart Board modules.',
    rows: [
      { time: '9:00 – 9:25 AM', type: 'Assembly', mon: 'Assembly & News', tue: 'Assembly & Values', wed: 'Assembly & News', thu: 'Quiz Morning', fri: 'Assembly & Pledge', sat: 'Talent Spot' },
      { time: '9:25 – 10:15 AM', type: 'Academics', mon: 'English', tue: 'English Grammar', wed: 'English', thu: 'English Comp.', fri: 'English', sat: 'Reading & Debate' },
      { time: '10:15 – 10:30 AM', type: 'Break', mon: 'Short Break', tue: 'Short Break', wed: 'Short Break', thu: 'Short Break', fri: 'Short Break', sat: 'Short Break' },
      { time: '10:30 – 11:25 AM', type: 'Academics', mon: 'Mathematics', tue: 'Mathematics', wed: 'Mathematics', thu: 'Math Lab', fri: 'Mathematics', sat: 'Olympiad Math' },
      { time: '11:25 – 12:20 PM', type: 'Academics', mon: 'EVS (Smart Board)', tue: 'EVS', wed: 'EVS', thu: 'EVS Project', fri: 'EVS', sat: 'GK & Current' },
      { time: '12:20 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Language', mon: 'Telugu', tue: 'Telugu', wed: 'Telugu Grammar', thu: 'Telugu', fri: 'Telugu', sat: 'Telugu Reading' },
      { time: '1:55 – 2:45 PM', type: 'Language', mon: 'Hindi', tue: 'Hindi', wed: 'Hindi', thu: 'Hindi', fri: 'Spoken English', sat: 'Art & Craft' },
      { time: '2:45 – 3:00 PM', type: 'Break', mon: 'Afternoon Break', tue: 'Afternoon Break', wed: 'Afternoon Break', thu: 'Afternoon Break', fri: 'Afternoon Break', sat: 'Afternoon Break' },
      { time: '3:00 – 4:00 PM', type: 'Activity', mon: 'Sports & PT', tue: 'Computer Basics', wed: 'Library', thu: 'Sports & Yoga', fri: 'Activity Club', sat: 'Weekly Revision' },
    ],
  },
  {
    id: 'class-4',
    label: 'Class 4',
    note: 'Deepening AP State Board problem-solving, Science/EVS experiments, fluent trilingual skills & teamwork.',
    rows: [
      { time: '9:00 – 9:25 AM', type: 'Assembly', mon: 'Assembly & News', tue: 'Values & Thought', wed: 'Assembly & News', thu: 'Science Fact', fri: 'Assembly & Pledge', sat: 'Open Stage' },
      { time: '9:25 – 10:15 AM', type: 'Academics', mon: 'Mathematics', tue: 'Mathematics', wed: 'Mathematics', thu: 'Mathematics', fri: 'Math Practice', sat: 'Problem Lab' },
      { time: '10:15 – 10:30 AM', type: 'Break', mon: 'Short Break', tue: 'Short Break', wed: 'Short Break', thu: 'Short Break', fri: 'Short Break', sat: 'Short Break' },
      { time: '10:30 – 11:25 AM', type: 'Academics', mon: 'Science / EVS', tue: 'EVS (Smart Board)', wed: 'Science / EVS', thu: 'Science Activity', fri: 'Social Studies', sat: 'Map & Atlas Fun' },
      { time: '11:25 – 12:20 PM', type: 'Academics', mon: 'English', tue: 'English Grammar', wed: 'English Reading', thu: 'English', fri: 'English Writing', sat: 'Spoken English' },
      { time: '12:20 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Language', mon: 'Telugu', tue: 'Telugu Grammar', wed: 'Telugu', thu: 'Telugu', fri: 'Telugu', sat: 'Hindi Story' },
      { time: '1:55 – 2:45 PM', type: 'Language', mon: 'Hindi', tue: 'Hindi', wed: 'Hindi Grammar', thu: 'Hindi', fri: 'GK & Quiz', sat: 'Art & Design' },
      { time: '2:45 – 3:00 PM', type: 'Break', mon: 'Afternoon Break', tue: 'Afternoon Break', wed: 'Afternoon Break', thu: 'Afternoon Break', fri: 'Afternoon Break', sat: 'Afternoon Break' },
      { time: '3:00 – 4:00 PM', type: 'Activity', mon: 'Computer Lab', tue: 'Sports & PT', wed: 'Library & Notes', thu: 'Music / Club', fri: 'Sports & Yoga', sat: 'Weekly Test Prep' },
    ],
  },
  {
    id: 'class-5',
    label: 'Class 5',
    note: 'Preparing confident English Medium scholars for upper school with strong AP State Board mastery and study skills.',
    rows: [
      { time: '9:00 – 9:25 AM', type: 'Assembly', mon: 'Assembly & News', tue: 'Values & Speech', wed: 'Assembly & News', thu: 'GK Spotlight', fri: 'Assembly & Pledge', sat: 'Student Forum' },
      { time: '9:25 – 10:15 AM', type: 'Academics', mon: 'Mathematics', tue: 'Mathematics', wed: 'Mathematics', thu: 'Geometry / Lab', fri: 'Mathematics', sat: 'Math Reasoning' },
      { time: '10:15 – 10:30 AM', type: 'Break', mon: 'Short Break', tue: 'Short Break', wed: 'Short Break', thu: 'Short Break', fri: 'Short Break', sat: 'Short Break' },
      { time: '10:30 – 11:25 AM', type: 'Academics', mon: 'English Literature', tue: 'English Grammar', wed: 'Comprehension', thu: 'English Essay', fri: 'English', sat: 'Debate & Speech' },
      { time: '11:25 – 12:20 PM', type: 'Academics', mon: 'Science / EVS', tue: 'Social / Map Work', wed: 'Smart Board Sci.', thu: 'Science / EVS', fri: 'Project Work', sat: 'GK & Current' },
      { time: '12:20 – 1:05 PM', type: 'Break', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', sat: 'Lunch Break' },
      { time: '1:05 – 1:55 PM', type: 'Language', mon: 'Telugu', tue: 'Telugu', wed: 'Telugu Grammar', thu: 'Telugu', fri: 'Telugu', sat: 'Telugu Essay' },
      { time: '1:55 – 2:45 PM', type: 'Language', mon: 'Hindi', tue: 'Hindi Grammar', wed: 'Hindi', thu: 'Hindi', fri: 'Computer / Tech', sat: 'Art & Craft' },
      { time: '2:45 – 3:00 PM', type: 'Break', mon: 'Afternoon Break', tue: 'Afternoon Break', wed: 'Afternoon Break', thu: 'Afternoon Break', fri: 'Afternoon Break', sat: 'Afternoon Break' },
      { time: '3:00 – 4:00 PM', type: 'Activity', mon: 'Sports & PT', tue: 'Library & Study', wed: 'Sports & Yoga', thu: 'Science / Art Club', fri: 'Sports & Games', sat: 'Weekly Revision' },
    ],
  },
];

const FALLBACK_CONTENT = {
  schoolName: 'Meta Minds',
  taglineShort: 'English Medium • Tirupati',
  theme: { palette: 'sunshine', customPrimary: '', customSecondary: '', customAccent: '' },
  announcement: {
    enabled: true,
    label: 'Admissions Open soon',
    text: 'Enrollments open for Academic Year 2027–28 — English Medium • Nursery to Class 5 (Limited seats per class)!',
    linkText: 'See Admissions',
    linkUrl: '#admissions',
  },
  hero: {
    badge: 'English Medium • AP State Board • Nursery to Class 5',
    heading: 'Meta Minds',
    tagline: 'Where Curious Little Minds Grow Bright, Confident & Happy.',
    subtext: 'A warm, joyful, and safe English Medium primary school in Tirupati blending strong Andhra Pradesh State Board foundations with Telugu & Hindi, playful discovery, and caring mentorship.',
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
      { date: '22 Dec 2026', tag: 'Admissions', title: 'Admissions Open for 2027–28 Academic Year', summary: 'English Medium applications are now open for Nursery, LKG, UKG, and Classes 1 to 5 under the AP State Board curriculum.', actionLabel: 'Open Admission Form', actionUrl: '#apply' },
      { date: '09 Jan 2027', tag: 'Event', title: 'Parent Campus Walk-Through & Open House', summary: 'Meet our caring teachers, tour the smart classrooms and play area, and review daily routines from 10:00 AM to 1:00 PM.', actionLabel: 'Book a Visit on WhatsApp', actionUrl: 'https://wa.me/919876543210?text=Hello%20Meta%20Minds!%20I%20would%20like%20to%20book%20a%20campus%20visit%20for%20the%202027-28%20academic%20year.' },
      { date: '25 Jan 2027', tag: 'Update', title: 'Fee Sheet & Class Timetables Available', summary: 'View or download illustrative 2027–28 fee sheets and separate Monday–Saturday timetables for every grade from Nursery to Class 5.', actionLabel: 'View Timetables', actionUrl: '#timetable' },
    ],
  },
  about: {
    eyebrow: 'About Meta Minds',
    heading: 'A Caring Beginning for Lifelong Learning',
    description: 'Meta Minds is a newly established English Medium primary school in Tirupati created with one simple promise: every child deserves to feel safe, noticed, and excited to walk into school every morning.',
    secondParagraph: 'Following the Andhra Pradesh State Board curriculum from Nursery through Class 5, we build strong English communication, reading, writing, and numeracy foundations alongside Telugu & Hindi language learning, storytelling, smart visuals, creative activities, and everyday values.',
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
    message: "As a parent and educator, I know choosing your child's first school is a deeply personal decision. At Meta Minds, we built a calm, sunlit campus where English Medium excellence meets strong Telugu & Hindi roots, caring attention, and joyful discovery—so your little one grows confident, kind, and truly eager to learn every single day.",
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
    heading: 'Class-Wise Weekly Timetable',
    subtitle: 'Separate Monday to Saturday timetables (9:00 AM – 4:00 PM) for every grade from Nursery to Class 5. Download as CSV or print to PDF anytime.',
    grades: FALLBACK_TIMETABLE_GRADES,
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
    termLabels: 'Jun / Oct / Jan',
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
    subtitle: 'Joining the Meta Minds family for 2027–28 is simple, friendly, and transparent. Submit your inquiry right here or download the fee sheet.',
    badge: 'Now Enrolling 2027–28 • English Medium',
    ctaText: 'Apply for Admission',
    feeBtnText: 'View Fee Structure',
    steps: [
      { title: 'Submit Admission Inquiry', description: 'Click Apply for Admission to enter student & parent details. Submissions save directly to our private school Google Sheet (once connected) or send via WhatsApp.' },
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
      { question: 'How does the 3-term fee payment schedule work?', answer: "Annual tuition can be paid easily across three equal installments in June, October, and January. Click 'View Fee Structure' in the Admissions section to view or download illustrative 2027–28 estimates." },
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
    admissionWebhookUrl: 'https://script.google.com/macros/s/AKfycbzSb17_-wqvcD-7kJqU68V5Nj61WBcPoqi1qig1Uv_DydRC_8QaMcbvq-CjzaNCwQYbGA/exec',
    formUrl: '',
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

let currentSiteContent = FALLBACK_CONTENT;
let galleryItemsState = [];
let activeLightboxIndex = 0;
let lastFocusBeforeModal = null;
let carouselState = { index: 0, count: 0, timer: null, paused: false };
let activeGradeIndex = 0;
let timetableGrades = FALLBACK_TIMETABLE_GRADES;
let ageCutoffDate = '2027-03-31';
let lastSubmittedApplication = null;

/* ---------- Core Helpers ---------- */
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

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatINR(num, symbol = '₹') {
  const n = Number(num) || 0;
  return `${symbol}${n.toLocaleString('en-IN')}`;
}

function csvCell(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function downloadCsv(filename, rows) {
  const csv = '\uFEFF' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openPrintableSheet(title, bodyHtml, landscape = false) {
  const win = window.open('', '_blank', 'width=1024,height=760');
  if (!win) {
    window.print();
    return;
  }
  const school = currentSiteContent.schoolName || 'Meta Minds';
  const contact = currentSiteContent.contact || FALLBACK_CONTENT.contact;
  const timings = currentSiteContent.timings || FALLBACK_CONTENT.timings;
  win.document.write(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${escapeHtml(title)}</title>
    <style>
      @page { size: ${landscape ? 'A4 landscape' : 'A4 portrait'}; margin: 14mm; }
      body { font-family: Arial, sans-serif; color: #133c55; margin: 0; padding: 12px; }
      .head { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #ffb703; padding-bottom: 10px; margin-bottom: 14px; }
      h1 { margin: 0; font-size: 20px; }
      .sub { font-size: 12px; color: #475569; margin-top: 3px; }
      .meta { text-align: right; font-size: 11px; color: #475569; line-height: 1.4; }
      h2 { font-size: 15px; margin: 14px 0 8px; }
      .badge { display: inline-block; padding: 3px 8px; background: #ffecec; color: #b91c1c; font-size: 11px; font-weight: bold; border-radius: 4px; margin-bottom: 10px; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: ${landscape ? '11px' : '12px'}; }
      th, td { border: 1px solid #cbd5e1; padding: 7px 8px; text-align: ${landscape ? 'center' : 'right'}; }
      th:first-child, td:first-child { text-align: left; font-weight: bold; }
      thead th { background: #133c55; color: #fff; }
      tr.row-break td { background: #fff4d1; }
      tr.row-activity td { background: #e4f8f5; }
      tr.row-language td { background: #fce7f3; }
      tr.row-assembly td { background: #f2edff; }
      tr.row-academics td { background: #eef8fc; }
      ul { font-size: 12px; line-height: 1.5; margin: 6px 0 0; padding-left: 18px; }
      .print-btn { margin-bottom: 12px; padding: 8px 14px; background: #133c55; color: #fff; border: 0; border-radius: 6px; cursor: pointer; font-weight: bold; }
      @media print { .print-btn { display: none; } }
    </style></head><body>
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    <div class="head">
      <div>
        <h1>${escapeHtml(school)} Primary School</h1>
        <div class="sub">English Medium • Andhra Pradesh State Board • Nursery to Class 5 (Telugu &amp; Hindi Taught)</div>
      </div>
      <div class="meta">
        <div>${escapeHtml(contact.phoneDisplay || '')} • ${escapeHtml(contact.email || '')}</div>
        <div>${escapeHtml(contact.addressLine2 || 'Tirupati, Andhra Pradesh')}</div>
        <div>Timings: ${escapeHtml(timings.hours || '9:00 AM – 4:00 PM')} (${escapeHtml(timings.days || 'Mon–Sat')})</div>
      </div>
    </div>
    ${bodyHtml}
    <script>window.addEventListener('load', function(){ setTimeout(function(){ window.print(); }, 250); });<\/script>
  </body></html>`);
  win.document.close();
}

/* ---------- 1. Gemini-Style Shimmer for Loading Images ---------- */
function attachImageShimmer(root = document) {
  const wraps = root.querySelectorAll('.img-shimmer');
  wraps.forEach((wrap) => {
    const img = wrap.querySelector('img');
    if (!img) return;
    if (wrap.dataset.shimmerBound === 'true') {
      if (img.complete && img.naturalWidth > 0) wrap.classList.add('is-loaded');
      return;
    }
    wrap.dataset.shimmerBound = 'true';

    const markLoaded = () => wrap.classList.add('is-loaded');

    if (img.complete && img.naturalWidth > 0) {
      // Tiny delay so first-paint shimmer gracefully clears without flash
      window.requestAnimationFrame(() => markLoaded());
      return;
    }

    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
    // Safety net: never leave an image hidden forever
    window.setTimeout(markLoaded, 4000);
  });
}

/* ---------- 2. Dark Mode & CMS Color Palettes ---------- */
function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return { r: parseInt(c.slice(0, 2), 16), g: parseInt(c.slice(2, 4), 16), b: parseInt(c.slice(4, 6), 16) };
}
function darkenHex(hex, f = 0.16) {
  const { r, g, b } = hexToRgb(hex);
  const d = (v) => Math.max(0, Math.round(v * (1 - f)));
  return `#${[d(r), d(g), d(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
function contrastInk(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#133c55' : '#ffffff';
}
function softTint(hex, alpha = 0.16) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applyThemeMode(mode, persist = false) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  if (persist) {
    try { localStorage.setItem('mm_theme_mode', next); } catch (_) {}
  }
}

function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  applyThemeMode(document.documentElement.getAttribute('data-theme') || 'light', false);
  btn?.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyThemeMode(now, true);
  });
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', (e) => {
      let saved = null;
      try { saved = localStorage.getItem('mm_theme_mode'); } catch (_) {}
      if (!saved) applyThemeMode(e.matches ? 'dark' : 'light', false);
    });
  }
}

function applyCmsPalette(themeCfg) {
  const cfg = themeCfg || {};
  const preset = VALID_PALETTES.includes(String(cfg.palette).toLowerCase()) ? String(cfg.palette).toLowerCase() : 'sunshine';
  document.documentElement.setAttribute('data-palette', preset);

  const root = document.documentElement.style;
  ['--primary', '--primary-dark', '--primary-ink', '--primary-soft', '--orb-1',
   '--secondary', '--secondary-dark', '--secondary-soft', '--orb-2',
   '--accent', '--accent-dark', '--accent-soft', '--orb-3'].forEach((p) => root.removeProperty(p));

  const setRole = (role, hex) => {
    if (!hex || !HEX_REGEX.test(hex.trim())) return;
    const h = hex.trim();
    root.setProperty(`--${role}`, h);
    root.setProperty(`--${role}-dark`, darkenHex(h, 0.16));
    root.setProperty(`--${role}-soft`, softTint(h, 0.16));
    if (role === 'primary') {
      root.setProperty('--primary-ink', contrastInk(h));
      root.setProperty('--orb-1', softTint(h, 0.25));
      document.getElementById('meta-theme-color')?.setAttribute('content', h);
    } else if (role === 'secondary') {
      root.setProperty('--orb-2', softTint(h, 0.22));
    } else if (role === 'accent') {
      root.setProperty('--orb-3', softTint(h, 0.18));
    }
  };
  setRole('primary', cfg.customPrimary);
  setRole('secondary', cfg.customSecondary);
  setRole('accent', cfg.customAccent);
}

/* ---------- 3. Campus Highlights Carousel ---------- */
function goToSlide(index) {
  const track = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  if (!track || carouselState.count === 0) return;
  carouselState.index = (index + carouselState.count) % carouselState.count;
  track.style.transform = `translateX(-${carouselState.index * 100}%)`;
  dotsWrap?.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === carouselState.index);
    dot.setAttribute('aria-selected', String(i === carouselState.index));
  });
}

function startCarouselTimer() {
  if (carouselState.timer) window.clearInterval(carouselState.timer);
  carouselState.timer = null;
  if (carouselState.count <= 1) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  carouselState.timer = window.setInterval(() => {
    if (!carouselState.paused) goToSlide(carouselState.index + 1);
  }, 5000);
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
    const fig = createEl('figure', 'carousel-slide img-shimmer');
    const img = document.createElement('img');
    img.src = normalizeMediaPath(s.image);
    img.alt = s.alt || s.caption || 'Meta Minds campus highlight';
    img.loading = 'eager';
    fig.appendChild(img);
    if (s.caption) fig.appendChild(createEl('figcaption', 'carousel-caption glass-caption', s.caption));
    track.appendChild(fig);

    const dot = createEl('button', `carousel-dot${idx === 0 ? ' is-active' : ''}`);
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.setAttribute('aria-selected', String(idx === 0));
    dot.addEventListener('click', () => { goToSlide(idx); startCarouselTimer(); });
    dotsWrap.appendChild(dot);
  });

  attachImageShimmer(track);
  carouselState.count = slides.length;
  carouselState.index = 0;
  goToSlide(0);
  startCarouselTimer();
}

function setupCarouselControls() {
  const c = document.getElementById('carousel');
  if (!c) return;
  document.getElementById('carousel-prev')?.addEventListener('click', () => { goToSlide(carouselState.index - 1); startCarouselTimer(); });
  document.getElementById('carousel-next')?.addEventListener('click', () => { goToSlide(carouselState.index + 1); startCarouselTimer(); });
  c.addEventListener('mouseenter', () => { carouselState.paused = true; });
  c.addEventListener('mouseleave', () => { carouselState.paused = false; });
  c.addEventListener('focusin', () => { carouselState.paused = true; });
  c.addEventListener('focusout', () => { carouselState.paused = false; });
  c.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { goToSlide(carouselState.index - 1); startCarouselTimer(); }
    if (e.key === 'ArrowRight') { goToSlide(carouselState.index + 1); startCarouselTimer(); }
  });
  let sx = 0, down = false;
  c.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; down = true; carouselState.paused = true; }, { passive: true });
  c.addEventListener('touchend', (e) => {
    if (!down) return;
    const dx = e.changedTouches[0].clientX - sx;
    down = false; carouselState.paused = false;
    if (Math.abs(dx) > 42) { goToSlide(carouselState.index + (dx < 0 ? 1 : -1)); startCarouselTimer(); }
  }, { passive: true });
}

/* ---------- 4. Separate Grade Timetable Tables (Nursery – Class 5) ---------- */
function rowTypeClass(typeStr) {
  const t = String(typeStr || '').toLowerCase();
  if (t.includes('break') || t.includes('lunch')) return 'tt-row-break';
  if (t.includes('activity') || t.includes('play')) return 'tt-row-activity';
  if (t.includes('language')) return 'tt-row-language';
  if (t.includes('assembly')) return 'tt-row-assembly';
  return 'tt-row-academics';
}

function renderTimetableGrade(idx) {
  activeGradeIndex = idx;
  const tabBar = document.getElementById('timetable-tabs');
  const noteEl = document.getElementById('timetable-note');
  const panel = document.getElementById('timetable-panel');
  const grade = timetableGrades[idx];
  if (!panel || !grade) return;

  tabBar?.querySelectorAll('.tab-btn').forEach((btn, i) => {
    const sel = i === idx;
    btn.classList.toggle('is-active', sel);
    btn.setAttribute('aria-selected', String(sel));
    btn.setAttribute('tabindex', sel ? '0' : '-1');
  });

  if (noteEl) noteEl.textContent = `${grade.label} (Mon–Sat, 9:00 AM – 4:00 PM) — ${grade.note || ''}`;

  const wrap = createEl('div', 'tt-table-wrap');
  const table = createEl('table', 'tt-table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].forEach((d) => {
    hr.appendChild(createEl('th', '', d));
  });
  thead.appendChild(hr);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  (grade.rows || []).forEach((r) => {
    const tr = createEl('tr', rowTypeClass(r.type));
    tr.appendChild(createEl('td', 'tt-time-cell', r.time));
    ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'].forEach((day) => {
      tr.appendChild(createEl('td', '', r[day] || '—'));
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  panel.innerHTML = '';
  panel.appendChild(wrap);
}

function renderTimetable(ttCfg) {
  const cfg = ttCfg || FALLBACK_CONTENT.timetable;
  setText('timetable-heading', cfg.heading);
  setText('timetable-subtitle', cfg.subtitle);

  timetableGrades = Array.isArray(cfg.grades) && cfg.grades.length ? cfg.grades : FALLBACK_TIMETABLE_GRADES;
  const tabBar = document.getElementById('timetable-tabs');
  if (!tabBar) return;

  tabBar.innerHTML = '';
  timetableGrades.forEach((g, idx) => {
    const btn = createEl('button', `tab-btn${idx === 0 ? ' is-active' : ''}`, g.label);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.id = `tt-tab-${g.id || idx}`;
    btn.addEventListener('click', () => renderTimetableGrade(idx));
    tabBar.appendChild(btn);
  });
  renderTimetableGrade(0);
}

function setupTimetableDownloads() {
  document.getElementById('tt-download-grade')?.addEventListener('click', () => {
    const g = timetableGrades[activeGradeIndex];
    if (!g) return;
    const rows = [
      [`Meta Minds Primary School — ${g.label} Weekly Timetable (2027–28)`],
      ['Time', 'Type', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      ...(g.rows || []).map((r) => [r.time, r.type || 'Academics', r.mon, r.tue, r.wed, r.thu, r.fri, r.sat]),
    ];
    const slug = String(g.id || g.label).toLowerCase().replace(/\s+/g, '-');
    downloadCsv(`meta-minds-timetable-${slug}-2027-28.csv`, rows);
  });

  document.getElementById('tt-download-all')?.addEventListener('click', () => {
    const rows = [['Meta Minds Primary School — All Grades Timetable (Nursery to Class 5, 2027–28)'], []];
    timetableGrades.forEach((g) => {
      rows.push([`CLASS: ${g.label}`]);
      rows.push(['Time', 'Type', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
      (g.rows || []).forEach((r) => rows.push([r.time, r.type || 'Academics', r.mon, r.tue, r.wed, r.thu, r.fri, r.sat]));
      rows.push([]);
    });
    downloadCsv('meta-minds-all-timetables-2027-28.csv', rows);
  });

  document.getElementById('tt-print-grade')?.addEventListener('click', () => {
    const g = timetableGrades[activeGradeIndex];
    if (!g) return;
    const rowsHtml = (g.rows || []).map((r) => {
      const cls = `row-${String(r.type || 'academics').toLowerCase()}`;
      return `<tr class="${cls}"><td>${escapeHtml(r.time)}</td><td>${escapeHtml(r.mon)}</td><td>${escapeHtml(r.tue)}</td><td>${escapeHtml(r.wed)}</td><td>${escapeHtml(r.thu)}</td><td>${escapeHtml(r.fri)}</td><td>${escapeHtml(r.sat)}</td></tr>`;
    }).join('');
    openPrintableSheet(
      `Meta Minds — ${g.label} Timetable (2027–28)`,
      `<h2>${escapeHtml(g.label)} Weekly Timetable (2027–28)</h2><div class="sub" style="margin-bottom:10px;">${escapeHtml(g.note || '')}</div>
       <table><thead><tr><th>Time</th><th>Monday</th><th>Tuesday</th><th>Wednesday</th><th>Thursday</th><th>Friday</th><th>Saturday</th></tr></thead><tbody>${rowsHtml}</tbody></table>`,
      true
    );
  });
}

/* ---------- 5. Fee Structure Modal + CSV / PDF Downloads ---------- */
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
    (cfg.transportSlabs || []).forEach((s) => {
      const card = createEl('div', 'transport-card');
      card.appendChild(createEl('strong', '', s.distance));
      card.appendChild(createEl('span', 't-month', s.monthly));
      card.appendChild(createEl('span', 't-year', s.annual));
      slabsWrap.appendChild(card);
    });
  }

  const notesList = document.getElementById('fee-notes-list');
  if (notesList) {
    notesList.innerHTML = '';
    (cfg.notes || []).forEach((n) => notesList.appendChild(createEl('li', '', n)));
  }

  setHref('modal-whatsapp-btn', buildWhatsAppUrl(contactCfg?.whatsappNumber, 'Hello Meta Minds! I have a question about the 2027–28 fee structure.'));
}

function setupFeeModal() {
  const modal = document.getElementById('fee-modal');
  if (!modal) return;

  const open = (trigger) => {
    lastFocusBeforeModal = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('fee-modal-close')?.focus();
  };
  const close = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocusBeforeModal?.focus?.();
  };

  document.querySelectorAll('[data-open-fee-modal]').forEach((b) => b.addEventListener('click', () => open(b)));
  document.getElementById('fee-modal-close')?.addEventListener('click', close);
  modal.querySelectorAll('[data-close-fee-modal]').forEach((el) => el.addEventListener('click', close));

  const tTab = document.getElementById('fee-tab-tuition');
  const trTab = document.getElementById('fee-tab-transport');
  const tPanel = document.getElementById('fee-panel-tuition');
  const trPanel = document.getElementById('fee-panel-transport');
  const sw = (isTr) => {
    tTab?.classList.toggle('is-active', !isTr);
    trTab?.classList.toggle('is-active', isTr);
    tTab?.setAttribute('aria-selected', String(!isTr));
    trTab?.setAttribute('aria-selected', String(isTr));
    if (tPanel) tPanel.hidden = isTr;
    if (trPanel) trPanel.hidden = !isTr;
  };
  tTab?.addEventListener('click', () => sw(false));
  trTab?.addEventListener('click', () => sw(true));

  // Download CSV
  document.getElementById('fee-download-csv')?.addEventListener('click', () => {
    const cfg = currentSiteContent.feeStructure || FALLBACK_CONTENT.feeStructure;
    const sym = cfg.currencySymbol || '₹';
    const rows = [
      ['Meta Minds Primary School — Fee Structure (2027–28)'],
      [cfg.disclaimer || 'Illustrative Demo Figures — Final fees confirmed at the school office'],
      [],
      ['Class', 'Admission Fee (One-Time)', 'Annual Tuition', `3-Term Split (${cfg.termLabels || 'Jun / Oct / Jan'})`, 'Books & Uniform', 'Activity Fee', 'Estimated 1st Year Total'],
      ...(cfg.tuitionRows || []).map((r) => {
        const adm = Number(r.admissionFee) || 0;
        const tui = Number(r.annualTuition) || 0;
        const books = Number(r.booksUniform) || 0;
        const act = Number(r.activityFee) || 0;
        return [r.grade, `${sym}${adm}`, `${sym}${tui}`, `${sym}${Math.round(tui / 3)} x 3`, `${sym}${books}`, `${sym}${act}`, `${sym}${adm + tui + books + act}`];
      }),
      [],
      [cfg.transportTitle || 'Optional School Transport Slabs'],
      ['Distance', 'Monthly Estimate', 'Annual Estimate'],
      ...(cfg.transportSlabs || []).map((s) => [s.distance, s.monthly, s.annual]),
      [],
      ['Notes'],
      ...(cfg.notes || []).map((n) => [n]),
    ];
    downloadCsv('meta-minds-fee-structure-2027-28.csv', rows);
  });

  // Print / Save PDF
  document.getElementById('fee-print-pdf')?.addEventListener('click', () => {
    const cfg = currentSiteContent.feeStructure || FALLBACK_CONTENT.feeStructure;
    const sym = cfg.currencySymbol || '₹';
    const feeRowsHtml = (cfg.tuitionRows || []).map((r) => {
      const adm = Number(r.admissionFee) || 0;
      const tui = Number(r.annualTuition) || 0;
      const books = Number(r.booksUniform) || 0;
      const act = Number(r.activityFee) || 0;
      return `<tr><td>${escapeHtml(r.grade)}</td><td>${formatINR(adm, sym)}</td><td>${formatINR(tui, sym)}</td><td>${formatINR(Math.round(tui / 3), sym)} × 3</td><td>${formatINR(books, sym)}</td><td>${formatINR(act, sym)}</td><td><strong>${formatINR(adm + tui + books + act, sym)}</strong></td></tr>`;
    }).join('');
    const slabsHtml = (cfg.transportSlabs || []).map((s) => `<tr><td>${escapeHtml(s.distance)}</td><td>${escapeHtml(s.monthly)}</td><td>${escapeHtml(s.annual)}</td></tr>`).join('');
    const notesHtml = (cfg.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join('');
    openPrintableSheet(
      'Meta Minds — Fee Structure (2027–28)',
      `<div class="badge">${escapeHtml(cfg.disclaimer || 'Illustrative Demo Figures — Final fees confirmed at the school office')}</div>
       <h2>Tuition &amp; Annual Fees (2027–28)</h2>
       <table><thead><tr><th>Class</th><th>Admission (One-Time)</th><th>Annual Tuition</th><th>3-Term Split</th><th>Books &amp; Uniform</th><th>Activity Fee</th><th>Est. 1st Year Total</th></tr></thead><tbody>${feeRowsHtml}</tbody></table>
       <h2>${escapeHtml(cfg.transportTitle || 'Optional School Transport Slabs')}</h2>
       <table><thead><tr><th>Distance</th><th>Monthly</th><th>Annual</th></tr></thead><tbody>${slabsHtml}</tbody></table>
       <h2>Important Notes</h2><ul>${notesHtml}</ul>`,
      false
    );
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}

/* ---------- 6. Admission Inquiry Modal -> Google Sheet + WhatsApp + CSV ---------- */
function suggestGradeForDob(dobStr) {
  if (!dobStr) return null;
  const [by, bm, bd] = dobStr.split('-').map(Number);
  const [cy, cm, cd] = ageCutoffDate.split('-').map(Number);
  const dob = new Date(by, bm - 1, bd);
  const cutoff = new Date(cy, cm - 1, cd);
  if (dob > cutoff) return { error: 'Date of Birth is after the cutoff date.' };
  let years = cy - by;
  let months = cm - bm;
  if (cd < bd) months -= 1;
  if (months < 0) { years -= 1; months += 12; }
  const map = { 3: 'Nursery', 4: 'LKG', 5: 'UKG', 6: 'Class 1', 7: 'Class 2', 8: 'Class 3', 9: 'Class 4', 10: 'Class 5' };
  const cutoffLabel = cutoff.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  return { years, months, cutoffLabel, grade: map[years] || null };
}

function openAdmissionModal(trigger) {
  // Close Fee modal if currently open
  const feeModal = document.getElementById('fee-modal');
  if (feeModal && !feeModal.hidden) feeModal.hidden = true;

  const modal = document.getElementById('admission-modal');
  if (!modal) return;
  lastFocusBeforeModal = trigger || document.activeElement;

  const contact = currentSiteContent.contact || FALLBACK_CONTENT.contact;
  const webhook = (contact.admissionWebhookUrl || '').trim();
  const statusEl = document.getElementById('adm-backend-status');
  if (statusEl) {
    statusEl.textContent = webhook
      ? 'Connected directly to the school’s private Google Sheet. Your details stay private and go straight to Admissions.'
      : 'Submit your details below — you can immediately send them to our WhatsApp desk & download a CSV copy. (Connect a Google Sheet Web App URL in Pages CMS for automatic sheet logging — see docs/GOOGLE_SHEET_SETUP.md.)';
  }
  const backupLink = document.getElementById('adm-backup-form-link');
  if (backupLink) {
    if (contact.formUrl && /^https?:\/\//i.test(contact.formUrl.trim())) {
      backupLink.setAttribute('href', contact.formUrl.trim());
      backupLink.setAttribute('target', '_blank');
      backupLink.setAttribute('rel', 'noopener noreferrer');
      backupLink.hidden = false;
    } else {
      backupLink.removeAttribute('href');
      backupLink.removeAttribute('target');
      backupLink.removeAttribute('rel');
      backupLink.hidden = true;
    }
  }

  // Always reset to fresh empty form if reopening after a prior submission
  const form = document.getElementById('admission-form');
  const success = document.getElementById('adm-success');
  const errBox = document.getElementById('adm-form-error');
  const dobHint = document.getElementById('adm-dob-hint');
  if (success && !success.hidden && form) {
    form.reset();
    if (dobHint) dobHint.textContent = '';
    success.hidden = true;
    form.hidden = false;
  }
  if (errBox) { errBox.hidden = true; errBox.textContent = ''; }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('adm-student')?.focus();
}

function closeAdmissionModal() {
  const modal = document.getElementById('admission-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  lastFocusBeforeModal?.focus?.();
}

function setupAdmissionModal() {
  const modal = document.getElementById('admission-modal');
  const form = document.getElementById('admission-form');
  const success = document.getElementById('adm-success');
  const errBox = document.getElementById('adm-form-error');
  const submitBtn = document.getElementById('adm-submit-btn');
  const dobEl = document.getElementById('adm-dob');
  const dobHint = document.getElementById('adm-dob-hint');
  const gradeEl = document.getElementById('adm-grade');
  if (!modal || !form) return;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-admission-modal], a[href="#apply"]');
    if (trigger) {
      e.preventDefault();
      openAdmissionModal(trigger);
    }
  });

  document.getElementById('admission-modal-close')?.addEventListener('click', closeAdmissionModal);
  modal.querySelectorAll('[data-close-admission-modal]').forEach((el) => el.addEventListener('click', closeAdmissionModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeAdmissionModal();
  });

  dobEl?.addEventListener('change', () => {
    const info = suggestGradeForDob(dobEl.value);
    if (!info || info.error) {
      if (dobHint) dobHint.textContent = info?.error || '';
      return;
    }
    if (dobHint) {
      dobHint.textContent = info.grade
        ? `Age on ${info.cutoffLabel}: ${info.years}y ${info.months}m (Suggested: ${info.grade})`
        : `Age on ${info.cutoffLabel}: ${info.years}y ${info.months}m`;
    }
    if (info.grade && gradeEl && !gradeEl.value) gradeEl.value = info.grade;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errBox) { errBox.hidden = true; errBox.textContent = ''; }

    const data = Object.fromEntries(new FormData(form).entries());
    const cleanPhone = String(data.phone || '').replace(/[^\d]/g, '');
    if (!String(data.studentName || '').trim() || !data.dob || !data.grade || !String(data.parentName || '').trim() || cleanPhone.length < 10) {
      if (errBox) {
        errBox.textContent = 'Please complete Student Name, Date of Birth, Applying Class, Parent Name, and a valid 10-digit Phone Number.';
        errBox.hidden = false;
      }
      return;
    }
    const dobCheck = suggestGradeForDob(data.dob);
    if (dobCheck && dobCheck.error) {
      if (errBox) {
        errBox.textContent = dobCheck.error;
        errBox.hidden = false;
      }
      document.getElementById('adm-dob')?.focus();
      return;
    }

    const payload = {
      submittedAt: new Date().toISOString(),
      studentName: String(data.studentName).trim(),
      dob: data.dob,
      grade: data.grade,
      parentName: String(data.parentName).trim(),
      phone: String(data.phone).trim(),
      email: String(data.email || '').trim(),
      locality: String(data.locality || '').trim(),
      transport: data.transport || 'No',
      previousSchool: String(data.previousSchool || '').trim(),
      notes: String(data.notes || '').trim(),
      source: 'Meta Minds Website (2027–28)',
    };

    lastSubmittedApplication = payload;
    try {
      const existing = JSON.parse(localStorage.getItem('mm_inquiries') || '[]');
      existing.unshift(payload);
      localStorage.setItem('mm_inquiries', JSON.stringify(existing.slice(0, 20)));
    } catch (_) {}

    const contact = currentSiteContent.contact || FALLBACK_CONTENT.contact;
    const webhook = (contact.admissionWebhookUrl || '').trim();
    let sentToSheet = false;

    if (webhook && /^https:\/\/script\.google\.com\//i.test(webhook)) {
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Saving to Google Sheet...'; }
      try {
        await fetch(webhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        sentToSheet = true;
      } catch (err) {
        console.warn('Webhook send warning:', err);
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Submit Admission Inquiry →'; }
      }
    }

    const waSummary =
      `Hello Meta Minds! New 2027–28 Admission Inquiry:\n` +
      `• Student: ${payload.studentName}\n` +
      `• DOB: ${payload.dob}\n` +
      `• Applying Class: ${payload.grade}\n` +
      `• Parent: ${payload.parentName}\n` +
      `• Phone: ${payload.phone}` +
      (payload.locality ? `\n• Area: ${payload.locality}` : '') +
      `\n• Transport: ${payload.transport}` +
      (payload.previousSchool ? `\n• Previous School: ${payload.previousSchool}` : '') +
      (payload.notes ? `\n• Notes: ${payload.notes}` : '');

    setHref('adm-send-whatsapp', buildWhatsAppUrl(contact.whatsappNumber, waSummary));
    setText('adm-success-title', sentToSheet ? 'Saved to School Sheet!' : 'Inquiry Ready to Send!');
    setText(
      'adm-success-msg',
      sentToSheet
        ? `Thank you, ${payload.parentName}! ${payload.studentName}'s inquiry for ${payload.grade} has been sent to our private Google Sheet. You can also send a quick WhatsApp message or download your copy below.`
        : `Thank you, ${payload.parentName}! Your application for ${payload.studentName} (${payload.grade}) is prepared. Tap "Send Details on WhatsApp" below or download your CSV copy.`
    );

    form.hidden = true;
    if (success) success.hidden = false;
  });

  document.getElementById('adm-download-copy')?.addEventListener('click', () => {
    if (!lastSubmittedApplication) return;
    const p = lastSubmittedApplication;
    downloadCsv(`meta-minds-application-${p.studentName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`, [
      ['Submitted At', 'Student Name', 'Date of Birth', 'Applying Class', 'Parent Name', 'Phone', 'Email', 'Locality', 'Transport', 'Previous School', 'Notes'],
      [p.submittedAt, p.studentName, p.dob, p.grade, p.parentName, p.phone, p.email, p.locality, p.transport, p.previousSchool, p.notes],
    ]);
  });

  document.getElementById('adm-reset-btn')?.addEventListener('click', () => {
    form.reset();
    if (dobHint) dobHint.textContent = '';
    if (success) success.hidden = true;
    form.hidden = false;
  });
}

/* ---------- 7. Age Calculator Section ---------- */
function calculateAgeRecommendation() {
  const input = document.getElementById('child-dob');
  const result = document.getElementById('age-calc-result');
  if (!input || !result) return;
  if (!input.value) {
    result.hidden = false;
    result.classList.add('is-warn');
    result.innerHTML = 'Please choose your child’s <strong>Date of Birth</strong> to check eligibility.';
    return;
  }
  const info = suggestGradeForDob(input.value);
  result.hidden = false;
  if (info.error) {
    result.classList.add('is-warn');
    result.textContent = info.error;
    return;
  }
  if (info.years < 3) {
    result.classList.add('is-warn');
    result.innerHTML = `Age on <strong>${info.cutoffLabel}</strong>: <strong>${info.years} yr ${info.months} mo</strong>. Our Nursery program typically welcomes children aged <strong>3+ years</strong>.`;
  } else if (info.years >= 11) {
    result.classList.add('is-warn');
    result.innerHTML = `Age on <strong>${info.cutoffLabel}</strong>: <strong>${info.years} yr ${info.months} mo</strong>. Meta Minds currently offers classes up to <strong>Class 5</strong>.`;
  } else {
    result.classList.remove('is-warn');
    result.innerHTML = `Age on <strong>${info.cutoffLabel}</strong>: <strong>${info.years} yr ${info.months} mo</strong> — Suggested Class: <strong>${info.grade}</strong> (English Medium, 2027–28).`;
  }
}

function setupAgeCalculator() {
  document.getElementById('age-calc-form')?.addEventListener('submit', (e) => { e.preventDefault(); calculateAgeRecommendation(); });
  document.getElementById('child-dob')?.addEventListener('change', (e) => { if (e.target.value) calculateAgeRecommendation(); });
}

/* ---------- 8. Main Content Renderer ---------- */
function renderContent(data) {
  const c = data || FALLBACK_CONTENT;
  currentSiteContent = c;
  const contact = c.contact || FALLBACK_CONTENT.contact;
  const waUrl = buildWhatsAppUrl(contact.whatsappNumber, contact.whatsappMessage);

  applyCmsPalette(c.theme);

  if (c.schoolName) {
    document.title = `${c.schoolName} Primary School | English Medium • Nursery to Class 5 • Tirupati`;
    setText('nav-school-name', c.schoolName);
    setText('footer-school-name', c.schoolName);
  }
  if (c.taglineShort) {
    setText('nav-school-subtitle', c.taglineShort);
    setText('footer-school-subtitle', c.taglineShort);
  }

  // Announcement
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
          if (/^https?:\/\//i.test(ann.linkUrl)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
          else { link.removeAttribute('target'); link.removeAttribute('rel'); }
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
    const nextSrc = normalizeMediaPath(hero.image);
    if (heroImg.getAttribute('src') !== nextSrc) {
      heroImg.parentElement?.classList.remove('is-loaded');
      heroImg.parentElement && delete heroImg.parentElement.dataset.shimmerBound;
      heroImg.setAttribute('src', nextSrc);
    }
    if (hero.imageAlt) heroImg.setAttribute('alt', hero.imageAlt);
  }

  if (Array.isArray(hero.quickStats)) {
    const sw = document.getElementById('hero-quick-stats');
    if (sw) {
      sw.innerHTML = '';
      hero.quickStats.forEach((s) => {
        const chip = createEl('div', 'stat-chip glass-card-subtle');
        chip.appendChild(createEl('strong', 'stat-title', s.title));
        chip.appendChild(createEl('span', 'stat-sub', s.subtitle));
        sw.appendChild(chip);
      });
    }
  }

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
        const tag = String(n.tag || 'Update');
        meta.appendChild(createEl('span', `notice-tag tag-${tag.toLowerCase()}`, tag));
        card.appendChild(meta);
        card.appendChild(createEl('h3', '', n.title));
        card.appendChild(createEl('p', '', n.summary || n.description || ''));
        if (n.actionLabel && n.actionUrl) {
          const a = createEl('a', 'notice-action', `${n.actionLabel} →`);
          a.setAttribute('href', n.actionUrl);
          if (n.actionUrl === '#apply') a.setAttribute('data-open-admission-modal', '');
          else if (/^https?:\/\//i.test(n.actionUrl)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          card.appendChild(a);
        }
        grid.appendChild(card);
      });
    }
  }

  // About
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

  // Founder
  const f = c.founder || {};
  setText('founder-eyebrow', f.eyebrow);
  setText('founder-heading', f.heading);
  setText('founder-quote', f.quote ? `“${f.quote}”` : '');
  setText('founder-message', f.message);
  setText('founder-name', f.name);
  setText('founder-role', f.role);
  const fImg = document.getElementById('founder-portrait');
  if (fImg && f.portrait) {
    const nextSrc = normalizeMediaPath(f.portrait);
    if (fImg.getAttribute('src') !== nextSrc) fImg.src = nextSrc;
    if (f.portraitAlt) fImg.alt = f.portraitAlt;
  }

  // Safety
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

  // Class-wise Timetable Tables
  renderTimetable(c.timetable);

  // Gallery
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
        const wrap = createEl('div', 'gallery-img-wrap img-shimmer');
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

  // Calendar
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
        top.appendChild(createEl('span', `cal-pill type-${String(item.type || '').toLowerCase().replace(/\s+/g, '-')}`, item.type || 'Date'));
        card.appendChild(top);
        card.appendChild(createEl('h3', '', item.title));
        cg.appendChild(card);
      });
    }
  }

  // Admissions & Age Calc
  const adm = c.admissions || {};
  setText('admissions-badge', adm.badge);
  setText('admissions-heading', adm.heading);
  setText('admissions-subtitle', adm.subtitle);
  setText('admissions-cta-text', adm.ctaText || 'Apply for Admission');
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
    document.getElementById('child-dob')?.setAttribute('max', ageCutoffDate);
    document.getElementById('adm-dob')?.setAttribute('max', ageCutoffDate);
  }

  // Timings
  const t = c.timings || {};
  setText('timings-hours', t.hours);
  setText('timings-days', t.days);
  setText('timings-office', t.officeHours);
  setText('timings-note', t.note);
  setText('footer-hours', t.hours);
  setText('footer-days', t.days);

  renderFeeModal(c.feeStructure, contact);

  // FAQs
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

  // Contact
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

  setHref('hero-whatsapp-btn', waUrl);
  setHref('contact-whatsapp-btn', waUrl);
  setHref('floating-whatsapp', waUrl);

  // Footer
  const footer = c.footer || {};
  setText('footer-summary', footer.summary);
  setText('footer-copyright', `© ${new Date().getFullYear()} ${footer.copyrightHolder || 'Meta Minds Primary School, Tirupati. All rights reserved.'}`);

  attachImageShimmer(document);
  observeReveals();
}

/* ---------- 9. Lightbox, Menu, Banner & Scroll Reveal ---------- */
function openLightbox(index, trigger) {
  if (!galleryItemsState.length) return;
  lastFocusBeforeModal = trigger || document.activeElement;
  activeLightboxIndex = (index + galleryItemsState.length) % galleryItemsState.length;
  const item = galleryItemsState[activeLightboxIndex];
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const fig = img?.closest('.img-shimmer');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !img || !cap) return;

  if (fig) {
    fig.classList.remove('is-loaded');
    delete fig.dataset.shimmerBound;
  }
  img.src = item.image;
  img.alt = item.alt;
  cap.textContent = item.caption;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (fig) attachImageShimmer(modal);
  document.getElementById('lightbox-close')?.focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  lastFocusBeforeModal?.focus?.();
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
  document.getElementById('announcement-dismiss')?.addEventListener('click', () => {
    document.getElementById('announcement-bar')?.classList.add('is-hidden');
    try { sessionStorage.setItem('mm_announcement_dismissed', 'true'); } catch (_) {}
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('click', (e) => { if (!nav.contains(e.target) && !toggle.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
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
  els.forEach((el) => { if (!el.classList.contains('is-visible')) revealObserver.observe(el); });
}

function setupAnchorRevealFix() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id || id === 'apply') return;
    const target = document.getElementById(id);
    if (!target) return;
    target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    if (target.classList.contains('reveal')) target.classList.add('is-visible');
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
  attachImageShimmer(document);
  setupThemeToggle();
  setupAnnouncementBanner();
  setupMobileMenu();
  setupStickyHeader();
  setupCarouselControls();
  setupTimetableDownloads();
  setupFeeModal();
  setupAdmissionModal();
  setupAgeCalculator();
  setupLightbox();
  setupAnchorRevealFix();
  loadSiteContent();
});
