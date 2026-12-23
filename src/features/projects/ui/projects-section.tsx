import { SectionHeading } from '@/shared/ui/section-heading';
import { projects } from '../config/projects';
import { ProjectCard } from './project-card';

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="pt-24 lg:pt-28">
      <SectionHeading id="projects-heading" title="Selected projects" />
      <ul className="mt-10 grid list-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <ProjectCard index={index} project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
