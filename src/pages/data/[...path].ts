import type { APIRoute, GetStaticPaths } from 'astro';

// Publishes every file of src/data as /data/<name>.json, so that the
// client-side loader (public/js/content.js) keeps fetching the same URLs
// while the homepage imports the same files at build time.
const files = import.meta.glob<{ default: unknown }>('../../data/**/*.json', { eager: true });

export const getStaticPaths = (() =>
  Object.entries(files).map(([file, mod]) => ({
    params: { path: file.replace('../../data/', '') },
    props: { data: mod.default },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.data, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
