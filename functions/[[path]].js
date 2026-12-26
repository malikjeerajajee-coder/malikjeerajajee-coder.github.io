import { isGone } from './_gone.js';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const pathname = url.pathname;

  if (isGone(pathname)) {
    return new Response(
      '<!DOCTYPE html><html><head><title>410 Gone</title></head><body><h1>410 Gone</h1><p>This page is no longer available.</p></body></html>',
      {
        status: 410,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }
    );
  }

  // Everything else passes through to the static site and _redirects.
  return context.next();
}