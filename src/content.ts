// Every word and fact on the page lives here. The components only decide how it looks, so adding a job or a
// project means adding an entry to a list below, newest first.

import type { IconName } from './components/Icon';
import coffeeBeansLogo from './assets/images/cbicon.jpg';
import kekaLogo from './assets/images/kekaicon.jpg';
import shoptypeLogo from './assets/images/shoptypeicon.jpg';
import sumoLogo from './assets/images/sumoicon.png';
import tezoLogo from './assets/images/tezoicon.jpg';
import bombslaughtImage from './assets/images/bombslaughtu.jpeg';
import decimatedImage from './assets/images/decimated.png';
import decimatedStrip from './assets/images/decimatedcol.jpg';
import dodgketImage from './assets/images/dodgket.jpg';
import getMeThatImage from './assets/images/getmethat.jpg';
import postonautImage from './assets/images/postonaut.jpg';
import resume from './assets/Rishabh-Pandey-Resume.pdf';

export interface Link {
  label: string;
  href: string;
  icon: IconName;
}

export interface Skill {
  title: string;
  text: string;
  groups: { name: string; tools: string[] }[];
}

export interface Job {
  from: string;
  to: string;
  role: string;
  company: string;
  logo: string;
  place: string;
  website: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface Project {
  name: string;
  kind: string;
  text: string;
  image: string;
  imageAlt: string;
  /** Fills the frame around a picture that is wider or taller than it. Match the picture's own edges. */
  imageEdge?: 'black' | 'white';
  award?: string;
  links?: Link[];
}

/** Several pictures side by side in one file. */
export interface Strip {
  image: string;
  alt: string;
  width: number;
  height: number;
  /** Where each picture is in the file, in pixels, without the black border around it. */
  parts: { x: number; y: number; width: number; height: number }[];
}

export const resumeUrl: string = resume;

// Encoded so that address harvesters reading the page source don't find it. It is decoded only on request.
const encodedEmail = 'enlrb3NpbmNlOTRAZ21haWwuY29t';
export const readEmail = () => atob(encodedEmail);

export const profile = {
  name: 'Rishabh Pandey',
  roles: 'Full stack engineer, game developer and music producer',
  intro:
    'I build backend systems, web apps and games, with 8+ years of experience in real-time platforms and financial systems.',
};

export const socialLinks: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rishabh-pandey-zykosince94/', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/zykosince94/', icon: 'github' },
  { label: 'YouTube', href: 'https://www.youtube.com/@rishabhpandey6965', icon: 'youtube' },
  { label: 'Facebook', href: 'https://www.facebook.com/zykotek/', icon: 'facebook' },
];

