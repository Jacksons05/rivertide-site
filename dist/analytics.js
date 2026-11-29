import {createTelemetry} from './beta-telemetry.js';
import {domain,host} from './beta-config.js';
export const track=createTelemetry(domain,host);
track('pageview');
if(domain && host.split(',').map(value=>value.trim()).includes(location.hostname)) {
 const note=document.getElementById('measurement-note');
 if(note)note.textContent='Usage measurement: Plausible counts page visits and demo actions without financial inputs, full URLs, cookies, or replay. Requests include network and browser information. Do Not Track and Global Privacy Control disable events.';
}
