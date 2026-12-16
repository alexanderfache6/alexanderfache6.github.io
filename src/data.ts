export const NAME = 'Alex Faché';
export const TITLE = 'Remote Sensing Researcher';
export const SUBTITLE = '@ Boston University';
export const BIO = 'Seeking a full-time role in remote sensing, geospatial algorithms, and software engineering. Let\'s connect!';

// ================================================================================

export const LINKEDIN = 'https://www.linkedin.com/in/alexanderfache/';
export const GITHUB = 'https://github.com/alexanderfache6';
export const YOUTUBE = 'https://www.youtube.com/@AlexFache';
export const SOCIALS = [
  { label: 'LinkedIn', icon: 'linkedin', href: LINKEDIN },
  { label: 'GitHub', icon: 'github', href: GITHUB },
  { label: 'YouTube', icon: 'youtube', href: YOUTUBE },
] as const;

export const CONNECT_BUTTON_TEXT = 'Connect!';
export const CONNECT_BUTTON_LINK = LINKEDIN;

// ================================================================================

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Industry', href: '#industry' },
  { label: 'Projects', href: '#projects' },
  // TODO uncomment when ready
  // { label: 'Photography', href: '#photography' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Resume', href: '#resume' },
  { label: 'Connect', href: '#connect' },
];

// export const STATS = [
//   { value: '0+', label: 'Stat One' },
//   { value: '0+', label: 'Stat Two' },
//   { value: '0+', label: 'Stat Three' },
// ];

// ================================================================================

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

// ================================================================================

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

// ================================================================================

export const RESEARCH_TITLE = 'Research Experience';
export const RESEARCH_SUBTEXT = 'I am currently a graduate research assistant in the Land Cover and Surface Climate Group at Boston University and advised by Professor Mark Friedl.';

