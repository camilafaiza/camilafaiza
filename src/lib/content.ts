import { getCollection, type CollectionKey } from 'astro:content';

/** Entri non-draft, terbaru dulu. Draft tetap tampil saat `npm run dev`. */
export async function published<C extends 'projects' | 'writing' | 'notes'>(name: C & CollectionKey) {
  const items = await getCollection(name, ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
