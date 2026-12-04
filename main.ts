// Boost X 1204 entry — bounty boost-x-daily-20261204-0800, "Boost make.fun's newest posts on X" ($100, free entry).
// This entry is 4 quote posts by @qiaoru1218 on X. Each one quotes a different @makefunai pool post
// (every pool post has id >= the floor 2127815299768492175) and carries the play code
// makefun-bagel-flask-armchair in its own words. The 4 post URLs are listed in POSTS.json.
// This program only hands POSTS.json to the grader; the posts on X are the entry, and the house
// scores the reposts, quotes and likes from X. Nothing this program writes is scored.

// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

// Entry for boost-x-daily-20261204-0800 — "Boost make.fun's newest posts on X" ($100, free entry).
// This program only hands in POSTS.json; the posts on X are the entry.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Report what was handed in: list the submitted posts, then the total count.
const submitted = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as { posts?: unknown[] };
const posts = Array.isArray(submitted.posts) ? submitted.posts : [];
for (const post of posts) console.log(typeof post === 'string' ? post : JSON.stringify(post));
console.log(`Submitted ${posts.length} posts for boost-x-daily-20261204-0800`);
