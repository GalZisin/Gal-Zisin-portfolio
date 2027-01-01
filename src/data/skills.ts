export interface SkillItem {
  name: string;
  iconKey?:
    | 'html'
    | 'css'
    | 'js'
    | 'react'
    | 'angular'
    | 'dotnet'
    | 'java'
    | 'spring'
    | 'hibernate'
    | 'node'
    | 'database'
    | 'firebase'
    | 'azure';
}

export interface SkillGroup {
  id: string;
  title: string;
  iconKey: 'frontend' | 'backend' | 'cloud';
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Front End Development',
    iconKey: 'frontend',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'js' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Angular', iconKey: 'angular' },
    ],
  },
  {
    id: 'backend',
    title: 'Back End Development',
    iconKey: 'backend',
    items: [
      { name: '.NET C# (Win / Web)', iconKey: 'dotnet' },
      { name: 'Java', iconKey: 'java' },
      { name: 'Spring', iconKey: 'spring' },
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'Node.js', iconKey: 'node' },
    ],
  },
  {
    id: 'databases-cloud',
    title: 'Databases & Cloud',
    iconKey: 'cloud',
    items: [
      { name: 'MSSQL', iconKey: 'database' },
      { name: 'Oracle', iconKey: 'database' },
      { name: 'MySQL', iconKey: 'database' },
      { name: 'MongoDB', iconKey: 'database' },
      { name: 'Firebase', iconKey: 'firebase' },
      { name: 'Azure', iconKey: 'azure' },
    ],
  },
];
