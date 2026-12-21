import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { deliveredProjects } from '../content/projects';
import '../sections/ProjectsShowcase.css';
import './ProjectsPage.css';

export default function ProjectsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Projetos — Pedro César Camargo';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="section projects-page">
      <header className="projects-page__header">
        <h1>Projetos</h1>
        <Link className="inline-link" to="/#projetos">Ver projetos selecionados na página inicial →</Link>
      </header>

      <section aria-labelledby="projetos-feitos">
        <h2 id="projetos-feitos">Projetos feitos</h2>
        <p>Trabalhos comerciais entregues.</p>
        <div className="projects-grid">
          {deliveredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
