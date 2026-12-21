import { describe, expect, it } from 'vitest';
import { getProject, projects } from './projects';

describe('catálogo de projetos', () => {
  it.each([
    ['rhaco-usinagem', 'https://rhacousinagem.com.br/'],
    ['casa-de-origem-atelie', 'https://fronend-casa-de-origem.vercel.app/'],
  ])('resolve o case %s com sua marca, capa e site público', (slug, href) => {
    const project = getProject(slug);

    expect(project).toBeDefined();
    expect(project?.brandLogo).toMatch(/^\/media\/portfolio-.*-logo\.webp$/);
    expect(project?.media).toMatchObject({ type: 'image', alt: expect.any(String) });
    expect(project?.links).toContainEqual(expect.objectContaining({ kind: 'live', href }));
  });

  it.each([
    ['rhaco-usinagem', 'rhaco-usinagem'],
    ['casa-de-origem-atelie', 'casa-de-origem'],
  ])('associa os dois formatos de vídeo e a capa de %s', (slug, basename) => {
    expect(getProject(slug)?.loopMedia).toEqual({
      webm: `/media/${basename}-loop.webm`,
      mp4: `/media/${basename}-loop.mp4`,
      poster: `/media/${basename}-loop-poster.jpg`,
    });
  });

  it('preserva os slugs legados e não resolve um slug inexistente', () => {
    expect(getProject('frans-downloads')).toBeDefined();
    expect(getProject('projeto-inexistente')).toBeUndefined();
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
  });
});
