export const NAME = 'Alex Faché';
export const TITLE = 'Remote Sensing Researcher';
export const SUBTITLE = '@ Boston University';
export const BIO = 'Seeking a full-time role in remote sensing, geospatial algorithms, and software engineering. Let\'s connect!';
export const RESUME = '';
export const EMAIL = '';

export const LINKEDIN = 'https://www.linkedin.com/in/alexanderfache/';
export const GITHUB = 'https://github.com/alexanderfache6';
export const YOUTUBE = 'https://www.youtube.com/@AlexFache';
export const SOCIALS = [
  { label: 'LinkedIn', icon: 'linkedin', href: LINKEDIN },
  { label: 'GitHub', icon: 'github', href: GITHUB },
  { label: 'YouTube', icon: 'youtube', href: YOUTUBE },
] as const;

// Large button next to the icons.
export const CONNECT_BUTTON_TEXT = 'Connect!';
export const CONNECT_BUTTON_LINK = LINKEDIN;

// Nav targets for sections that will be added next.
export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Industry', href: '#industry' },
  { label: 'Projects', href: '#projects' },
  { label: 'Photography', href: '#photography' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Resume', href: '#resume' },
  { label: 'Connect', href: '#connect' },
];

// Stats card placeholders.
export const STATS = [
  { value: '0+', label: 'Stat One' },
  { value: '0+', label: 'Stat Two' },
  { value: '0+', label: 'Stat Three' },
];

export const RESUME_TITLE = 'Resume';
export const RESUME_SUBTEXT = 'Remote Sensing Researcher and Software Engineer';
export const RESUME_DOWNLOAD_TEXT = 'Download PDF';
export const SKILLS: [string, string, string][] = [
  ['2027+', '', 'Seeking full-time role'],
  ['2026', '', 'Defended MA Thesis in Remote Sensing'],
  ['2025', '2026', 'MA in Remote Sensing from Boston University'],
  ['2025', '2025', 'changing things up ...'],
  ['2022', '2025', 'Senior Forward Deployed Engineer'],
  ['2021', '2021', 'MS in Electrical Engineering from Georgia Tech'],
  ['2016', '2020', 'BS in Electrical Engineering from Georgia Tech'],
];

export const RESEARCH_TITLE = 'Research Experience';
export const RESEARCH_SUBTEXT = 'I am currently a graduate research assistant in the Land Cover and Surface Climate Group at Boston University and advised by Professor Mark Friedl';

export type CarouselSlide =
  | { type: 'text'; title: string; bullets: string[]; cites?: string[] }
  | { type: 'image'; title: string; image: string; cites?: string[] }
  | {
      type: 'project';
      title: string;
      link?: string;
      linkText?: string;
      bullets: string[];
      image?: string; // src/assets/
      tech: string[]; // pills
      cites?: string[]; // extra reference keys for the footer
    };

export const RESEARCH_1: CarouselSlide = {
  type: 'text',
  title: 'Experience with',
  bullets: [
    'Optical remote sensing platforms: Landsat, Sentinel-2, PlanetScope, NEON AOP, PhenoCam',
    'Vegetation: EVI2 derived phenology metrics{Moon_2022}, vegetation indices',
    'Change detection: CCDC{Zhu_2014}, ',
    'Land cover classification: ',
    'Machine learning: random forests',
    'Cloud computing: Google Earth Engine, Shared Compute Cluster',
    'Tools: QGIS, Jupyter, ArcGIS Pro'
  ],
};
export const RESEARCH_2: CarouselSlide = {
  type: 'text',
  title: 'Defended MA Thesis in December with the Following Objectives',
  bullets: [
    'Using high spatiotemporal resolution derived phenology metrics, is it possible to perform phenology unmixing to map the FC of dryland PFTs?',
    'How do phenology high resolution FC maps compare to existing medium resolution products?',
    'What are the strengths and weaknesses of PlanetScope imagery for drylands research and FC assessment?'
  ],
};
export const RESEARCH_3: CarouselSlide = {
  type: 'image',
  title: 'AGU Fall Meeting 2026 - Poster Session',
  image: 'poster.png',
};
export const RESEARCH_4: CarouselSlide = {
  type: 'text',
  title: 'Thesis Takeaways',
  bullets: ['1', '2', '3', '4'],
};
export const RESEARCH_5: CarouselSlide = {
  type: 'text',
  title: 'Imagery and Tech Stack',
  bullets: [
    'Imagery: PlanetScope, PLSP{Moon_2022}, Landsat, Sentinel-2, NEON AOP, PhenoCam, RAP{Allred_2025}',
    'Tech Stack: HPC, Google Earth Engine, Python, GeoPandas, rasterio'
  ],
};
export const RESEARCH_6: CarouselSlide = {
  type: 'text',
  title: 'MA Thesis text',
  bullets: ['pending'],
};
export const RESEARCH_7: CarouselSlide = {
  type: 'text',
  title: 'interesting?',
  bullets: [''],
};

