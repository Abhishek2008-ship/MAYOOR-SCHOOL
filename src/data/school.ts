/**
 * MAYOOR SCHOOL — VERIFIED CONTENT
 * ---------------------------------------------------------------
 * Every figure, name, date and contact detail below is taken from
 * Mayoor School's official website (mayoorschool.org) — the History,
 * About, Affiliations, Mandatory Public Disclosure, Senior Management
 * Team, Library, Sports Infrastructure, CCA and House-system pages.
 *
 * Nothing here is invented. Where the school does not publish a fact
 * (for example, faculty photographs or a current enrolment figure)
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
  'The school describes education as the key to the evolution of the individual and the advancement of civilisation — a pursuit of balanced, all-round development in which service, innovation, creativity, sportsmanship and an appreciation of cultural identity carry as much weight as examination results.';

/** Figures published in the school's Mandatory Public Disclosure and site pages. */
export const facts = [
  { figure: '1980', label: 'Founded under the Mayo College General Council' },
  { figure: '68,228', unit: 'm²', label: 'Campus area, including staff residences' },
  { figure: '61', label: 'Classrooms, each of 48 square metres' },
  { figure: '108', label: 'Teachers — 28 PGT, 36 TGT, 44 PRT' },
  { figure: '41,898', label: 'Volumes held in the school library' },
  { figure: '29', label: 'Laboratories, including computer labs' },
];

