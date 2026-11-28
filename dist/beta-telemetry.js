const events = new Set(['demo_started','scenario_completed','setup_completed','feedback_opened','feedback_email_opened']);
const sources = new Set(['tiktok','email','chamber']);
/** Fixed vocabulary only: no amounts, business names, dates, queries, or free text. */
export function eventPayload(name, domain, href) {
  if (!events.has(name) || !/^[a-z0-9.-]+$/i.test(domain)) return null;
  const input = new URL(href);
  const url = new URL(input.pathname === '/demo' ? '/demo' : '/', input.origin);
  const source = input.searchParams.get('utm_source');
  if (sources.has(source)) url.searchParams.set('utm_source', source);
  return {name, domain, url:url.href};
}
export function createTelemetry(domain, allowedHost) {
  const sent = new Set();
  return name => {
    if (typeof window==='undefined' || !domain || window.location.hostname!==allowedHost || navigator.doNotTrack==='1' || navigator.globalPrivacyControl || sent.has(name)) return;
    const payload=eventPayload(name,domain,window.location.href);
    if(!payload)return;
    sent.add(name);
    // No pageview autocapture, referrer, persistent identifier, cookies, or arbitrary properties.
    void fetch('https://plausible.io/api/event',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
  };
}
