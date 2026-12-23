import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getProject, projects } from './projects';

describe('projects', () => {
  it('should have unique slugs that are safe in a URL', () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(projects)('should have an existing cover with alt text for $slug', ({ cover }) => {
    expect(existsSync(join(process.cwd(), 'public', cover.src))).toBe(true);
    expect(cover.alt).not.toBe('');
  });

  it.each(projects)('should not repeat technologies in $slug', ({ stack }) => {
    expect(new Set(stack).size).toBe(stack.length);
  });
});

describe('getProject', () => {
  it('should return the project with the given slug', () => {
    expect(getProject('darts')?.slug).toBe('darts');
  });

  it('should return undefined for an unknown slug', () => {
    expect(getProject('unknown')).toBeUndefined();
  });
});
