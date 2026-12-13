/**
 * MAYOOR SCHOOL — VERIFIED CONTENT
 * ---------------------------------------------------------------
 * Every figure, name, date and contact detail below is taken from
 * Mayoor School's official website (mayoorschool.org) — the History,
 * About, Affiliations, Mandatory Public Disclosure, Senior Management
 * Team, Library, Sports Infrastructure, CCA and House-system pages.
 *
 * Nothing here is invented. Where the school does not publish a fact
 * the site says so instead of filling the gap.
 */

export const school = {
  name: 'Mayoor School',
  city: 'Ajmer',
  region: 'Rajasthan, India',
  founded: 1980,
  foundedLabel: '9 July 1980',
  motto: 'Where Excellence Meets Legacy',
  tagline: 'A co-educational day school, Nursery to Class XII',
  parent: 'Mayo College General Council',
  setting: 'Set against the backdrop of Madar Hill, on the historic Waddington Grounds.',
  website: 'https://www.mayoorschool.org/',
  admissionsPortal: 'https://admissions.mayoorschool.org/',
  address: {
    line1: 'Alwar Gate, opposite LIC Office',
    city: 'Ajmer',
    state: 'Rajasthan',
    pin: '305001',
    country: 'India',
    full: 'Alwar Gate, opposite LIC Office, Ajmer, Rajasthan 305001',
    mapsQuery: 'Mayoor School, Alwar Gate, Ajmer, Rajasthan 305001',
  },
  contact: {
    landline: '0145-2660090',
    landlineHref: 'tel:+911452660090',
    mobile: '9414005300',
    mobileHref: 'tel:+919414005300',
    fax: '0145-2660199',
    email: 'office@mayoorschool.org',
    emailHref: 'mailto:office@mayoorschool.org',
  },
  affiliations: [
    { label: 'CBSE affiliation', value: '1730037', note: 'Valid 1 April 2025 – 31 March 2030' },
    { label: 'School code', value: '10382' },
    { label: 'Cambridge International', value: 'IN920', note: 'Registered Cambridge International School' },
  ],
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/MayoorAjmer/' },
    { label: 'Instagram', href: 'https://www.instagram.com/mayoorschoolajmerofficial/' },
    { label: 'X', href: 'https://twitter.com/MayoorAjmer' },
  ],
} as const;

export const vision =
  'To be a progressive school where each child grows into a balanced individual, rooted in Indian culture, with a global outlook.';

export const philosophy =
  'The school calls education the key to the evolution of the individual and the advancement of civilisation.';

/** Figures published in the school's Mandatory Public Disclosure and site pages. */
export const facts = [
  { figure: '1980', label: 'Founded under the Mayo College General Council' },
  { figure: '68,228', unit: 'm²', label: 'Campus, including staff residences' },
  { figure: '108', label: 'Teachers across three sections' },
  { figure: '41,898', label: 'Volumes in the library' },
];

export const milestones = [
  {
    marker: '1980',
    title: 'A vision for Ajmer',
    body: 'Founded on 9 July 1980 under the Mayo College General Council, to bring a public-school education to the children of this region.',
    detail: 'Inaugurated by Maharana Bhagwat Singhji of Udaipur',
  },
  {
    marker: '1980',
    title: 'One hundred and eighty-six',
    body: 'The school opened on the historic Waddington Grounds with 186 boys and girls and seven teachers, under its first Headmaster, Danmal Mathur.',
    detail: '186 students · 7 teachers',
  },
  {
    marker: 'International',
    title: 'Cambridge, and beyond',
    body: 'A registered Cambridge International School today, with a long partnership with The De Montfort School in Evesham, England.',
    detail: 'Cambridge International IN920',
  },
  {
    marker: 'Today',
    title: 'A legacy in progress',
    body: 'CBSE affiliation 1730037 through 2030, twenty-nine laboratories, and a library of more than forty-one thousand volumes.',
    detail: 'CBSE 1730037 · valid to 2030',
  },
];

export const stages = [
  {
    id: 'pre-primary',
    index: '01',
    name: 'Pre-Primary & Primary',
    range: 'Early years',
    summary:
      'A gentle beginning: language, number sense and curiosity through play, story and music.',
    points: [
      'Foundational literacy and numeracy',
      'Art, music and movement woven into the week',
    ],
  },
  {
    id: 'middle',
    index: '02',
    name: 'Middle School',
    range: 'Classes VI – VIII',
    summary:
      'Subject specialists, laboratories and the first real choice, with a house to belong to.',
    points: [
      'Sciences, humanities, languages and the arts',
      'Cambridge Secondary I alongside CBSE',
    ],
  },
  {
    id: 'secondary',
    index: '03',
    name: 'Secondary',
    range: 'Classes IX – X',
    summary:
      'Rigour with purpose: preparation for the CBSE Class X examinations, with sport and service kept in place.',
    points: ['CBSE curriculum with continuous assessment', 'IGCSE through the Cambridge programme'],
  },
  {
    id: 'senior',
    index: '04',
    name: 'Senior Secondary',
    range: 'Classes XI – XII',
    summary:
      'Specialisation in one of three streams, with the subjects that carry students into higher study.',
    points: ['Science, Commerce and Humanities', 'University guidance and alumni mentoring'],
  },
];

