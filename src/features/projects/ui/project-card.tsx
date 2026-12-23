import Image from 'next/image';
import Link from 'next/link';
import { RevealAnimation } from '@/shared/ui/reveal-animation';
import type { Project } from '../config/project.types';
import { ProjectStack } from './project-stack';

type ProjectCardProps = {
  index: number;
  project: Project;
};

export function ProjectCard({ index, project }: ProjectCardProps) {
  return (
    <RevealAnimation effect="scale-in" delay={index * 100} className="h-full min-w-0">
      <Link
        href={`/projects/${project.slug}`}
        className="focus-ring group flex h-full flex-col rounded-sm"
      >
        <div className="overflow-hidden rounded-plate">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-secondary">{project.category}</p>
          <p className="mt-1 text-sm font-medium text-text-secondary">{project.role}</p>
        </div>
        <h3 className="mt-2 text-[1.35rem] leading-tight font-bold tracking-tight text-text">
          {project.title}
        </h3>
        <p className="mt-3 text-body leading-relaxed text-text-muted">{project.summary}</p>

        <div className="mt-4">
          <ProjectStack names={project.stack} size="sm" />
        </div>
      </Link>
    </RevealAnimation>
  );
}
