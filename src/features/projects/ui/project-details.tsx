import { LuArrowLeft } from 'react-icons/lu';
import { RevealAnimation } from '@/shared/ui/reveal-animation';
import { SectionLink } from '@/shared/ui/section-link';
import type { Project } from '../config/project.types';
import { BulletList } from './bullet-list';
import { DetailSection } from './detail-section';
import { GalleryImage } from './gallery-image';
import { ProjectStack } from './project-stack';

type ProjectDetailsProps = {
  project: Project;
};

function ProjectHeading({ project }: ProjectDetailsProps) {
  const typeAndCompany = [project.type, project.company].filter(Boolean);

  return (
    <>
      <div className="mt-8">
        <p className="text-sm font-medium text-secondary">{project.category}</p>
        <p className="mt-1 text-sm font-medium text-text-secondary">{project.role}</p>
      </div>
      <h1 className="mt-3 max-w-[46rem] text-content-title leading-none font-bold tracking-tight text-text">
        {project.title}
      </h1>
      {typeAndCompany.length > 0 ? (
        <p className="mt-4 text-body text-text-muted">{typeAndCompany.join(' · ')}</p>
      ) : null}
    </>
  );
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const overview = project.overview ?? [project.summary];

  return (
    <article className="pt-16 lg:pt-20">
      <SectionLink
        section="projects"
        className="focus-ring inline-flex items-center gap-2 text-body font-medium text-text-muted transition-colors duration-300 hover:text-accent"
      >
        <LuArrowLeft aria-hidden="true" className="size-4" />
        Back to Selected projects
      </SectionLink>
      <ProjectHeading project={project} />

      <DetailSection id="project-overview" title="Project Overview">
        <div className="mt-4 max-w-[46rem] space-y-4 text-[clamp(1.125rem,1.5vw,1.5rem)] leading-[1.7] text-text-muted">
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </DetailSection>

      {project.features ? (
        <DetailSection id="project-features" title="Key Features">
          <BulletList items={project.features} />
        </DetailSection>
      ) : null}

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2">
        <GalleryImage image={project.cover} />
      </div>

      <DetailSection id="project-stack" title="Technology Stack">
        <RevealAnimation className="mt-4">
          <ProjectStack names={project.stack} />
        </RevealAnimation>
      </DetailSection>
    </article>
  );
}
