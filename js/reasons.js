// "Return reasons" screen: product-wise sold / returned / most selected reason, and platform-wise returns.
// Platform totals come from CH (returns.js) so they match the Goal tracker for the same days; the split by product and reason is illustrative.
var RSN=[['Size smaller than expected','#2a7de1'],['Laptop doesn’t fit','#7c3aed'],['Colour looks different','#e08a00'],['Looked bigger in the video','#0891b2'],['Didn’t like it / changed mind','#6b7280'],['Damaged in transit','#c2410c'],['Wrong item received','#be185d'],['Listing doesn’t match','#16a34a']];
var RSP=['Commuter 28L Black','Commuter Sage','Commuter Dusty Rose','Voyager 40L duffle','School bags'];
var RSRATE=[.20,.27,.29,.24,.04];
var RSCNT={website:[140,75,65,95,45],amazon:[90,30,25,55,60],myntra:[60,35,30,40,15],whatsapp:[15,8,6,12,29]};
var RSMIX=[[26,30,3,14,20,5,2,0],[20,14,32,10,17,5,2,0],[18,12,36,12,15,5,2,0],[32,6,8,18,26,8,2,0],[20,2,12,4,40,12,10,0]];
var RSADJ={myntra:[0,0,0,0,0,0,0,22]};
var RSNAMES={all:'Overall',website:'Website',amazon:'Amazon',whatsapp:'WhatsApp',myntra:'Myntra'};
var rsDays=30,rsSel='all',rsOpen=null;
function rsSum(a){return a.reduce(function(s,x){return s+x},0)}
function rsCalc(k,n){
 var T=tot(CH[k],0,n),cnt=RSCNT[k],cs=rsSum(cnt),w=cnt.map(function(x,i){return x*RSRATE[i]}),ws=rsSum(w);
 return RSP.map(function(p,i){var sh=cnt[i]/cs,ret=T.r*w[i]/ws,mix=RSMIX[i].map(function(v,j){return v+(RSADJ[k]?RSADJ[k][j]:0)}),ms=rsSum(mix);
  return{s:T.s*sh,d:T.d*sh,r:ret,rs:mix.map(function(v){return ret*v/ms})}})}
function rsScope(sel,n){
 var ks=sel==='all'?['website','amazon','myntra']:[sel],out=null;
 ks.forEach(function(k){var a=rsCalc(k,n);out=out?out.map(function(o,i){return{s:o.s+a[i].s,d:o.d+a[i].d,r:o.r+a[i].r,rs:o.rs.map(function(v,j){return v+a[i].rs[j]})}}):a});
 return out}
