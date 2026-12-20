import {track} from './analytics.js';
import {demoProfile,skiDemoProfile,forecast,purchaseScenario} from './demo-engine.js';
const SAMPLES={charter:{profile:demoProfile,later:['2027-05-15','May'],help:'Sample charter business',heading:'Buy in October or wait until May?'},ski:{profile:skiDemoProfile,later:['2027-02-15','February'],help:'Sample ski shop',heading:'Buy in October or wait until February?'}};
const requestedSample=new URLSearchParams(location.search).get('sample');
let sampleKey=Object.hasOwn(SAMPLES,requestedSample)?requestedSample:'charter';
let profile=SAMPLES[sampleKey].profile(),base=forecast(profile,profile.demoAsOf);
const money=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2});
const month=m=>new Date(m+'-15T12:00:00').toLocaleDateString('en-US',{month:'long'});
const set=(id,value)=>document.getElementById(id).textContent=value;
let buffer=base.breakdown.buffer;const svg=document.getElementById('purchase-chart'),input=document.getElementById('purchase-amount');
let selected='2026-10-15',lastAmount=15000,lastDate=selected;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const answer=document.querySelector('.demo-answer');
let shownAfter=null,shownLow=null,revealed=false,frame=0;
const ease=t=>1-Math.pow(1-t,3);
const labels={obligations:'Bills due within 90 days',buffer:'Minimum cushion',seasonalReserve:'Held for months when costs exceed income',snapshot:'Left after these amounts',forecastHeadroom:'Room above the cushion at the lowest month'};
const laterButton=document.getElementById('buy-may');
function applySample(){
 set('cash',money(base.breakdown.cash));set('spend',money(base.availableToSpend));
 document.getElementById('math').innerHTML=Object.entries(labels).map(([key,label])=>'<div><dt>'+label+'</dt><dd>'+money(base.breakdown[key])+'</dd></div>').join('');
 set('spending-bridge',`River Tide uses the lower of two checks: cash left after bills and reserves (${money(base.breakdown.snapshot)}), and ${month(base.projectedLow.month)}'s room above your cushion (${money(base.breakdown.forecastHeadroom)}).`);
 const s=SAMPLES[sampleKey];
 laterButton.dataset.date=s.later[0];laterButton.firstChild.textContent='Buy in '+s.later[1];
 set('purchase-help',`${s.help} with a ${money(buffer)} cash cushion`);
 const heading=document.getElementById('sample-question');if(heading)heading.textContent=s.heading;
 document.querySelectorAll('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sample===sampleKey)));
}
applySample();
function update(){
 const raw=input.value,entered=Number(raw),valid=raw.trim()!==''&&Number.isFinite(entered)&&entered>=1&&entered<=1000000&&/^\d+(\.\d{0,2})?$/.test(raw);
 if(valid){lastAmount=entered;lastDate=selected;}
 const amount=lastAmount;
 const handoff=document.querySelector('.demo-handoff');
 if(handoff){
  const supported=valid;
  const url=new URL(handoff.href);
  url.searchParams.delete('amount');
  url.searchParams.delete('date');
  url.searchParams.delete('sample');
  if(supported){url.searchParams.set('amount',String(amount));url.searchParams.set('date',selected);}
  if(sampleKey!=='charter')url.searchParams.set('sample',sampleKey);
  handoff.href=url.toString();
  handoff.textContent=supported?'Explore this decision →':'Open the sample demo →';
  document.getElementById('handoff-note').hidden=supported;
 }
 input.setAttribute('aria-invalid',String(!valid));document.getElementById('result-month-wrap').hidden=false;document.getElementById('purchase-error').hidden=valid;
 document.querySelector('.demo-result').dataset.invalid=String(!valid);
 const stale=document.getElementById('stale-result');stale.hidden=valid;stale.textContent=`Result still shows a ${money(lastAmount)} purchase in ${month(lastDate.slice(0,7))}.`;
 document.querySelectorAll('[data-date]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.date===selected)));
 const result=purchaseScenario(profile,profile.demoAsOf,amount,lastDate),oct=purchaseScenario(profile,profile.demoAsOf,amount,'2026-10-15'),may=purchaseScenario(profile,profile.demoAsOf,amount,laterButton.dataset.date);
 set('low-month',month(result.after.projectedLow.month));
 set('scenario-status',result.shortfall>0?`Projected low · Below your ${money(buffer)} cushion`:`Projected low · At or above your ${money(buffer)} cushion at each month end`);
 const sharedLow=base.projectedLow.month===result.after.projectedLow.month&&base.projectedLow.amount===result.after.projectedLow.amount;
 document.getElementById('purchase-low').parentElement.hidden=sharedLow;
 set('baseline-low',`${sharedLow?'Shared low':'Without purchase'}: ${money(base.projectedLow.amount)} in ${month(base.projectedLow.month)}`);
 set('purchase-low',`With purchase: ${money(result.after.projectedLow.amount)} in ${month(result.after.projectedLow.month)}`);
 set('october-low',`${money(oct.after.projectedLow.amount)} · ${month(oct.after.projectedLow.month)}`);set('may-low',`${money(may.after.projectedLow.amount)} · ${month(may.after.projectedLow.month)}`);
 set('explanation',`The ${money(amount)} purchase reduces cash from ${month(lastDate.slice(0,7))} onward. Each point estimates cash at the end of the month.`);
 set('oct-copy',`October purchase: ${money(oct.after.projectedLow.amount)} low in ${month(oct.after.projectedLow.month)}.`);
 set('may-copy',`${month(laterButton.dataset.date.slice(0,7))} purchase: ${money(may.after.projectedLow.amount)} low in ${month(may.after.projectedLow.month)}.`);
 const width=Math.max(250,svg.clientWidth),height=window.matchMedia('(max-width:760px)').matches?230:300,left=58,right=20,top=28,bottom=32;
 const min=Math.min(0,...oct.after.points.map(p=>p.projectedCash),...may.after.points.map(p=>p.projectedCash)),max=Math.max(buffer,...base.points.map(p=>p.projectedCash));
 const step=Math.max(20000,Math.ceil((max-min)/4/20000)*20000),lo=Math.floor(min/step)*step,hi=Math.ceil(max/step)*step;
 const x=i=>left+i*(width-left-right)/11,y=n=>top+(hi-n)/(hi-lo)*(height-top-bottom),points=r=>r.points.map((p,i)=>x(i)+','+y(p.projectedCash)).join(' ');
 svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
 const ticks=Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>lo+i*step);
 const lowMarker=(r,color,offset,label)=>{const i=r.points.findIndex(p=>p.month===r.projectedLow.month),cx=x(i),cy=y(r.projectedLow.amount);return `<circle cx="${cx}" cy="${cy}" r="5" fill="${offset<0?'#101214':color}" stroke="${color}" stroke-width="2"/>`+(width>600?`<text x="${Math.min(Math.max(cx,150),width-150)}" y="${Math.max(18,Math.min(height-42,cy+offset))}" text-anchor="middle" style="fill:${color};paint-order:stroke;stroke:#101214;stroke-width:5px">${label}: ${money(r.projectedLow.amount)} in ${month(r.projectedLow.month)}</text>`:'');};
 const purchaseIndex=result.after.points.findIndex(p=>p.month===lastDate.slice(0,7));
 set('chart-purchase-month',`◆ Purchase in ${month(lastDate.slice(0,7))}`);
 const tickText=ticks.map(n=>`<text x="${left-8}" y="${y(n)+5}" text-anchor="end">${n<0?'−':''}$${n===0?'0':Math.abs(n)>=1e6?(Math.abs(n)/1e6).toFixed(1)+'m':Math.abs(n)/1000+'k'}</text>`).join('')+[0,3,6,11].map(i=>`<text x="${x(i)}" y="${height-4}" text-anchor="middle">${base.points[i].label.split(' ')[0]}</text>`).join('');
 const motion=!reduceMotion.matches;
 const draw=(afterCash,settled)=>{
  const linePoints=afterCash.map((v,i)=>x(i)+','+y(v)).join(' ');
  const px=x(purchaseIndex),py=y(afterCash[purchaseIndex]);
  const clip=motion&&!revealed?'clip-path:inset(0 100% 0 0)':'';
  const marks=settled?`<path d="M${px} ${py-6}l6 6 -6 6 -6 -6Z" fill="#eee"/>`+lowMarker(base,'#f2f3f1',-18,sharedLow?'Shared low':'Without')+(sharedLow?'':lowMarker(result.after,'#c8e1e5',24,'With')):'';
  svg.innerHTML='<title>Projected month-end cash, September 2026 to August 2027</title>'+tickText+`<line x1="${left}" x2="${width-right}" y1="${y(buffer)}" y2="${y(buffer)}" stroke="#adb5b8" stroke-dasharray="2 5"/><g class="chart-lines" style="${clip}"><polyline fill="none" stroke="#f2f3f1" stroke-width="3" points="${points(base)}"/><polyline class="scenario-line" fill="none" stroke="#91bec8" stroke-width="3" stroke-dasharray="8 5" points="${linePoints}"/></g><g class="chart-marks${motion&&settled?' settle':''}"${motion&&!revealed?' style="opacity:0"':''}>${marks}</g>`;
 };
 const target=result.after.points.map(p=>p.projectedCash),targetLow=result.after.projectedLow.amount;
 cancelAnimationFrame(frame);
 if(!motion||!shownAfter||!revealed){
  draw(target,true);set('march-value',money(targetLow));answer.removeAttribute('aria-busy');
 }else{
  const fromAfter=shownAfter,fromLow=shownLow,start=performance.now(),dur=520;
  answer.setAttribute('aria-busy','true');
  const step=now=>{const t=Math.min(1,(now-start)/dur),k=ease(t);
   if(t<1){draw(fromAfter.map((v,i)=>v+(target[i]-v)*k),false);set('march-value',money(Math.round((fromLow+(targetLow-fromLow)*k)/100)*100));frame=requestAnimationFrame(step);}
   else{draw(target,true);set('march-value',money(targetLow));answer.removeAttribute('aria-busy');}};
  frame=requestAnimationFrame(step);
 }
 shownAfter=target;shownLow=targetLow;
 svg.setAttribute('aria-label',`Projected month-end cash. Without purchase: ${money(base.projectedLow.amount)} low in ${month(base.projectedLow.month)}. With purchase: ${money(result.after.projectedLow.amount)} low in ${month(result.after.projectedLow.month)}. Cushion ${money(buffer)}. Purchase in ${month(lastDate.slice(0,7))}.`);
 document.getElementById('monthly-values').innerHTML=base.points.map((p,i)=>`<tr><th scope="row">${p.label}</th><td>${money(p.projectedCash)}</td><td>${money(result.after.points[i].projectedCash)}</td></tr>`).join('');
}
input.disabled=false;input.addEventListener('input',()=>{update();if(input.getAttribute('aria-invalid')==='false')track('scenario_completed');});
document.querySelectorAll('[data-date]').forEach(button=>{button.disabled=false;button.addEventListener('click',()=>{selected=button.dataset.date;update();if(input.getAttribute('aria-invalid')==='false')track('scenario_completed');});});
document.querySelectorAll('[data-sample]').forEach(button=>{button.disabled=false;button.addEventListener('click',()=>{
 if(button.dataset.sample===sampleKey)return;
 sampleKey=button.dataset.sample;profile=SAMPLES[sampleKey].profile();base=forecast(profile,profile.demoAsOf);buffer=base.breakdown.buffer;
 selected='2026-10-15';lastAmount=15000;lastDate=selected;input.value='15000';shownAfter=null;
 applySample();update();track('scenario_completed');});});
window.addEventListener('resize',update);update();
if(!reduceMotion.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;io.disconnect();
  requestAnimationFrame(()=>{const lines=svg.querySelector('.chart-lines'),marks=svg.querySelector('.chart-marks');
   if(lines){lines.style.transition='clip-path 1.1s cubic-bezier(.22,.61,.36,1)';lines.style.clipPath='inset(0 0 0 0)';}
   if(marks){marks.style.transition='opacity .45s ease .85s';marks.style.opacity='1';}
   revealed=true;});},{threshold:.35});
 io.observe(svg);
}else{revealed=true;}

document.querySelector('.demo-handoff')?.addEventListener('click',()=>track('demo_started'));
