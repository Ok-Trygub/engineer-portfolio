import { describe, expect, it } from 'vitest';
import { findTechnologies } from './find-technologies';
import { skillCategories, technologies } from './technologies';

describe('findTechnologies', () => {
  it('should take the icon from the catalog', () => {
    expect(findTechnologies(['React'])[0]?.icon).toBeDefined();
  });

  it('should keep the requested order', () => {
    const names = findTechnologies(['SVG', 'React', 'Docker']).map(({ name }) => name);

    expect(names).toEqual(['SVG', 'React', 'Docker']);
  });
});

describe('technologies', () => {
  it('should have unique names', () => {
    const names = technologies.map(({ name }) => name);

    expect(new Set(names).size).toBe(names.length);
  });

  it('should not show hidden technologies in skills', () => {
    const names = skillCategories
      .flatMap((category) => category.technologies)
      .map(({ name }) => name);

    expect(names).toContain('React');
    expect(names).not.toContain('SVG');
  });
});