function rsTop(rs){var m=0,ix=0;rs.forEach(function(v,j){if(v>m){m=v;ix=j}});return{i:ix,share:m/rsSum(rs)*100}}
function rsTile(l,v,sub){return `<div class='kpi'><span class='small mute'>${l}</span><b>${v}</b>${sub?`<span class='small'>${sub}</span>`:''}</div>`}
function rsDot(i){return `<span class='dot' style='background:${RSN[i][1]}'></span>`}
function rsRender(){
 var sel=rsSel,n=rsDays,P=rsScope(sel,n),S=0,D=0,R=0,all=RSN.map(function(){return 0});
 document.getElementById('rsChips').innerHTML=[7,14,30,90].map(function(d){return `<button class='chip' data-rd='${d}' aria-pressed='${d===n}'>Last ${d} days</button>`}).join('');
 P.forEach(function(o){S+=o.s;D+=o.d;R+=o.r;o.rs.forEach(function(v,j){all[j]+=v})});
 var ord=P.map(function(o,i){return{i:i,o:o,rate:pct(o.r,o.d)}}),byRet=ord.slice().sort(function(a,b){return b.o.r-a.o.r}),byRate=ord.slice().sort(function(a,b){return b.rate-a.rate}),tr=rsTop(all);
 document.getElementById('rsK').innerHTML=rsTile('Sold',f(Math.round(S)),RSNAMES[sel]+', last '+n+' days')+rsTile('Returned after delivery',f(Math.round(R)),'of '+f(Math.round(D))+' delivered')+rsTile('Return %',pct(R,D).toFixed(1)+'%')+rsTile('Most returned product',RSP[byRet[0].i],f(Math.round(byRet[0].o.r))+' units')+rsTile('Highest return rate',RSP[byRate[0].i],byRate[0].rate.toFixed(1)+'%')+rsTile('Most selected reason',rsDot(tr.i)+RSN[tr.i][0],Math.round(tr.share)+'% of returns');
 var cards='';
 ['all','website','amazon','whatsapp','myntra'].forEach(function(k){var q=rsScope(k,n),s=0,d=0,r=0,rs=RSN.map(function(){return 0});
  q.forEach(function(o){s+=o.s;d+=o.d;r+=o.r;o.rs.forEach(function(v,j){rs[j]+=v})});var t=rsTop(rs);
  cards+=`<button class='pc' data-p='${k}' aria-pressed='${k===sel}'><span class='small mute'>${RSNAMES[k]}</span><b>${pct(r,d).toFixed(1)}%</b><span class='small' style='display:block'>${f(Math.round(s))} sold · ${f(Math.round(r))} returned</span><span class='small' style='display:block'>Top: ${rsDot(t.i)}${RSN[t.i][0]} (${Math.round(t.share)}%)</span></button>`});
 document.getElementById('rsPlat').innerHTML=cards;
 var PL=['website','amazon','myntra'].map(function(k){var T=tot(CH[k],0,n);return{k:k,s:T.s,d:T.d,r:T.r}}),RT=rsSum(PL.map(function(x){return x.r})),mxR=Math.max.apply(null,PL.map(function(x){return x.r})),wa=tot(CH.whatsapp,0,n);
 var rates=PL.map(function(x){return{n:RSNAMES[x.k],v:pct(x.r,x.d)}}).concat([{n:'WhatsApp (in Website)',v:pct(wa.r,wa.d)}]),mxV=Math.max.apply(null,rates.map(function(x){return x.v}));
 var u=PL.map(function(x){return `<div class='mrow' style='cursor:default;grid-template-columns:110px 1fr 130px'><span>${RSNAMES[x.k]}</span><span class='tr'><i style='width:${(x.r/mxR*100).toFixed(1)}%'></i></span><b>${f(Math.round(x.r))} (${Math.round(x.r/RT*100)}%)</b></div>`}).join('');
 var rt=rates.map(function(x){return `<div class='mrow' style='cursor:default;grid-template-columns:150px 1fr 60px'><span>${x.n}</span><span class='tr'><i style='width:${(x.v/mxV*100).toFixed(1)}%'></i></span><b>${x.v.toFixed(1)}%</b></div>`}).join('');
 var lead=PL.slice().sort(function(a,b){return b.r-a.r})[0].k,hi=rates.slice(0,3).sort(function(a,b){return b.v-a.v})[0].n;
 document.getElementById('rsBars').innerHTML=`<div><h2 style='font-size:16px'>Returned units by platform <span class='tag t-warn'>most returns: ${RSNAMES[lead]}</span></h2>${u}</div><div><h2 style='font-size:16px'>Return % by platform <span class='tag t-bad'>highest rate: ${hi}</span></h2>${rt}</div>`;
 document.getElementById('rsTitle').textContent='Products, '+RSNAMES[sel].toLowerCase()+', last '+n+' days';
 document.getElementById('rsLeg').innerHTML=RSN.map(function(r,i){return `<span>${rsDot(i)}${r[0]}</span>`}).join('');
 var h=`<div class='ahead'><span>Product</span><span>Sold</span><span>Returned</span><span>Return %</span><span>Most selected reason</span><span>Reason mix</span></div>`;
 byRet.forEach(function(x){var o=x.o,t=rsTop(o.rs),op=rsOpen===x.i,tot2=rsSum(o.rs);
  var mix=o.rs.map(function(v,j){return `<i style='width:${(v/tot2*100).toFixed(1)}%;background:${RSN[j][1]}'></i>`}).join('');
  h+=`<button class='ar' data-r='${x.i}' aria-expanded='${op}'><span class='nm'><b>${op?'▾':'▸'} ${RSP[x.i]}</b></span><span>${f(Math.round(o.s))}</span><span>${f(Math.round(o.r))}</span><span class='net'>${x.rate.toFixed(1)}%</span><span>${rsDot(t.i)}${RSN[t.i][0]} <b>${Math.round(t.share)}%</b></span><span><span class='mix'>${mix}</span></span></button>`;
  if(op){
   var rs=o.rs.map(function(v,j){return{j:j,v:v}}).sort(function(a,b){return b.v-a.v}),mx=rs[0].v;
   var rb=rs.filter(function(q){return q.v>0}).map(function(q){return `<div class='mrow' style='cursor:default;grid-template-columns:210px 1fr 110px'><span>${rsDot(q.j)}${RSN[q.j][0]}</span><span class='tr'><i style='width:${(q.v/mx*100).toFixed(1)}%;background:${RSN[q.j][1]}'></i></span><b>${f(Math.round(q.v))} (${Math.round(q.v/tot2*100)}%)</b></div>`}).join('');
   var pl=['website','amazon','myntra','whatsapp'].map(function(k){var c=rsCalc(k,n)[x.i];return `<tr><td>${RSNAMES[k]}${k==='whatsapp'?' (in Website)':''}</td><td>${f(Math.round(c.s))}</td><td>${f(Math.round(c.r))}</td><td>${pct(c.r,c.d).toFixed(1)}%</td></tr>`}).join('');
   h+=`<div class='apanel'><div class='mgrid'><div><h2 style='font-size:16px'>Why they were returned</h2>${rb}</div><div><h2 style='font-size:16px'>Returns by platform</h2><table style='min-width:0'><thead><tr><th>Platform</th><th>Sold</th><th>Returned</th><th>Return %</th></tr></thead><tbody>${pl}</tbody></table></div></div></div>`}});
 document.getElementById('rsProd').innerHTML=h;
}
document.getElementById('rsChips').addEventListener('click',function(e){var b=e.target.closest('[data-rd]');if(!b)return;rsDays=+b.dataset.rd;rsRender()});
document.getElementById('rsPlat').addEventListener('click',function(e){var b=e.target.closest('[data-p]');if(!b)return;rsSel=b.dataset.p;rsRender()});
document.getElementById('rsProd').addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;var i=+b.dataset.r;rsOpen=rsOpen===i?null:i;rsRender()});
rsRender();
