const events = new Set(['pageview','demo_started','scenario_completed','setup_completed','feedback_opened','feedback_email_opened']);
const sources = new Set(['tiktok','email','chamber']);
export function campaignSource(url) {
  const source = url.searchParams.get('utm_source');
  return sources.has(source) ? source : null;
}
/** Fixed vocabulary only: no amounts, business names, dates, queries, or free text. */
export function eventPayload(name, domain, href) {
  if (!events.has(name) || !/^[a-z0-9.-]+$/i.test(domain)) return null;
  const input = new URL(href);
  const paths = new Set(['/','/demo','/concept','/how-it-works','/why']);
  const url = new URL(paths.has(input.pathname) ? input.pathname : '/', input.origin);
  const source = campaignSource(input);
  if (source) url.searchParams.set('utm_source', source);
  return {name, domain, url:url.href};
}
export function createTelemetry(domain, allowedHost) {
  const sent = new Set();
  return name => {
    if (typeof window==='undefined' || !domain || !allowedHost.split(',').map(host=>host.trim()).includes(window.location.hostname) || navigator.doNotTrack==='1' || navigator.globalPrivacyControl || sent.has(name)) return;
    const payload=eventPayload(name,domain,window.location.href);
    if(!payload)return;
    sent.add(name);
    // No pageview autocapture, referrer, persistent identifier, cookies, or arbitrary properties.
    void fetch('https://plausible.io/api/event',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
  };
}