export const skills: Skill[] = [
  {
    title: 'Software engineering',
    text: 'I design and scale services that stay fast and reliable under heavy load, from real-time APIs to payment systems. I work across the full stack and build with microservices, events and good monitoring.',
    groups: [
      { name: 'Languages', tools: ['Go', 'C# (.NET)', 'Node.js', 'C++', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
      { name: 'Frontend', tools: ['React', 'Angular', 'HTML', 'CSS', 'Sass'] },
      { name: 'Databases', tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Neo4j', 'Cosmos DB', 'DynamoDB'] },
    ],
  },
  {
    title: 'DevOps and LiveOps',
    text: 'I practise test-driven development on both frontend and backend, and help design the pipelines that build and deploy them. I also build the LiveOps tools that teams use to run a live product.',
    groups: [
      { name: 'Cloud and containers', tools: ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud'] },
      { name: 'Build and source control', tools: ['Jenkins', 'Git', 'Perforce'] },
      { name: 'Events and monitoring', tools: ['Kafka', 'Prometheus', 'Grafana', 'Jaeger'] },
    ],
  },
  {
    title: 'Game development',
    text: 'At Sumo Digital I worked on backend services and tools for two unannounced cross-platform games. On my own, as ZYKOTEK, I have licensed and released more than 10 games, starting in my early school years.',
    groups: [
      { name: 'Engines', tools: ['Unreal Engine', 'Unity', 'Flash', 'ActionScript'] },
      { name: 'Art and audio', tools: ['Blender', 'Photoshop', 'GIMP', 'Reaper'] },
    ],
  },
  {
    title: 'Music',
    text: 'WIP',
    groups: [],
  },
];

export const jobs: Job[] = [
  {
    from: 'Nov 2022',
    to: 'Mar 2025',
    role: 'Senior Programmer',
    company: 'Sumo Digital',
    logo: sumoLogo,
    place: 'Pune, India and Sheffield, UK',
    website: 'https://www.sumo-digital.com/',
    summary:
      'Built backend services for two unannounced cross-platform games, including ranked play, matchmaking, wallets and rewards.',
    highlights: [
      'Designed low-latency services that keep game state in sync across platforms in real time.',
      'Built ranked PvP and PvE systems, with Elo-based ratings and scoring that handle constant, simultaneous updates.',
      'Built services for digital wallets, player sessions and rule-based rewards.',
      'Created event-driven telemetry pipelines for monitoring and analytics.',
      'Built internal tools to inspect data, debug problems and change live settings without downtime.',
      'Worked with the DevOps team on cloud deployment pipelines.',
      'Made the systems easier to scale, and easier to operate through better monitoring and tools.',
    ],
    tools: [
      'Go', 'C# (.NET Core)', 'C++', 'Python', 'Unreal Engine', 'ImGui', 'Node.js', 'Redis', 'Google Cloud',
      'Perforce', 'Azure DevOps', 'Docker',
    ],
  },
  {
    from: 'Sept 2020',
    to: 'Oct 2022',
    role: 'Senior/Lead Engineer, Shoptype',
    company: 'CoffeeBeans Consulting',
    logo: shoptypeLogo,
    place: 'Bangalore, India',
    website: 'https://www.shoptype.com/',
    summary:
      'Led frontend and backend work on a community marketplace where shoppers, influencers and brands buy, share and earn.',
    highlights: [
      'Made the key technical decisions and led their implementation across the frontend and backend.',
      'Designed wallet, ledger and payment services, with SDKs, that keep every transaction consistent and auditable.',
      'Built microservices for financial transactions that are safe to retry and recover from failures.',
      'Designed a scalable backend on Kafka and PostgreSQL for a high volume of marketplace activity.',
    ],
    tools: [
      'Go', 'Kafka', 'PostgreSQL', 'MongoDB', 'Neo4j', 'Elasticsearch', 'GraphQL', 'Node.js', 'React', 'Redux',
      'TypeScript', 'AWS', 'Docker', 'Kubernetes', 'Jenkins',
    ],
  },
  {
    from: 'Dec 2019',
    to: 'Aug 2020',
    role: 'Senior Consultant, R4 by Unibiz',
    company: 'CoffeeBeans Consulting',
    logo: coffeeBeansLogo,
    place: 'Bangalore, India',
    website: 'https://www.unibiz.com/products/r2.html',
    summary: 'Developed configurable rental equipment management software, and made it 150–200% faster.',
    highlights: [
      'Found and fixed bottlenecks, memory leaks and inefficient code, making both the backend API and the frontend 150–200% faster.',
      'Led performance work, refactoring and the move to better practices across the application and the team.',
      'Worked on both the frontend and the backend microservices.',
    ],
    tools: [
      'C# (.NET Core)', 'React', 'Redux Saga', 'Node.js', 'TypeScript', 'MongoDB', 'Redis', 'NGINX', 'Docker',
      'Kubernetes', 'JMeter', 'Jaeger',
    ],
  },
  {
    from: 'Jun 2019',
    to: 'Nov 2019',
    role: 'Senior Engineer, Travelogixx',
    company: 'Technovert/Tezo, for Cox & Kings',
    logo: tezoLogo,
    place: 'Hyderabad and Mumbai, India',
    website: 'https://www.tezo.com/',
    summary: 'Built a travel platform for booking flights, trains, buses, hotels and holiday packages.',
    highlights: [
      'Connected Microsoft Dynamics CRM to manage leads, customer conversations and reservations.',
      'Worked on Sitecore microservices built on the Helix architecture, and on frontend features and optimisation.',
      'Planned and divided the work, and coordinated it between teams.',
    ],
    tools: [
      'C# (.NET)', 'ASP.NET MVC 5', 'Web API', 'Sitecore', 'MySQL', 'Redis', 'AngularJS', 'TypeScript', 'jQuery',
      'IIS',
    ],
  },
  {
    from: 'Dec 2018',
    to: 'May 2019',
    role: 'Full Stack Developer, Keka',
    company: 'Keka/Technovert/Tezo',
    logo: kekaLogo,
    place: 'Hyderabad, India',
    website: 'https://www.keka.com/',
    summary: 'Led the new responsive frontend for Keka, an HR and payroll product.',
    highlights: [
      'Led the new Angular 7 codebase, including customisable themes and widgets.',
      'Built the main parts of Engage: the timeline, announcements, polls and articles.',
      'Moved the performance management system from AngularJS to a modern stack.',
    ],
    tools: ['C# (.NET)', 'Web API', 'MySQL', 'Cosmos DB', 'Angular 7', 'AngularJS', 'TypeScript', 'Sass'],
  },
  {
    from: 'Jun 2017',
    to: 'Nov 2018',
    role: 'Full Stack Developer, KekaHire',
    company: 'Technovert/Tezo',
    logo: kekaLogo,
    place: 'Hyderabad, India',
    website: 'https://www.keka.com/applicant-tracking-system',
    summary: 'Led the development of an applicant tracking system, from an early prototype to a complete product.',
    highlights: [
      'Rebuilt the AngularJS prototype in Angular 4 and TypeScript, with a new frontend and backend that are easier to scale and maintain.',
      'Built resume parsing, interview scheduling, email templates, LinkedIn integration, scheduled jobs and role management.',
      'Stepped in as team lead when needed, and handled DevOps tasks.',
    ],
    tools: [
      'C# (.NET)', 'ASP.NET MVC 5', 'Web API', 'MySQL', 'Cosmos DB', 'Angular 4–7', 'TypeScript', 'jQuery',
      'Bootstrap 4', 'Sass', 'IIS',
    ],
  },
];

/** The project shown large, above the others. */
export const featuredProject: Project & { strip: Strip } = {
  name: 'Decimated',
  kind: 'Browser game',
  text: 'A fast side-scrolling shooter about mutants, mercenaries and the truth behind a virus outbreak. The story unfolds through cinematic cutscenes, weather effects and music by artists from around the world. Over a billion plays.',
  award: 'Runner-up, Student Game of the Year, NASSCOM Game Developer Conference (NGDC) 2014',
  image: decimatedImage,
  imageAlt: 'Decimated artwork: a masked fighter with two guns, outlined in glowing red',
  strip: {
    image: decimatedStrip,
    alt: 'The award and the ceremony, next to three scenes from Decimated',
    width: 2879,
    height: 604,
    parts: [
      { x: 32, y: 29, width: 815, height: 547 },
      { x: 879, y: 29, width: 638, height: 547 },
      { x: 1548, y: 29, width: 636, height: 547 },
      { x: 2214, y: 29, width: 637, height: 547 },
    ],
  },
  links: [
    { label: 'Play', href: 'games/decimated.html', icon: 'play' },
    { label: 'Trailer', href: 'https://www.youtube.com/watch?v=SUcH9DW0pRE', icon: 'video' },
  ],
};

export const projects: Project[] = [
  {
    name: 'Bombslaught',
    kind: 'Browser game',
    text: 'A terrorist force is about to invade your homeland, and only you can stop it. Hold the line, upgrade your weapons and defences, and fight through a brutal shoot ’em up.',
    image: bombslaughtImage,
    imageEdge: 'black',
    imageAlt: 'Bombslaught artwork: a soldier on a wall shooting at a crowd of attackers, with the game’s logo',
    links: [{ label: 'Play', href: 'games/bombslaught.html', icon: 'play' }],
  },
  {
    name: 'GetMeThat',
    kind: 'Mobile app',
    text: 'Take a photo and the app identifies what’s in it, such as the make and model of a car, then lists nearby shops that sell it. Built for iOS and Android with NativeScript, Angular and Bing APIs.',
    award: '2nd place in a company-wide hackathon',
    image: getMeThatImage,
    imageEdge: 'white',
    imageAlt: 'GetMeThat search results: three matching toys with prices and ratings',
  },
  {
    name: 'Postonaut',
    kind: 'VS Code extension',
    text: 'An open-source REST client inspired by Postman. Build requests with params and headers, test them without leaving the editor, and return to past requests and responses. Built with AngularJS.',
    image: postonautImage,
    imageEdge: 'white',
    imageAlt: 'Postonaut with a request’s params and headers on the left and its JSON response on the right',
    links: [{ label: 'Code', href: 'https://github.com/zykosince94/postonaut', icon: 'code' }],
  },
  {
    name: 'Dodgket',
    kind: 'PC game',
    text: 'A rocket-dodging game inspired by Space Invaders, written entirely in C++ for my senior secondary school project. It draws its animation in real time and saves scores to a file.',
    image: dodgketImage,
    imageEdge: 'black',
    imageAlt: 'Dodgket: a red ball avoiding white line-drawn rockets on a black screen',
  },
];