export const milestones = [
  {
    marker: '1980',
    title: 'A vision for Ajmer',
    body: 'H.H. Maharao Bhimsinghji of Kotah, then President of the Mayo College General Council, set out to bring a public-school education to the children of the Ajmer region. Mayoor School was founded on 9 July 1980 and inaugurated by Maharana Bhagwat Singhji of Udaipur.',
    detail: 'Founded under the auspices of the Mayo College General Council',
  },
  {
    marker: '1980',
    title: 'One hundred and eighty-six',
    body: 'The school opened on the historic Waddington Grounds with 186 boys and girls and seven teachers. Mr. Danmal Mathur served as the first Headmaster, with Mr. G.R. Naidoo as Office Superintendent.',
    detail: '186 students · 7 teaching staff',
  },
  {
    marker: 'A sister school',
    title: 'Built beside Mayo College',
    body: 'Planned as a sister institution to Mayo College, the campus rose on the site of vacant staff bungalows and the Waddington Ground — at the time among the finest football grounds of Mayo College, and today among the best turf wickets in Rajasthan.',
    detail: 'Opposite Mayo College, along Ranade Marg',
  },
  {
    marker: 'The growing years',
    title: 'A school of the region',
    body: 'Over the decades that followed, the student body grew to more than two thousand and the teaching community to over ninety members, as diversified sport and co-curricular activity became a hallmark of the institution.',
    detail: 'A co-educational day school, Nursery to Class XII',
  },
  {
    marker: 'International',
    title: 'Cambridge, and beyond',
    body: 'Alongside its CBSE affiliation, Mayoor became a registered Cambridge International School, and built a long-running partnership with The De Montfort School, Evesham, in the United Kingdom — spanning shared projects and student exchanges.',
    detail: 'Cambridge International School IN920',
  },
  {
    marker: 'Today',
    title: 'A legacy in progress',
    body: 'Mayoor School holds CBSE affiliation 1730037 through 2030, a 68,228 m² campus, twenty-nine laboratories and a library of more than forty-one thousand volumes — and a place in Ajmer that four generations of families have called their school.',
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
      'A gentle, generous beginning. The early years build language, number sense and curiosity through play, story, music and the routines of a happy school day.',
    points: [
      'Foundational literacy and numeracy',
      'Activity-led classrooms and a dedicated primary activity hall for dance, aerobics and yoga',
      'Art, music and movement woven into the week',
    ],
  },
  {
    id: 'middle',
    index: '02',
    name: 'Middle School',
    range: 'Classes VI – VIII',
    summary:
      'The years of widening horizons. Middle School introduces subject specialists, laboratories and the first real choice, while the house system gives every child a team to belong to.',
    points: [
      'Structured subject teaching across the sciences, humanities, languages and the arts',
      'Cambridge Secondary I available alongside CBSE',
      'Robotics, ecology and debate begin as serious pursuits',
    ],
  },
  {
    id: 'secondary',
    index: '03',
    name: 'Secondary',
    range: 'Classes IX – X',
    summary:
      'Rigour with purpose. Students prepare for the CBSE Class X examinations while continuing sport, performance and service — the school’s commitment to balance held deliberately in place.',
    points: [
      'CBSE curriculum with continuous assessment',
      'IGCSE available through the school’s Cambridge programme',
      'Careers guidance and subject mentoring',
    ],
  },
  {
    id: 'senior',
    index: '04',
    name: 'Senior Secondary',
    range: 'Classes XI – XII',
    summary:
      'Specialisation, and the beginning of a direction. Three streams — Science, Commerce and Humanities — with the subject combinations that carry students into higher study in India and abroad.',
    points: [
      'Science, Commerce and Humanities streams',
      'Physics, Chemistry, Biology, Mathematics, Accountancy, Business Studies, Economics, History, Geography, Political Science and English',
      'University guidance and alumni mentoring',
    ],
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
    body: 'A dedicated science and CIE block houses nine laboratories — three each for Physics, Chemistry and Biology — alongside a robotics laboratory. The school’s disclosure lists twenty-nine laboratories in all, including computer labs.',
    meta: '9 science labs · Robotics lab',
  },
  {
    index: '02',
    name: 'The Library',
    icon: 'book',
    body: 'A collection of 41,898 volumes, with 3,343 textbooks and 1,088 gifted books, supported by circulation and reservation services, an OPAC catalogue, reference desk and a digital library. Six newspapers and thirty magazines arrive each month.',
    meta: '41,898 volumes',
  },
  {
    index: '03',
    name: 'Sport & The Grounds',
    icon: 'field',
    body: 'The historic Waddington Grounds carry cricket with a turf pitch, football and hockey fields, two flood-lit basketball courts and two clay tennis courts. A shooting range, swimming complex, climbing wall, skating arena and indoor table-tennis facility complete the estate.',
    meta: 'Turf wicket · 2 tennis courts',
  },
  {
    index: '04',
    name: 'Performance & The Chowk',
    icon: 'stage',
    body: 'An air-conditioned multi-purpose hall and two concert stages host the school’s music, dance and drama. Outdoors, the amphitheatre known as The Chowk gathers the school for assembly, performance and celebration.',
    meta: 'The Chowk amphitheatre',
  },
  {
    index: '05',
    name: 'Art & Music Schools',
    icon: 'brush',
    body: 'The Kotah Art School and the Music School give studio space and specialist teaching to the visual and performing arts — a long-standing part of a Mayoor education rather than an addition to it.',
    meta: 'Kotah Art School · Music School',
  },
  {
    index: '06',
    name: 'Academic & ICT Blocks',
    icon: 'block',
    body: 'Sixty-one classrooms of forty-eight square metres each, academic and administrative blocks, ICT provision and an infirmary — a campus planned as a single, walkable whole.',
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
    caption:
      'Stone buildings, the red-roofed hall and the great lawn — set against the ridge of Madar Hill.',
    category: 'Campus',
  },
  {
    id: 'building',
    src: '/images/mayoor/campus/mayoor-campus-building.jpg',
    alt: 'Mayoor School academic buildings and colonnade seen across the green playing field',
    title: 'The Waddington Grounds',
    caption:
      'The historic Waddington Grounds, once among Mayo College’s finest football fields, now home to some of Rajasthan’s best turf wickets.',
    category: 'Campus',
    position: '70% center',
  },
  {
    id: 'sports',
    src: '/images/mayoor/infrastructure/mayoor-campus-infrastructure.jpg',
    alt: 'Students of Mayoor School in blue and yellow house colours performing on the field during the annual sports day',
    title: 'Annual Sports Day',
    caption:
      'Houses on parade for the annual sports day — Chittorgarh, Ranthambore, Mehrangarh and Kumbhalgarh in the field together.',
    category: 'Community',
  },
];

export const campusImages = {
  hero: '/images/mayoor/hero/mayoor-campus-main.webp',
  building: '/images/mayoor/campus/mayoor-campus-building.jpg',
  grounds: '/images/mayoor/infrastructure/mayoor-campus-infrastructure.jpg',
};
