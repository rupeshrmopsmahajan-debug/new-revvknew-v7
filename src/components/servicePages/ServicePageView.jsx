import { BlockRenderer } from './blocks';

export function ServicePageView({ page }) {
  const blocks = Array.isArray(page.blocks) ? page.blocks : [];

  return (
    <main>
      {blocks.map((block, index) => (
        <BlockRenderer key={`${block?.key ?? 'unknown'}-${index}`} block={block} />
      ))}
    </main>
  );
}
