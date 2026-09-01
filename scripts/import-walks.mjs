// import-walks.mjs — the projection pipeline, v0.
// THE LAW: this site is a projection of the Akashic library. Walks are never
// authored here; they are FILED there (doc door, arc unofficial-college) and
// imported by this script. Publishing = filing an atom + rerunning the build.
// Run: node scripts/import-walks.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const LIBRARY = 'E:/AI-Setup/docs/library';
const OUT = new URL('../src/content/walks/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// The public roster: atom slug fragment -> site metadata. A walk ships ONLY
// if it is named here — this list IS the public flag, until the atom plane
// grows a visibility field (planned; see attention-architecture build map).
const PUBLIC_WALKS = [
  { match: 'cpu-core-architecture-walk-01-v2', slug: 'walk-01-the-machine-refuses-to-wait', number: 1, title: 'A Memory System with a Small Arithmetic Habit' },
  { match: 'cpu-core-architecture-walk-02', slug: 'walk-02-the-hostage-negotiations', number: 2, title: 'The Hostage Negotiations' },
  { match: 'cpu-core-architecture-walk-03', slug: 'walk-03-the-rogues-gallery', number: 3, title: "The Rogues' Gallery and the Two Religions" },
];

const shelf = join(LIBRARY, 'report');
const files = readdirSync(shelf);
let imported = 0;

for (const walk of PUBLIC_WALKS) {
  const file = files.find(f => f.includes(walk.match));
  if (!file) { console.error(`MISSING in library: ${walk.match}`); continue; }
  const raw = readFileSync(join(shelf, file), 'utf-8');

  // Strip the akashic header block (--- ... ---) and the GENERATED banner;
  // keep the body verbatim — the atom is the truth, we only re-dress it.
  // PRESENTATION TRANSFORM (temporary): the filed atoms predate the series
  // rename to Forest Walks; project Lecture->Walk until the v2 atoms (cited
  // + renamed) supersede them. Series labels are dress, not facts.
  const body = raw
    .replace(/^---[\s\S]*?---\s*/m, '')
    .replace(/<!--[\s\S]*?-->\s*/m, '')
    .replace(/Lecture/g, 'Walk')
    .replace(/lecture/g, 'walk')
    // REDACTION (scrub policy): no local machine paths on the public plane.
    // Ref [75] cites an internal benchmark by its memory-file path; the public
    // form names the artifact, not the filesystem. Proper fix rides the next mint.
    .replace(/C:\\Users\\[^\s)]+/g, 'internal lab record (methodology note pending)')
    .trim();

  // Extract the atom id from the header for provenance display on-site.
  const atomId = (raw.match(/akashic_id:\s*(\S+)/) || [])[1] ?? 'unknown';
  const date = (raw.match(/date:\s*(\S+)/) || [])[1] ?? '';

  const fm = [
    '---',
    `title: ${JSON.stringify(walk.title)}`,
    `number: ${walk.number}`,
    `series: "Forest Walks"`,
    `date: ${JSON.stringify(date)}`,
    `atom: ${JSON.stringify(atomId)}`,
    `sourceFile: ${JSON.stringify(basename(file))}`,
    '---',
    '',
  ].join('\n');

  writeFileSync(new URL(`${walk.slug}.md`, OUT), fm + body + '\n');
  imported++;
  console.log(`imported: ${walk.slug}  <-  ${file}`);
}

console.log(`${imported}/${PUBLIC_WALKS.length} walks projected from the library.`);
