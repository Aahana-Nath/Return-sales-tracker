// Goal tracker > "Total returns after delivery" card: channel split, day filters, line chart, per-channel tables.
var BASE=new Date(2026,10,29),MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var CH={
website:{n:'Website',b:420,rto:.06,rr:.215,note:['About 35% of website orders are COD, and COD RTO is about 17-18% (call).','Returns are free for prepaid orders since last Diwali (call).','Two-colour “bracketing” shows up during big sales (call).']},
amazon:{n:'Amazon',b:260,rto:.03,rr:.135,note:['Return rate of about 13-14% (call).','The listing has about 2,400 reviews, customer photos and a size-comparison image (call).','Data comes from Seller Central reports, uploaded by hand at first.']},
whatsapp:{n:'WhatsApp',b:70,rto:.14,rr:.17,note:['Orders placed with help from the support team carry no UTM, so the ad source is unknown (call).','Includes repeat customers reached by broadcast, who probably return less (a guess; no data yet).','These orders are placed on the website store, so they are already counted in Website.']},
myntra:{n:'Myntra',b:180,rto:.05,rr:.31,note:['Return rate of about 31%, the highest channel (call).','The listing still shows the old bag with the zip-in sleeve and “30 litres” (call).','Reports arrive monthly with vague reason codes, so this channel lags (call).']}
};
var days=7,sub='all';
function lbl(i){var d=new Date(BASE.getTime()-i*864e5);return d.getDate()+' '+MON[d.getMonth()]}
function day(c,i){var s=Math.round(c.b*(1+0.16*Math.sin(i*1.7+c.b)));var d=Math.round(s*(1-c.rto));var r=Math.round(d*c.rr*(1+0.08*Math.cos(i*2.3+c.b)));return{s:s,d:d,r:r}}
function tot(c,a,z){var t={s:0,d:0,r:0};for(var i=a;i<z;i++){var x=day(c,i);t.s+=x.s;t.d+=x.d;t.r+=x.r}return t}
function pct(r,d){return d?(r/d*100):0}
function f(n){return n.toLocaleString('en-IN')}
var ORDER=['all','website','amazon','whatsapp','myntra'];
var ALLNOTE=['Adds Website, Amazon and Myntra. WhatsApp-assisted orders are already inside Website, so they are not added again.','Myntra has the highest return rate (about 31%) and Amazon the lowest (about 13-14%) (call).','The client’s 12% target is for the website only; the other platforms are tracked to see where returns come from.'];
function agg(k,a,z){if(k!=='all')return tot(CH[k],a,z);var t={s:0,d:0,r:0};['website','amazon','myntra'].forEach(function(x){var u=tot(CH[x],a,z);t.s+=u.s;t.d+=u.d;t.r+=u.r});return t}
function nm(k){return k==='all'?'Overall':CH[k].n}
function drawChart(step){
 var keys=sub==='all'?['website','amazon','myntra','all']:[sub],col={website:'#2a7de1',amazon:'#e08a00',myntra:'#c2410c',all:'var(--ink)'},st=[],n;
 for(var i=0;i<days;i+=step)st.push(i);
 st.reverse();n=st.length;
 var S=keys.map(function(k){return st.map(function(i){var t=agg(k,i,Math.min(i+step,days));return pct(t.r,t.d)})});
 var mx=Math.max.apply(null,[].concat.apply([],S)),ym=Math.max(5,Math.ceil(mx*1.15/5)*5),W=Math.max(320,(document.getElementById('chart').clientWidth||800)-26),H=170,L=44,R=14,T=12,B=26,ev=Math.ceil(n/7),g='',p='',lg='';
 function X(j){return L+(n>1?j*(W-L-R)/(n-1):(W-L-R)/2)}
 function Y(v){return T+(H-T-B)*(1-v/ym)}
 for(var q=0;q<=4;q++){var v=ym*q/4;g+=`<line x1='${L}' x2='${W-R}' y1='${Y(v)}' y2='${Y(v)}' style='stroke:var(--line)'/><text x='${L-6}' y='${Y(v)+4}' text-anchor='end' font-size='11' style='fill:var(--mute)'>${Math.round(v)}%</text>`}
 st.forEach(function(i,j){if(j%ev===0){g+=`<text x='${X(j)}' y='${H-8}' text-anchor='middle' font-size='11' style='fill:var(--mute)'>${step===1?lbl(i):lbl(Math.min(i+step,days)-1)}</text>`}});
 keys.forEach(function(k,q){
  var c=sub==='all'?col[k]:'var(--accent)',da=k==='all'?'6 4':'none';
  p+=`<path d='${S[q].map(function(v,j){return (j?'L':'M')+X(j).toFixed(1)+' '+Y(v).toFixed(1)}).join(' ')}' fill='none' stroke-width='2.5' stroke-dasharray='${da}' style='stroke:${c}'/>`;
  if(n<=14)S[q].forEach(function(v,j){p+=`<circle cx='${X(j).toFixed(1)}' cy='${Y(v).toFixed(1)}' r='3' style='fill:${c}'/>`});
  lg+=`<span style='margin-left:12px;white-space:nowrap'><i style='display:inline-block;width:10px;height:10px;border-radius:2px;background:${c};margin-right:5px'></i>${k==='all'?'All platforms':nm(k)}</span>`;
 });
 document.getElementById('chart').innerHTML=`<div style='border:1px solid var(--line);border-radius:8px;padding:12px;margin-bottom:14px'><div class='hrow'><b>Return % over time, ${nm(sub)}</b><div class='small'>${lg}</div></div><svg viewBox='0 0 ${W} ${H}' role='img' aria-label='Return percentage over time for ${nm(sub)}' width='${W}' style='max-width:100%;height:auto;display:block'>${g}${p}</svg></div>`;
}
function renderDrill(){
 var sp='',A=agg('all',0,days),tp=pct(A.r,A.d);
 ORDER.forEach(function(k){var t=agg(k,0,days),p=pct(t.r,t.d);
  sp+=`<button class='pc' data-s='${k}' aria-pressed='${k===sub}'><span class='small mute'>${nm(k)}</span><b>${p.toFixed(1)}%</b><span class='small'>${f(t.s)} sold · ${f(t.r)} returned</span><div class='bar'><i style='width:${Math.min(100,p*2.5)}%'></i></div></button>`});
 document.getElementById('kpiVal').textContent=tp.toFixed(1)+'%';
 document.getElementById('kpiBar').style.width=Math.min(100,tp*2.5)+'%';
 document.getElementById('chips').innerHTML=[7,14,30,90].map(function(n){return `<button class='chip' data-d='${n}' aria-pressed='${n===days}'>Last ${n} days</button>`}).join('');
 document.getElementById('split').innerHTML=sp;
 var step=days<=14?1:7,rows='',h='';drawChart(step);
 if(sub==='all'){
  var pr='';
  ['website','amazon','myntra'].forEach(function(k){var t=agg(k,0,days);pr+=`<tr><td>${nm(k)}</td><td>${f(t.s)}</td><td>${f(t.d)}</td><td>${f(t.r)}</td><td>${pct(t.r,t.d).toFixed(1)}%</td><td>${Math.round(t.r/A.r*100)}%</td></tr>`});
  pr+=`<tr><td><b>All platforms</b></td><td><b>${f(A.s)}</b></td><td><b>${f(A.d)}</b></td><td><b>${f(A.r)}</b></td><td><b>${tp.toFixed(1)}%</b></td><td><b>100%</b></td></tr>`;
  h=`<h2 style='font-size:16px'>By platform, last ${days} days</h2><div class='scroll'><table style='min-width:560px'><thead><tr><th>Platform</th><th>Sold</th><th>Delivered</th><th>Returned after delivery</th><th>Return %</th><th>Share of all returns</th></tr></thead><tbody>${pr}</tbody></table></div><h2 style='font-size:16px;margin-top:16px'>${step===1?'Day by day':'Week by week'}, all platforms</h2>`;
 }else{h=`<h2 style='font-size:16px'>${nm(sub)} only, ${step===1?'day by day':'week by week'}</h2>`}
 for(var i=0;i<days;i+=step){var e=Math.min(i+step,days),t=agg(sub,i,e),p=pct(t.r,t.d);
  rows+=`<tr><td>${step===1?lbl(i):lbl(e-1)+' to '+lbl(i)}</td><td>${f(t.s)}</td><td>${f(t.d)}</td><td>${f(t.r)}</td><td>${p.toFixed(1)}% <span class='mini' style='width:${Math.round(p*2)}px'></span></td></tr>`}
 var T=agg(sub,0,days);
 rows+=`<tr><td><b>Total</b></td><td><b>${f(T.s)}</b></td><td><b>${f(T.d)}</b></td><td><b>${f(T.r)}</b></td><td><b>${pct(T.r,T.d).toFixed(1)}%</b></td></tr>`;
 document.getElementById('detail').innerHTML=h+`<div class='scroll'><table style='min-width:520px'><thead><tr><th>${step===1?'Day':'Week'}</th><th>Sold</th><th>Delivered</th><th>Returned after delivery</th><th>Return %</th></tr></thead><tbody>${rows}</tbody></table></div><ul class='small'>`+(sub==='all'?ALLNOTE:CH[sub].note).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
}
var dr=document.getElementById('drill'),kb=document.getElementById('kpiTotal');
kb.addEventListener('click',function(){var o=dr.hidden;dr.hidden=!o;kb.setAttribute('aria-expanded',o);if(o){closeOtherKpis(kb);renderDrill()}});
window.addEventListener('resize',function(){if(!dr.hidden)renderDrill()});
dr.addEventListener('click',function(e){var t=e.target.closest('[data-d],[data-s]');if(!t)return;if(t.dataset.d)days=+t.dataset.d;if(t.dataset.s)sub=t.dataset.s;renderDrill()});
renderDrill();
