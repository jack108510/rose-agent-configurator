(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  let live = false;
  const show = () => { $('assistant').hidden = false; $('open').hidden = true; $('mode').hidden = !live; };
  $('show').onclick = show;
  $('open').onclick = show;
  $('close').onclick = () => { $('assistant').hidden = true; $('open').hidden = false; $('mode').hidden = true; };
  const params = new URLSearchParams(location.hash.slice(1));
  const address = params.get('agent');
  if (!address) return;
  let url;
  try { url = new URL(address); } catch { return; }
  // The expiring demo capability is supplied privately in the URL fragment.
  // It is never committed to GitHub or sent to GitHub Pages in an HTTP request.
  if (url.protocol !== 'https:' || url.hostname !== 'partners-pilot.wildroseautomations.ca' || !/^\/visage\/[a-f0-9]{48}\/agent\/[a-f0-9]{40}$/.test(url.pathname) || url.search || url.hash || url.username || url.password || url.port) return;
  live = true;
  $('agent').src = url.href;
  $('agent').hidden = false;
  $('saved').hidden = true;
  $('mode').hidden = false;
  document.body.dataset.agentMode = 'existing-live-agent';
  $('mode').onclick = () => {
    const toSaved = $('saved').hidden;
    $('agent').hidden = toSaved;
    $('saved').hidden = !toSaved;
    $('mode').textContent = toSaved ? 'Show live agent' : 'Show saved image';
  };
})();
