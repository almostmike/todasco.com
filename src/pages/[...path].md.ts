// Serves the markdown view of a page at its URL with .md appended:
// /about -> /about.md, /media/transcripts/<slug> -> /media/transcripts/<slug>.md.
// Content comes from src/lib/pagemd.ts, which builds it from the same data as
// the human pages. See /llms.txt for the site-wide guide.
import { pageMarkdown, PAGE_PATHS } from '../lib/pagemd';
import { textResponse } from '../lib/llms';

export function getStaticPaths() {
  return PAGE_PATHS.map((path) => ({ params: { path } }));
}

export function GET({ params }: { params: { path?: string } }) {
  const body = params.path ? pageMarkdown(params.path) : null;
  if (body === null) return new Response('Not found', { status: 404 });
  return textResponse(body);
}
