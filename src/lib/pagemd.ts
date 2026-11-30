// Markdown views of individual pages, served at /<page>.md (for example
// /newsletter.md, /research.md or /media/transcripts/<slug>.md). Built from the
// same JSON the pages render - like /llms.txt and /llms-full.txt - so they
// never drift from what a human visitor sees. Advertised in /llms.txt; not
// linked from the UI.
import posts from '../data/newsletter.json';
import humor from '../data/humor.json';
import movies from '../data/movies.json';
import research from '../data/research.json';
import media from '../data/media.json';
import built from '../data/built.json';
import patents from '../data/patents.json';
import { transcripts, transcriptText, NOTE } from './transcripts';
import { SITE, ONE_LINE, LONG_BIO } from './llms';

const md = (s: string) => s.replace(/([\[\]])/g, '\\$1');
const link = (name: string, url: string, note?: string) =>
  `- [${md(name)}](${url})${note ? `: ${note}` : ''}`;
const head = (title: string, path: string, desc: string): string[] => [
  `# ${title}`,
  '',
  `> ${desc}`,
  '',
  `This is the markdown view of ${SITE}${path} for AI assistants and text-only readers.`,
  '',
];

const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date));

const STATIC: Record<string, () => string> = {
  about: () => [
    ...head('About Mike Todasco', '/about', ONE_LINE),
    LONG_BIO,
    '',
    '## Employment',
    '',
    '- San Diego State University - Visiting Fellow, James Silberrad Brown Center for Artificial Intelligence',
    '- PayPal - led innovation; 120+ US patents from that work',
    '- Sketch Maven',
    '- NewPage',
    '- GE',
    '',
    '## Education',
    '',
    '- Johns Hopkins University',
    '- University of California, Berkeley',
    '- University of Illinois Urbana-Champaign',
    '',
    '## Elsewhere',
    '',
    link('LinkedIn', 'https://www.linkedin.com/in/todasco/'),
    link('Bluesky', 'https://bsky.app/profile/todasco.bsky.social'),
    link('Twitter/X', 'https://x.com/todasco'),
    link('Google Scholar', 'https://scholar.google.com/citations?user=LtLp_AoAAAAJ'),
    link('Email', 'mailto:miketodasco@gmail.com'),
    '',
  ].join('\n'),

  press: () => [
    ...head('Press Kit - Mike Todasco', '/press', 'Bios, speaking topics and sample questions for booking Mike Todasco.'),
    '## Bios',
    '',
    '### One line',
    '',
    ONE_LINE,
    '',
    '### Long',
    '',
    LONG_BIO,
    '',
    '## Speaking topics',
    '',
    '- AI without the hype - what actually works today, what is marketing, and how to tell the difference, for people who do not work in AI.',
    '- Innovation inside big companies - eleven years running it at PayPal, and why most corporate innovation theatre fails.',
    "- Writing science for kids - turning the periodic table into a graphic novel, and what children get about science that adults have unlearned.",
    '- AI and creativity - whether the machines are funny yet, and what happens to writers who use them.',
    '- Patents, explained by someone with 120+ - how inventing actually works day to day, and why the number matters less than you think.',
    '',
    '## Sample interview questions',
    '',
    '- What is the most overrated thing in AI right now?',
    '- You have 120+ patents - what does inventing actually look like on a Tuesday?',
    '- You surveyed 300 people about data centre electricity. What did they get wrong?',
    '- Can AI be funny yet?',
    "- Why write a children's book about atoms?",
    '- What should someone who does not work in AI actually do about it?',
    '',
    `Photos and past appearances: ${SITE}/press and ${SITE}/media. Contact: miketodasco@gmail.com`,
    '',
  ].join('\n'),

  'periodic-fables': () => [
    ...head('Periodic Fables', '/periodic-fables', 'A series of stand-alone graphic novels where atoms take readers on adventures through science. Fall 2027 from Paw Prints Publishing.'),
    '## The premise',
    '',
    'Every element has a story. In Periodic Fables, Mike Todasco teaches learners of all ages about the world of chemistry in an exciting adventure, one element at a time.',
    '',
    'Coming Fall 2027 from [Paw Prints Publishing](https://pawprintspublishing.com).',
    '',
  ].join('\n'),

  newsletter: () => [
    ...head('Artificially Intelligent Conversations', '/newsletter', `Every essay from Mike Todasco's weekly AI newsletter: ${posts.length} of them, numbered from the first in August 2022.`),
    ...newestFirst.map((p) => link(`#${p.n} ${p.title}`, p.url, `${p.date}, ${p.src}`)),
    '',
  ].join('\n'),

  research: () => [
    ...head('Research', '/research', "Papers, preprints and odd experiments, written as a Visiting Fellow at the James Silberrad Brown Center for AI at San Diego State."),
    ...research.map((r) => link(`${r.short}: ${r.sub}`, r.url, r.date)),
    '',
  ].join('\n'),

  patents: () => [
    ...head('Patents', '/patents', '120+ US patents from Mike Todasco\'s years leading innovation at PayPal: payments, machine learning, fraud, edge computing and augmented reality.'),
    ...patents.map((p) => `- ${p.no}: ${p.title} (${p.date})`),
    '',
  ].join('\n'),

  built: () => [
    ...head('Things I Built', '/built', 'Forecast Fools, Patent Leaderboard, Patent Fighter and Wrong Answers Only.'),
    ...built.map((b) => link(b.name, b.url, b.desc)),
    '',
  ].join('\n'),

  humor: () => [
    ...head('Humor', '/humor', 'Published humor in Weekly Humorist, Slackjaw, Points in Case, Robot Butt, Greener Pastures and The Haven.'),
    ...humor.map((h) => link(h.title, h.url, [h.outlet, h.date].filter(Boolean).join(', '))),
    '',
  ].join('\n'),

  'ai-at-the-movies': () => [
    ...head('AI at the Movies', '/ai-at-the-movies', 'An essay series on what films taught us to expect from artificial intelligence.'),
    ...movies.map((m) => link(m.film, m.url, m.sub)),
    '',
  ].join('\n'),

  media: () => [
    ...head('Media appearances', '/media', `Podcast, radio and TV appearances since 2018 (${media.length} listed), including NPR Morning Edition, Wharton Business Daily and NBC 7 San Diego.`),
    ...media.filter((m) => m.url).map((m) => link(`${m.outlet}: ${m.title}`, m.url, m.date)),
    '',
    `Auto-generated interview transcripts: ${SITE}/media/transcripts (each transcript also has a .md view at its page URL with .md appended).`,
    '',
  ].join('\n'),

  'media/transcripts': () => [
    ...head('Interview transcripts', '/media/transcripts', 'Auto-generated text of podcast and video interviews with Mike Todasco.'),
    NOTE,
    '',
    ...transcripts.map((t) => link(`${t.outlet}: ${t.title}`, `${SITE}/media/transcripts/${t.slug}.md`, t.published ?? t.date)),
    '',
  ].join('\n'),
};

const transcriptMd = (slug: string): string | null => {
  const t = transcripts.find((x) => x.slug === slug);
  if (!t) return null;
  return [
    `# ${t.outlet}: ${t.title}`,
    '',
    `> Auto-generated transcript of Mike Todasco on ${t.outlet}: "${t.title}".`,
    '',
    `Published ${t.published ?? t.date}. Original: ${t.url}. Page: ${SITE}/media/transcripts/${t.slug}`,
    '',
    NOTE,
    '',
    transcriptText(t),
    '',
  ].join('\n');
};

const TRANSCRIPT_PREFIX = 'media/transcripts/';

export function pageMarkdown(path: string): string | null {
  if (STATIC[path]) return STATIC[path]();
  if (path.startsWith(TRANSCRIPT_PREFIX)) return transcriptMd(path.slice(TRANSCRIPT_PREFIX.length));
  return null;
}

export const PAGE_PATHS: string[] = [
  ...Object.keys(STATIC),
  ...transcripts.map((t) => `${TRANSCRIPT_PREFIX}${t.slug}`),
];
