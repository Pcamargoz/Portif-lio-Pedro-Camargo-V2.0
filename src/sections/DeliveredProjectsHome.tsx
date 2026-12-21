import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { deliveredProjects } from '../content/projects';
import './ProjectsShowcase.css';
import './DeliveredProjectsHome.css';

export function DeliveredProjectsHome() {
  return (
    <section className="section delivered-home" id="projetos-feitos" aria-labelledby="projetos-feitos-titulo">
      <header className="delivered-home__header">
        <h2 id="projetos-feitos-titulo">Projetos feitos</h2>
        <Button to="/projetos" variant="solid">Ver todos os projetos</Button>
      </header>
      <div className="projects-grid">
        {deliveredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={{ ...project, loopMedia: undefined }} index={index} />
        ))}
      </div>
    </section>
  );
}