export const RESEARCH_1: CarouselSlide = {
  type: 'text',
  title: 'Experience with',
  bullets: [
    'Optical remote sensing platforms: Landsat, Sentinel-2, PlanetScope, NEON AOP, PhenoCam',
    'Vegetation: EVI2 derived phenology metrics{Moon_2022}, vegetation indices',
    'Change detection: CCDC{Zhu_2014}',
    // 'Land cover classification: ',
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

export const RESEARCH_CAROUSEL: CarouselSlide[] = [RESEARCH_1, RESEARCH_2, RESEARCH_3, RESEARCH_5];

// ================================================================================

export const INDUSTRY_TITLE = 'Industry Experience';
export const INDUSTRY_SUBTEXT = 'Former senior full stack, enterprise software engineer.';

export const INDUSTRY_1: CarouselSlide = {
  type: 'text',
  title: 'Senior Forward Deployed Engineer + Customer Success Manager (2024 - 2025)',
  bullets: [
    'Management and deployment of enterprise applications from pilot phase to production.',
    'User acceptance testing (UAT), production readiness reviews (PRR) with leadership'
  ],
};
export const INDUSTRY_2: CarouselSlide = {
  type: 'text',
  title: 'Forward Deployed Engineer (2022 - 2024)',
  bullets: [
    'Full stack development: feature enhancements, bug fixes, operations support, application deployment.',
    'OpenSearch health monitoring dashboards for cluster resource, user activity, application logging.'
  ],
};
export const INDUSTRY_CAROUSEL: CarouselSlide[] = [INDUSTRY_1, INDUSTRY_2];

// ================================================================================

export const PROJECTS_TITLE = 'Projects';
export const PROJECTS_SUBTEXT = 'A collection of personal projects.';

export const PROJECT_1: CarouselSlide = {
  type: 'project',
  title: 'Spatiotemporal Mapping of Annual Fire Events in Yellowstone National Park (2000 - 2024) Using CCDC',
  link: '',
  linkText: '',
  bullets: [
    'Forest, barren, water classification from Landsat 9 bands: B, G, R, NIR, SWIR1, SWIR 2.',
    'Fire break event detection via CCDC{Zhu_2014}.',
    'Fire event segmentation and classification into small/medium/large spread.'
  ],
  image: '/projects/ccdc.png',
  tech: ['Landsat 9', 'Google Earth Engine'],
};
export const PROJECT_2: CarouselSlide = {
  type: 'project',
  title: 'Drone YouTube Channel and Tutorials',
  link: 'https://www.youtube.com/@AlexFache',
  linkText: '',
  bullets: ['Drone tutorials, builds, and flights.'],
  image: '/projects/youtube.png',
  tech: ['31 videos', '2.5k+ subscribers', '400k+ views'],
};
export const PROJECT_3: CarouselSlide = {
  type: 'project',
  title: '10+ Years of Fantasy Football Matchup Visualizations',
  link: '',
  linkText: '',
  bullets: [
    'Per season: standings, matchup schedule, draft recap, matchup stats.',
    'Individual manager statistics, head to head record.',
    'Historical matchups and league wide stats and records.',
    'Matchup history integrated with NFL stats.'
  ],
  image: '/projects/football.png',
  tech: ['streamlit'],
};
export const PROJECT_4: CarouselSlide = {
  type: 'project',
  title: 'Property Management via Aerial Drone Imaging, Processing, Change Detection',
  link: 'https://alexanderfache6.github.io/dronezz/',
  linkText: '',
  bullets: ['Grass health anomaly detection with Parrot Anafi drone.'],
  image: '/projects/dronezzz.png',
  tech: ['OpenCV', 'Pix4D'],
};
export const PROJECT_5: CarouselSlide = {
  type: 'project',
  title: 'US Traffic Accidents and Weather Events Analysis',
  link: 'https://alexanderfache6.github.io/traffic-accident-weather-analysis/',
  linkText: '',
  bullets: [
    'Crash analysis of 300,000+ Georgia accidents.'
  ],
  image: '/projects/GA.png',
  tech: ['Python']
}
export const PROJECT_6: CarouselSlide = {
  type: 'project',
  title: 'The Cancer Genome Atlas - Kidney Clear Cell Carcinoma',
  link: 'https://alexanderfache6.github.io/TCGA-kidney/',
  linkText: '',
  bullets: [
    'Detection of necrosis, stroma, and tumor for kidney clear cell carcinoma cells from quality controlled tissue slide samples.',
    'Image normalization, data augmentation, feature generation, dimensionality reduction.',
    'Classification via K-Nearest Neighbors, Support Vector Machine, Random Forest.'
  ],
  image: '/projects/tcga.png',
  tech: ['Python', 'KNN', 'SVM', 'RF']
}

export const PROJECTS_CAROUSEL: CarouselSlide[] = [PROJECT_1, PROJECT_2, PROJECT_3, PROJECT_4, PROJECT_5, PROJECT_6];

// ================================================================================

export const PHOTOGRAPHY_TITLE = 'Photography';

// ================================================================================

export const YOUTUBE_TITLE = 'YouTube';
export const YOUTUBE_SUBTEXT = 'Follow my channel for (albeit sporadic) drone tutorials, builds, and flights.';
export const YOUTUBE_BUTTON_TEXT = 'Visit Channel';
export const YOUTUBE_PLAYLIST: string[] = [
  'https://youtu.be/jJdLuG7X3gU?si=vRHSjq8Y1Qzzq55o',
  'https://youtu.be/0MilDCdd5Uc?si=IBkV5T_TL2ex7R3F',
  'https://youtu.be/qjk2rEYNKb8?si=5ST8cKDQAeLaQFlB',
  'https://youtu.be/JG019mdAncQ?si=qAryj9u9a8aTFEcr',
  'https://youtu.be/19BwodFNUZQ?si=HdTsnUO3QbTvD34b',
  'https://youtu.be/RfBFWSHofuU?si=wAiPgHS9msDWX6_s',
  'https://youtu.be/KstHyL5aiss?si=do3uul0Bqgmgi8QW',
  'https://youtu.be/JUQIx1xaaJY?si=2rL_JQw9ibQfK4Ik',
  'https://youtu.be/N00TCQKzFw4?si=OXY0Fuk2aEDraqY8',
  'https://youtu.be/y03S0TfaqKw?si=RhgggwXgHawV3AVU',
  'https://youtu.be/zaKCYGf6k08?si=G3dnuRQOiu9h0kNR',
  'https://youtu.be/-VmMn25OTAI?si=KXBapgE2TPZqodcZ',
  'https://youtu.be/cuWBjiecqog?si=aAV2Y-nO8rVe-WAe',
  'https://youtu.be/Bg3hINTYmuI?si=9m11Oxp0ZyjPNCYL',
  'https://youtu.be/A7JpgpJadKM?si=ncNQzmJ5drBzCWr-',
  'https://youtu.be/kWdP9cfeoEE?si=orSwnOn9O__QFjo_',
  'https://youtu.be/O_M2sj6SWtg?si=KNlBIyrSMenxirkC',
  'https://youtu.be/HFnzAb_eblk?si=MsWhK4hmT_QC_kty',
  'https://youtu.be/U5o-FI_EocY?si=yOdB0kl8653_KLis',
  'https://youtu.be/xA6Kyb1gMY8?si=95nOPpX94f09B15w',
  'https://youtu.be/yYNyzfW2K5U?si=sXCjG2KakuhR6u5C',
  'https://youtu.be/HifLeYHkYfg?si=Btnvv9vbmObfQFaw',
  'https://youtu.be/RlmGSs8XlH8?si=IccBozXNqonmBIsh',
  'https://youtu.be/BNzeVGD8IZI?si=EdwMO5i0B_E3gN6x',
  'https://youtu.be/w40P1CQQ9Ls?si=JYge4OJPU3N6u6jP',
  'https://youtu.be/xL1QglHdlYc?si=Yg_dpjRiobJ1WHMd',
  'https://youtu.be/dDOQI5NoNP0?si=la-PXI46TsXLkP_R',
  'https://youtu.be/wsrRNqihjE4?si=Z1_OOcUmEfQrR6xT',
  'https://youtu.be/6MhJuNjrY00?si=7GeId39hg6vnSaaK',
  'https://youtu.be/VckkcPoyvGk?si=2WYVqjiMkAM1AIJO',
  'https://youtu.be/UjDyiiZqQLY?si=X6msOEkIdxX9ZVG_'
];

// ================================================================================

// TODO page for fun sites I like, like reviews. not quite blog level

// ================================================================================

export const CONNECT_TITLE = 'Connect';
export const CONNECT_TEXT = 'If you\'re interested in my work or just want to talk about satellite products and EO, please reach out on LinkedIn.';

// ================================================================================

export const REFERENCES: Record<string, { text: string; url?: string }> = {
  Allred_2025: { text: 'Allred et al., 2025', url: 'https://doi.org/10.1038/s41597-025-06160-9' },
  Moon_2022: { text: 'Moon et al., 2022', url: 'https://doi.org/10.1038/s41597-022-01570-5' },
  Zhu_2014: { text: 'Zhu et al., 2014', url: 'https://doi.org/10.1016/j.rse.2014.01.011' },
};