export const RESEARCH_CAROUSEL: CarouselSlide[] = [RESEARCH_1, RESEARCH_2, RESEARCH_3, RESEARCH_4, RESEARCH_5, RESEARCH_6, RESEARCH_7];

export const INDUSTRY_TITLE = 'Industry Experience';
export const INDUSTRY_SUBTEXT = 'Former senior full stack, enterprise software engineer';

export const INDUSTRY_1: CarouselSlide = {
  type: 'text',
  title: 'Forward Deployed Engineer (2022 - 2024)',
  bullets: ['', '', '', ''],
};
export const INDUSTRY_2: CarouselSlide = {
  type: 'text',
  title: 'Senior Forward Deployed Engineer + Customer Success Manager (2024 - 2025)',
  bullets: ['', '', '', ''],
};

// TODO c3 stuff done high level, like resume
export const INDUSTRY_CAROUSEL: CarouselSlide[] = [INDUSTRY_1, INDUSTRY_2];

// Projects section. Same structure as Research and Industry.
export const PROJECTS_TITLE = 'Projects';
export const PROJECTS_SUBTEXT = 'A collection of personal projects';

export const PROJECT_1: CarouselSlide = {
  type: 'project',
  title: 'Spatiotemporal Mapping of Annual Fire Events in Yellowstone National Park (2000 - 2024) Using CCDC',
  link: '',
  linkText: '',
  bullets: ['', '', 'CCDC{Zhu_2014}'],
  image: '/projects/ccdc.png',
  tech: ['Landsat 9', 'Google Earth Engine', 'JavaScript'],
};
export const PROJECT_2: CarouselSlide = {
  type: 'project',
  title: 'Drone YouTube Channel and Tutorials',
  link: 'https://www.youtube.com/@AlexFache',
  linkText: '',
  bullets: ['', '', ''],
  image: 'project2.png',
  tech: ['32 videos', '2.5k+ subscribers', '400k+ views'],
};
export const PROJECT_3: CarouselSlide = {
  type: 'project',
  title: '10+ Years of Fantasy Football Matchup Visualizations',
  link: '',
  linkText: '',
  bullets: ['', '', ''],
  image: 'project2.png',
  tech: ['streamlit'],
};
export const PROJECT_4: CarouselSlide = {
  type: 'project',
  title: 'Property Management via Aerial Drone Imaging, Processing, Change Detection',
  link: '',
  linkText: '',
  bullets: ['', '', ''],
  image: 'project2.png',
  tech: [''],
};

export const PROJECTS_CAROUSEL: CarouselSlide[] = [PROJECT_1, PROJECT_2, PROJECT_3, PROJECT_4];

// Title-only pages. Content to be added later.
export const PHOTOGRAPHY_TITLE = 'Photography';
export const YOUTUBE_TITLE = 'YouTube';
export const YOUTUBE_SUBTEXT = 'Follow my channel for (albeit sporadic) drone tutorials, builds, and flights.';
export const YOUTUBE_BUTTON_TEXT = 'Visit Channel';
export const YOUTUBE_PLAYLIST: string[] = [
  'https://youtu.be/O_M2sj6SWtg?si=DBoXL0jhNCtg_7WG',
  'https://youtu.be/y03S0TfaqKw?si=hBY3e-Z8la9NidZz',
  'https://youtu.be/19BwodFNUZQ?si=7-ISHp094ftAPGli',
  'https://youtu.be/jJdLuG7X3gU?si=dNtLOSr4drHHZx_V'
];

export const CONNECT_TITLE = 'Connect';
export const CONNECT_TEXT = 'If you\'re interested in my work or just want to talk about satellite products and EO, please reach out on LinkedIn';

// References for the carousel citations. Key format: name_year.
// In any bullet, write {key} where the citation belongs, e.g.
//   bullets: ['PlanetScope phenology {moon_2022}']
// Each slide numbers its citations 1, 2, 3... in order of first appearance and
// shows them as pills at the bottom of the slide. Leave url as '' for no link.
// A slide can also list extra keys in its own `cites: ['moon_2022']` field.
export const REFERENCES: Record<string, { text: string; url?: string }> = {
  Allred_2025: { text: 'Allred et al., 2025', url: 'https://doi.org/10.1038/s41597-025-06160-9' },
  Moon_2022: { text: 'Moon et al., 2022', url: 'https://doi.org/10.1038/s41597-022-01570-5' },
  Zhu_2014: { text: 'Zhu et al., 2014', url: 'https://doi.org/10.1016/j.rse.2014.01.011' },
};


// TODO page for fun sites I like, like reviews. not quite blog level
// list of tools I like