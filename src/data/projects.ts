export type ProjectCategory = 'Full Stack' | 'Frontend';

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  imageUrl: string;
  imageAlt: string;
  repoUrl: string;
  /** Add a live URL after migrating deployments off legacy Heroku dynos. */
  liveUrl?: string;
}

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'Frontend',
];

export const PROJECTS: Project[] = [
  {
    id: 'tasks-table-crud-mern',
    title: 'Tasks Table CRUD (MERN)',
    summary:
      'Full-stack CRUD application with login implementation, structured task table, and persistent MongoDB storage.',
    description:
      'Built with React, TypeScript, Redux, Node.js, and MongoDB. Supports user authentication and full create, read, update, and delete workflows for managing tasks.',
    category: 'Full Stack',
    tech: ['React', 'TypeScript', 'Redux', 'Node.js', 'MongoDB'],
    imageUrl: '/images/react-crud.webp',
    imageAlt: 'Screenshot of the Tasks Table CRUD MERN web application',
    repoUrl: 'https://github.com/GalZisin/Tasks-Table-CRUD-MERN',
    // Legacy Heroku URL removed until migrated: https://tasks-table-mern-ts-gz.herokuapp.com/
  },
  {
    id: 'todolist-react-ts',
    title: 'TodoList App',
    summary:
      'Responsive task manager with filtering options and automatic browser persistence.',
    description:
      'Built with React, Redux, TypeScript, and redux-localstorage-simple. Lets users add, toggle, remove, and filter tasks while persisting state locally.',
    category: 'Frontend',
    tech: ['React', 'TypeScript', 'Redux', 'LocalStorage'],
    imageUrl: '/images/react-todolist.webp',
    imageAlt: 'Screenshot of the React and TypeScript TodoList application',
    repoUrl: 'https://github.com/GalZisin/TodoList-React-Typescript',
    // Legacy Heroku URL removed until migrated: https://todolist-react-typescript.herokuapp.com/
  },
  {
    id: 'angular-calendar-organizer',
    title: 'Calendar Organizer',
    summary:
      'Date-based calendar organizer with cloud-backed task saving using Firebase.',
    description:
      'Built with Angular 11 and Firebase. Allows selecting dates on a monthly calendar view and creating, viewing, or removing scheduled tasks in real time.',
    category: 'Full Stack',
    tech: ['Angular', 'TypeScript', 'Firebase'],
    imageUrl: '/images/angular-calendar.webp',
    imageAlt: 'Screenshot of the Angular calendar organizer application',
    repoUrl: 'https://github.com/GalZisin/angular11-organizer',
    // Legacy Heroku URL removed until migrated: https://angular11-calendar-organizer.herokuapp.com/
  },
  {
    id: 'gz-portfolio',
    title: 'GZ Portfolio Site',
    summary:
      'Personal developer portfolio engineered for speed, accessibility, and clean structure.',
    description:
      'Upgraded from Create React App to Vite, React 19, and strict TypeScript with WebP assets, structured data files, responsive CSS, category filtering, and WCAG-focused semantics.',
    category: 'Frontend',
    tech: ['React', 'TypeScript', 'Vite', 'CSS'],
    imageUrl: '/images/portfolio-site.webp',
    imageAlt: 'Screenshot of Gal Zisin personal portfolio website',
    repoUrl: 'https://github.com/GalZisin/Gal-Zisin-portfolio',
  },
];
