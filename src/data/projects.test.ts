import { describe, expect, it } from 'vitest';
import { projectFilters, projects } from './projects';

describe('projects data', () => {
  it('uses unique ids', () => {
    const ids = projects.map((project) => project.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has complete content', () => {
    for (const project of projects) {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.accent).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('has valid links when provided', () => {
    for (const project of projects) {
      const repoUrl = project.repoUrl;
      const demoUrl = project.demoUrl;

      if (repoUrl) {
        expect(() => new URL(repoUrl)).not.toThrow();
      }

      if (demoUrl) {
        expect(() => new URL(demoUrl)).not.toThrow();
      }
    }
  });

  it('only uses filters that match a project', () => {
    const tags = new Set(projects.flatMap((project) => project.tags));

    for (const filter of projectFilters) {
      expect(filter === 'All' || tags.has(filter)).toBe(true);
    }
  });
});
