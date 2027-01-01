import type { ReactNode } from 'react';
import {
  FaAngular,
  FaCss3Alt,
  FaDatabase,
  FaFire,
  FaGlobe,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaLayerGroup,
  FaLeaf,
  FaMicrosoft,
  FaNodeJs,
  FaReact,
  FaTools,
  FaWindows,
} from 'react-icons/fa';
import { SKILL_GROUPS, type SkillGroup, type SkillItem } from '../data/skills';

const GROUP_ICONS: Record<SkillGroup['iconKey'], ReactNode> = {
  frontend: <FaGlobe aria-hidden="true" />,
  backend: <FaTools aria-hidden="true" />,
  cloud: <FaDatabase aria-hidden="true" />,
};

const SKILL_ICONS: Record<NonNullable<SkillItem['iconKey']>, ReactNode> = {
  html: <FaHtml5 aria-hidden="true" />,
  css: <FaCss3Alt aria-hidden="true" />,
  js: <FaJsSquare aria-hidden="true" />,
  react: <FaReact aria-hidden="true" />,
  angular: <FaAngular aria-hidden="true" />,
  dotnet: <FaWindows aria-hidden="true" />,
  java: <FaJava aria-hidden="true" />,
  spring: <FaLeaf aria-hidden="true" />,
  hibernate: <FaLayerGroup aria-hidden="true" />,
  node: <FaNodeJs aria-hidden="true" />,
  database: <FaDatabase aria-hidden="true" />,
  firebase: <FaFire aria-hidden="true" />,
  azure: <FaMicrosoft aria-hidden="true" />,
};

export function Skills() {
  return (
    <section className="section section-dark skills" id="skills" aria-labelledby="skills-heading">
      <div className="max-width">
        <div className="section-header">
          <h2 id="skills-heading" className="section-title">
            My Skills
          </h2>
          <p className="section-subtitle">What I know</p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-card">
              <div className="skill-card-icon">{GROUP_ICONS[group.iconKey]}</div>
              <h3 className="skill-card-title">{group.title}</h3>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    {skill.iconKey && (
                      <span className="skill-item-icon">{SKILL_ICONS[skill.iconKey]}</span>
                    )}
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
