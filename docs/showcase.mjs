import { mountCompression } from './demo/inline.mjs';
const lifecycle = new AbortController();
mountCompression(document, lifecycle.signal);
window.addEventListener('pagehide', event => {
  if (!event.persisted) lifecycle.abort();
});
