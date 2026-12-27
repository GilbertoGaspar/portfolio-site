import ggHabitTracker from '../assets/images/gg-habit-tracker.png';
import apbTrader from '../assets/images/apbTrader.png';
import ggMovieDb from '../assets/images/gg-movie-db.png';
import reduxTwitter from '../assets/images/reduxTwitter.png';
import bgNight from '../assets/images/bg-ny-pixel-night.jpg';
import bgDay from '../assets/images/bg-ny-pixel-day.jpg';

export const PROFILE = {
  owner: 'Gilberto Gaspar',
  role: 'AI-Native Software Engineer',
  coreStack: 'React · Next.js · TypeScript',
  focus: 'Scalable UI & AI Workflows',
  status: 'Open to Opportunities',
  socials: {
    github: 'https://github.com/GilbertoGaspar',
    linkedin: 'https://www.linkedin.com/in/gaspargilberto/',
    email: 'gilbertogaspar1996@gmail.com',
  },
  backgrounds: {
    night: bgNight,
    day: bgDay,
  },
};

export const PROJECTS = [
  {
    id: 'gg-habit-tracker',
    num: '01',
    category: 'FEATURED · NEXT.JS',
    title: 'GG Habit Tracker',
    description:
      'A clean, high-speed habit-tracking web app built with Next.js for daily consistency, streak clarity, and effortless mobile logging.',
    stack: ['Next.js', 'React', 'Responsive UI'],
    imgSrc: ggHabitTracker,
    demoUrl: 'https://gg-habit-tracker.vercel.app/',
    sourceUrl: 'https://github.com/GilbertoGaspar/gg-habit-tracker',
  },
  {
    id: 'apb-trader',
    num: '02',
    category: 'MARKETPLACE UI',
    title: 'APB Trader',
    description:
      'Structured trading platform built with React, React Router, and Bootstrap for fast client-side item browsing and filtering.',
    stack: ['React', 'React Router', 'Bootstrap'],
    imgSrc: apbTrader,
    demoUrl: 'https://apb-trader.netlify.app/',
    sourceUrl: 'https://github.com/GilbertoGaspar/APB-Trader-React',
  },
  {
    id: 'movies-db',
    num: '03',
    category: 'MEDIA DISCOVERY',
    title: 'Movies DB',
    description:
      'Interactive film discovery experience powered by React and Material-UI with live search, structured detail views, and responsive card browsing.',
    stack: ['React', 'Material-UI', 'React Router'],
    imgSrc: ggMovieDb,
    demoUrl: 'https://gg-movie-db.netlify.app/',
    sourceUrl: 'https://github.com/GilbertoGaspar/Movies-DB',
  },
  {
    id: 'redux-twitter',
    num: '04',
    category: 'STATE ARCHITECTURE',
    title: 'Redux Twitter',
    description:
      'Social feed application demonstrating predictable centralized Redux state management and clean modular React components.',
    stack: ['React', 'Redux', 'React Router'],
    imgSrc: reduxTwitter,
    demoUrl: 'https://redux-twitter.netlify.app/',
    sourceUrl: 'https://github.com/GilbertoGaspar/Redux-Twitter',
  },
];

export const CAPABILITIES = [
  {
    num: '01 // FRONTEND',
    title: 'React & Next.js Systems',
    description:
      'Scalable component architectures, crisp routing, predictable state flows, and fast modern Vite/Next.js builds.',
  },
  {
    num: '02 // AI-NATIVE',
    title: 'AI-Accelerated Delivery',
    description:
      'Combining strong engineering judgment with modern agentic tooling to iterate rapidly without sacrificing maintainability.',
  },
  {
    num: '03 // ACCESSIBILITY',
    title: 'Human-Centered UX',
    description:
      'Responsive layouts, WCAG contrast, full keyboard navigation, and tactile micro-interactions across desktop and mobile.',
  },
];
