import type { BlogPost } from "./types";

const COMMON = new Set("the a an and or of for in on to is are how what who when your you with under from can it uae dubai tax rules guide complete step by explained every which vs corporate vat".split(" "));
const words = (b: BlogPost) =>
  new Set(`${b.title} ${b.excerpt ?? ""}`.toLowerCase().match(/[a-z][a-z-]{2,}/g)?.filter((w) => !COMMON.has(w)) ?? []);

/**
 * Three related articles: closest in subject first, then the next ones in the list. Because ties go to
 * the nearest neighbours, every article is linked from others, not only the newest.
 */
export function relatedArticles(blog: BlogPost, all: BlogPost[], count = 3): BlogPost[] {
  const here = all.findIndex((b) => b.title === blog.title);
  const mine = words(blog);
  return all
    .map((b, i) => {
      if (i === here) return null;
      let score = b.category === blog.category ? 2 : 0;
      for (const w of words(b)) if (mine.has(w)) score += 1;
      return { b, score, gap: (i - here + all.length) % all.length };
    })
    .filter((x): x is { b: BlogPost; score: number; gap: number } => !!x)
    .sort((x, y) => y.score - x.score || x.gap - y.gap)
    .slice(0, count)
    .map((x) => x.b);
}
