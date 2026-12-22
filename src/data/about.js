/*
  ABOUT PAGE CONTENT
  Bio text is from your old Framer About page; the timeline, skills and
  languages are from your CV. Edit freely: the page only arranges this.
*/
import portrait from '../assets/about/portrait.webp';
import photo1 from '../assets/about/photo-1.webp';
import photo2 from '../assets/about/photo-2.webp';
import photo3 from '../assets/about/photo-3.webp';
import photo4 from '../assets/about/photo-4.webp';

export const portraitImage = {
  src: portrait,
  alt: 'Linh in a black top against a clear blue sky, making a peace sign',
};

export const bio = [
  'I’m Linh, a product design student focused on creating thoughtful and meaningful digital experiences.',
  'Before starting my Bachelor’s degree, I spent a gap year exploring the world and gaining practical experience in different fields. During that time, I also completed a voluntary internship at Fuenfwerken Design in Berlin, where I gained valuable insight into real-world design processes and worked on projects for clients such as Ernst & Young, Landeshauptstadt Potsdam, SCC Events, and ABS Team.',
];

export const outsideDesign =
  'I’m driven by curiosity, creativity, and connection. Outside of design, I find inspiration in music — playing piano and guitar and losing track of time in late-night karaoke sessions. I love listening to music, exploring ideas through reading, and especially diving into literature that shapes how I see people and the world.';

// Quick facts at the top of the page.
export const facts = [
  ['Based in', 'Taipei · Berlin'],
  ['Studying', 'Interface Design, FH Potsdam'],
  ['Focus', 'UX/UI, HCI, research'],
  ['Available', 'Internships from April 2027'],
];

// Newest first. `dates` is shown in mono on the left.
export const timeline = [
  {
    dates: '09/2026 – 01/2027',
    title: 'Interaction Design, Exchange Semester',
    org: '國立臺北科技大學 National Taipei University of Technology',
  },
  {
    dates: '09/2026',
    title: 'Full Scholarship',
    org: 'DAAD-ISAP',
  },
  {
    dates: '10/2023 – 03/2028',
    title: 'BA Interface Design',
    org: 'University of Applied Sciences Potsdam',
  },
  {
    dates: '05/2023 – 08/2023',
    title: 'Design Intern',
    org: 'Fuenfwerken Design',
    detail:
      'Created vector illustrations for Ernst & Young’s Tax & Law magazine, helped prepare and run a workshop for the City of Potsdam’s rebranding, ran benchmark research and built digital moodboards for UX/UI and brand concepts, accompanied and documented interviews, and designed print items.',
  },
];

// Same groups and order as the CV (public/resume.pdf). When the CV
// changes, update these too.
export const skills = [
  {
    group: 'Research + Strategy',
    items: [
      'UX research',
      'User interviews',
      'Usability testing',
      'Usability evaluation',
      'Persona development',
      'Journey mapping',
      'Heuristic evaluation',
      'Benchmark analysis',
      'Workshop facilitation',
    ],
  },
  {
    group: 'Design',
    items: [
      'UI & UX',
      'Interaction',
      'Design systems',
      'Responsive design',
      'Wireframing',
      'Prototyping',
      'Visual & brand',
      'Vector',
    ],
  },
  { group: 'Development', items: ['HTML', 'CSS', 'JS', 'C++'] },
  {
    group: 'Tools',
    items: [
      'Figma',
      'Illustrator',
      'InDesign',
      'Photoshop',
      'Dimension',
      'Premiere Pro',
      'Affinity',
      'Blender',
      'Arduino IDE',
      'Lens Studio',
      'Reality Composer',
      'Scenery',
      'Unity',
      'VS Code',
      'Microsoft 365',
      'iWork',
      'Miro',
    ],
  },
];

// CEFR levels: A1 (beginner) … C2 (mastery). 'native' fills every dot.
export const languages = [
  { name: 'Vietnamese', level: 'native' },
  { name: 'German', level: 'C2' },
  { name: 'English', level: 'C1/C2', score: 'C1' }, // dots shown for the lower bound
  { name: 'French', level: 'A2' },
  { name: 'Traditional Mandarin', level: 'A1', note: 'Studying in Taipei' },
];

export const photos = [
  { src: photo1, alt: 'A chessboard mid-game on a bamboo table, next to an iced drink' },
  { src: photo2, alt: 'A red neon shop sign on an old colonial building in Hanoi, framed by trees' },
  { src: photo3, alt: 'A moss-covered stone with a small vase, tied with straw rope' },
  { src: photo4, alt: 'A rain-soaked temple courtyard with misty mountains behind' },
];
