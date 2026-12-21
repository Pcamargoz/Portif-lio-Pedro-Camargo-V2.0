import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../content/types';
import { Kicker } from './Kicker';
import { ProjectLoop } from './MediaFrame';
import { TagList } from './TagList';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

/**
 * Card da vitrine de projetos na home (design novo, coerente com a estética do
 * legado). O card inteiro é um link para a página rica do projeto.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const detail = useRef<HTMLAnchorElement>(null);
  const number = String(index + 1).padStart(2, '0');
  const techs = project.tech.slice(0, 5);

  const href = `/projetos/${project.slug}`;
  const linkLabel = `Ver projeto ${project.title}`;
  const content = (
    <>
      <div className="project-card__top">
        {project.brandLogo ? (
          <img className="project-card__brand" src={project.brandLogo} alt="" width="132" height="48" />
        ) : (
          <span className="project-card__num" aria-hidden="true">{number}</span>
        )}
        <Kicker tone="accent">{project.status}</Kicker>
      </div>

      {project.loopMedia ? (
        <ProjectLoop media={project.loopMedia} fallback={project.media} title={project.title} fallbackFocus={detail} />
      ) : project.brandLogo && (
        <img className="project-card__cover" src={project.media.src} alt={project.media.alt} width="800" height="450" />
      )}
      <h3 className="project-card__title">{project.title}</h3>

      <p className="project-card__summary">{project.summary}</p>

      <div className="project-card__cats">
        {project.categories.map((cat) => (
          <Kicker key={cat} tone="muted">
            {cat}
          </Kicker>
        ))}
      </div>

      {techs.length > 0 && <TagList tags={techs} label={`Tecnologias de ${project.title}`} />}

      {project.demoSoon && (
        <span className="project-card__soon">Demo · em breve</span>
      )}

    </>
  );

  if (project.loopMedia) {
    return (
      <article className="project-card" data-accent={project.accent}>
        {content}
        <Link ref={detail} to={href} className="project-card__cta project-card__detail" aria-label={linkLabel}>
          Ver projeto →
        </Link>
      </article>
    );
  }

  return (
    <Link to={href} className="project-card" data-accent={project.accent} aria-label={linkLabel}>
      {content}
      <span className="project-card__cta" aria-hidden="true">Ver projeto →</span>
    </Link>
  );
}