export const streams = [
  {
    name: 'Science',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'English'],
  },
  {
    name: 'Commerce',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
  },
  {
    name: 'Humanities',
    subjects: ['History', 'Geography', 'Political Science', 'Economics', 'English'],
  },
];

export const facilities = [
  {
    index: '01',
    name: 'The Science Block',
    icon: 'flask',
    body: 'Nine laboratories — three each for Physics, Chemistry and Biology — with a robotics laboratory alongside.',
    meta: '9 science labs · Robotics lab',
  },
  {
    index: '02',
    name: 'The Library',
    icon: 'book',
    body: '41,898 volumes, a reference desk, an OPAC catalogue and a digital library.',
    meta: '41,898 volumes',
  },
  {
    index: '03',
    name: 'Sport & The Grounds',
    icon: 'field',
    body: 'A turf cricket wicket, football and hockey fields, flood-lit basketball and clay tennis courts.',
    meta: 'Turf wicket · 2 tennis courts',
  },
  {
    index: '04',
    name: 'Performance & The Chowk',
    icon: 'stage',
    body: 'An air-conditioned hall and two concert stages, with The Chowk amphitheatre for assembly.',
    meta: 'The Chowk amphitheatre',
  },
  {
    index: '05',
    name: 'Art & Music Schools',
    icon: 'brush',
    body: 'The Kotah Art School and the Music School give studio space to the visual and performing arts.',
    meta: 'Kotah Art School · Music School',
  },
  {
    index: '06',
    name: 'Academic & ICT Blocks',
    icon: 'block',
    body: 'Sixty-one classrooms, academic and administrative blocks, ICT provision and an infirmary.',
    meta: '61 classrooms',
  },
];

export const houses = [
  { name: 'Chittorgarh', note: 'Fort of the Sisodias' },
  { name: 'Ranthambore', note: 'Fort of the Chauhans' },
  { name: 'Mehrangarh', note: 'Fort of the Rathores' },
  { name: 'Kumbhalgarh', note: 'Fort of Mewar' },
];

export const activities = [
  'Art & Craft',
  'Bird Watching',
  'Robotics',
  'Dance',
  'Ecology',
  'English Debating',
  'French',
  'Global Citizens',
  'Model United Nations',
  'Photography',
  'Quiz',
  'Scouts & Guides',
  'TEDx',
  'Road Safety',
  'Yuva Tourism',
  'Music',
  'Dramatics',
  'Theatre',
  'Cricket',
  'Swimming',
  'Basketball',
  'Tennis',
  'Athletics',
  'Football',
];

export const leadership = [
  { name: 'Sanjay Khati', role: 'Principal', note: 'M.A. (English), B.Ed.' },
  { name: 'Sindhu Chaturvedi', role: 'Vice Principal' },
  { name: 'Jitendar Merani', role: 'Administrative Officer' },
  { name: 'Sumona Gupta', role: 'Head, Primary' },
  { name: 'Karuna Tandon', role: 'Head of Academics' },
];

export const departments = [
  'English',
  'Hindi',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Commerce & Accountancy',
  'Economics',
  'History & Political Science',
  'Geography',
  'French',
  'Art & Design',
  'Music',
  'Physical Education',
];

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'Campus' | 'Grounds' | 'Community';
  position?: string;
};

export const gallery: GalleryItem[] = [
  {
    id: 'campus',
    src: '/images/mayoor/hero/mayoor-campus-main.webp',
    alt: 'Aerial view of Mayoor School, Ajmer, with its red-roofed hall, stone buildings and playing field against the Aravalli hills',
    title: 'The Campus & Madar Hill',
    caption: 'Stone buildings, the red-roofed hall and the great lawn, with Madar Hill beyond.',
    category: 'Campus',
  },
  {
    id: 'building',
    src: '/images/mayoor/campus/mayoor-campus-building.jpg',
    alt: 'Mayoor School academic buildings and colonnade seen across the green playing field',
    title: 'The Waddington Grounds',
    caption: 'The historic grounds, once among Mayo College’s finest football fields.',
    category: 'Campus',
    position: '70% center',
  },
  {
    id: 'sports',
    src: '/images/mayoor/infrastructure/mayoor-campus-infrastructure.jpg',
    alt: 'Students of Mayoor School in blue and yellow house colours performing on the field during the annual sports day',
    title: 'Annual Sports Day',
    caption: 'Houses on parade: Chittorgarh, Ranthambore, Mehrangarh and Kumbhalgarh.',
    category: 'Community',
  },
];

export const campusImages = {
  hero: '/images/mayoor/hero/mayoor-campus-main.webp',
  building: '/images/mayoor/campus/mayoor-campus-building.jpg',
  grounds: '/images/mayoor/infrastructure/mayoor-campus-infrastructure.jpg',
};
