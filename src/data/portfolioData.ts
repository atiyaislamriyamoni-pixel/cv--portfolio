export interface AcademicItem {
  institution: string;
  degree: string;
  status: string;
  details: string;
  accent: 'pink' | 'gold';
}

export type ProjectCategory =
  | 'All'
  | 'Teaching'
  | 'Social Impact'
  | 'Engineering'
  | 'Software';

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  contributions: string[];
  highlights: string[];
  outcome: string;
  index: string;
}

export interface SkillItem {
  name: string;
  subtitle: string;
  level: number;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  note: string;
}

export const PROFILE = {
  fullName: 'Atiya Islam Riyamoni',
  brandMark: 'A. RIYAMONI // CSE',
  heroKicker: "Hello, I'm",
  headlineRole:
    'BSc in Computer Science & Engineering | Nursery Educator & Community Volunteer',
  heroSubtext:
    'Bridging analytical tech skills with everyday empathy, clarity, and compassionate community leadership.',
  credentials: [
    'CSE @ Northern University Bangladesh',
    'Educator',
    'Non-Profit Volunteer',
  ],
  portraitSrc: '/assets/aistudio/Gemini_Generated_Image_735ee1ea2a1ce75d_588200c3.jpeg',
  portraitAlt:
    'Portrait of Atiya Islam Riyamoni in a warm gold hijab and teal patterned saree',
  bio: "A BSc in Computer Science and Engineering student at Northern University Bangladesh who also serves as a nursery school teacher. I believe in bridging tech-driven analytical skills with everyday empathy, clarity, and community leadership. When I'm not studying programming or teaching little learners, I'm volunteering with non-profits, practicing gardening, cooking, reading novels, and focusing on positive community values and good behavior.",
  email: 'atiyaislamriyamoni@gmail.com',
  phone: '01339720539',
  location: 'Dhaka, Bangladesh',
  facebookUrl: 'https://www.facebook.com/share/1JgmeC1rWB/',
};

export const LIFESTYLE_VALUES = [
  { id: 'gardening', label: 'Gardening' },
  { id: 'cooking', label: 'Cooking' },
  { id: 'reading', label: 'Novel Reading' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'outreach', label: 'Non-Profit Outreach' },
  { id: 'values', label: 'Practice Good Behavior' },
] as const;

export const ACADEMIC_TIMELINE: AcademicItem[] = [
  {
    institution: 'Northern University Bangladesh',
    degree: 'B.Sc. in Computer Science & Engineering',
    status: 'In Progress',
    details:
      'Building a strong foundation in structured C programming, problem solving, discrete logic, and electrical circuit laboratory experiments.',
    accent: 'pink',
  },
  {
    institution: 'Shaheed Bhabani Proshad Shaha Government College',
    degree: 'Higher Secondary Certificate (HSC)',
    status: 'Completed',
    details:
      'Focused on analytical science coursework, strengthening quantitative reasoning and collaborative academic discipline.',
    accent: 'gold',
  },
  {
    institution: 'Baniara High School',
    degree: 'Secondary School Certificate (SSC)',
    status: 'Completed',
    details:
      'Established early academic excellence, curiosity in foundational sciences, and active participation in school community values.',
    accent: 'pink',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nursery-education',
    index: '01',
    title: 'Nursery School Education & Early Childhood Pedagogy',
    tag: 'Teaching / Leadership',
    category: 'Teaching',
    description:
      'Dedicated nursery school teacher fostering foundational learning, emotional development, and creative communication for young learners.',
    contributions: [
      'Curriculum Planning',
      'Child Development',
      'Empathetic Communication',
      'Classroom Management',
    ],
    highlights: [
      'Design warm, engaging daily lesson routines tailored to early-stage literacy, numeracy, and curiosity.',
      'Nurture emotional confidence, kindness, and positive social habits through patient guidance.',
      'Coordinate calmly with families to align classroom learning with supportive home encouragement.',
    ],
    outcome:
      'A welcoming, structured classroom environment where young children build confidence and love learning.',
  },
  {
    id: 'nonprofit-outreach',
    index: '02',
    title: 'Non-Profit Community Outreach & Volunteerism',
    tag: 'Social Impact',
    category: 'Social Impact',
    description:
      'Active volunteer at a non-profit organization leading community development, educational support campaigns, and social welfare programs.',
    contributions: [
      'Community Mobilization',
      'Event Organizing',
      'Social Good',
      'Leadership',
    ],
    highlights: [
      'Support grassroots educational awareness and community assistance drives with empathetic coordination.',
      'Organize volunteers, schedules, and outreach logistics to keep welfare events reliable and inclusive.',
      'Champion respectful dialogue, civic responsibility, and consistent good conduct across initiatives.',
    ],
    outcome:
      'Sustained participation in social welfare efforts that bring practical care and learning support to local communities.',
  },
  {
    id: 'electrical-labs',
    index: '03',
    title: 'Electrical Lab Experiments & Hardware Logic',
    tag: 'Engineering / Lab Work',
    category: 'Engineering',
    description:
      'Hands-on electrical laboratory projects covering basic circuit analysis, logic gates, breadboard prototyping, and test equipment.',
    contributions: [
      'Circuit Design',
      'Hardware Labs',
      'Lab Documentation',
      'Logic Verification',
    ],
    highlights: [
      'Assemble and troubleshoot DC and logic-gate circuits using breadboards, resistors, and measuring instruments.',
      'Verify theoretical truth tables and electrical laws through structured benchtop measurements.',
      'Maintain clear, reproducible lab records and step-by-step schematics for academic review.',
    ],
    outcome:
      'Dependable hands-on hardware literacy linking theoretical engineering principles with physical circuit behavior.',
  },
  {
    id: 'c-programming',
    index: '04',
    title: 'C Programming Logic & Problem Solving',
    tag: 'Software Engineering',
    category: 'Software',
    description:
      'Academic software implementations developing algorithm foundations, data structuring, and functional problem-solving modules.',
    contributions: [
      'C Language',
      'Structured Programming',
      'Algorithms',
      'Logic Design',
    ],
    highlights: [
      'Write clean, modular C programs using control flow, functions, arrays, strings, and pointers.',
      'Break complex problem statements into traceable logical steps with clear edge-case handling.',
      'Practice efficient debugging and readable code organization for foundational CS coursework.',
    ],
    outcome:
      'A disciplined analytical approach to algorithmic thinking and maintainable low-level code.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'C Programming (Efficient & Core Logic)',
    subtitle: 'Structured algorithms, pointers, arrays & problem solving',
    level: 88,
  },
  {
    name: 'Electrical Lab Work & Hardware Testing',
    subtitle: 'Breadboard prototyping, circuit analysis & logic verification',
    level: 85,
  },
  {
    name: 'Educational Pedagogy & Mentoring',
    subtitle: 'Early childhood guidance, patience & clear instruction',
    level: 92,
  },
  {
    name: 'Non-Profit Coordination & Event Management',
    subtitle: 'Volunteer mobilization, outreach planning & community care',
    level: 90,
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Bangla',
    proficiency: 'Native',
    note: 'Reading, writing & fluent public communication',
  },
  {
    name: 'English',
    proficiency: 'Professional / Fluent',
    note: 'Academic writing, technical documentation & instruction',
  },
  {
    name: 'Urdu',
    proficiency: 'Conversational / Proficient',
    note: 'Everyday dialogue & cross-cultural community outreach',
  },
];
