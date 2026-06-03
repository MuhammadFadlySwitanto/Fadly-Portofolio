import KCH from '../assets/KCH Web Digit.png';
import FAWR from '../assets/FloodAware.png';
import Ngops from '../assets/Ngopss.png';
import AvaniiERP from '../assets/Avanii ERP.png';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const projects = [
  {
    id: 1,
    title: 'Production Monitoring Dashboard',
    description:
      'Responsive dashboard for monitoring manufacturing production data integrated with IoT machine sensors. Features real-time updates and historical data visualization.',
    tags: ['React.js', 'Tailwind CSS', 'REST API', 'MQTT'],
    image: KCH,
    github: 'https://github.com/MuhammadFadlySwitanto',
    demo: '#',
  },
  {
    id: 2,
    title: 'FLOODAWARE',
    description:
      'Android-based flood monitoring and early warning application utilizing IoT sensors and Firebase Realtime Database for real-time alerts and data logging.',
    tags: ['Flutter', 'Firebase', 'NodeMCU'],
    image: FAWR,
    github: 'https://github.com/MuhammadFadlySwitanto',
    demo: '#',
  },
  {
    id: 3,
    title: 'Coffee E-Commerce UI Design',
    description:
      'UI/UX design for an F&B e-commerce platform including product browsing, cart management, and a streamlined checkout experience.',
    tags: ['Figma'],
    image: Ngops,
    github: '#',
    demo: '#',
  },
  {
    id: 4,
    title: 'ERP System UI Design',
    description:
      'Multi-module ERP interface covering Inventory, Sales, Purchase Orders, Human Resources, and Dashboard modules with consistent design language.',
    tags: ['Figma'],
    image: AvaniiERP,
    github: '#',
    demo: '#',
  },
];

export const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React.js', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    category: 'Mobile',
    skills: ['Flutter', 'Firebase', 'Supabase'],
  },
  {
    category: 'UI/UX',
    skills: ['Figma', 'Wireframing', 'Prototyping'],
  },
  {
    category: 'Integration',
    skills: ['MQTT', 'REST API'],
  },
  {
    category: 'Data',
    skills: ['Google Looker Studio', 'Microsoft Excel', 'SQL (Learning)'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const certificates = [
  { title: 'AWS Academy Data Center Technician', issuer: 'Amazon Web Services' },
  { title: 'Data Analytics Bootcamp', issuer: 'MySkill.id' },
  { title: 'Figma for UI/UX Design', issuer: 'MySkill.id' },
  { title: 'Microsoft Excel', issuer: 'MySkill.id' },
  { title: 'Creative Copywriting', issuer: 'MySkill.id' },
];

export const currentlyLearning = [
  'SQL',
  'Data Analytics',
  'AWS Cloud Fundamentals',
  'n8n Automation',
  'Backend Development',
];

export const coursework = [
  'Database Management',
  'Web Programming',
  'UI/UX Design',
  'System Analysis & Design',
  'Data Warehouse & Mining',
];
