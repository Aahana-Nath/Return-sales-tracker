// Goal tracker > "Contribution margin" card: margin by channel and product, waterfall, what-if sliders. Defines AOV used by roas.js.
var AOV=1200,msel='website',mrr=null,mc=160;
var MI=[
{k:'website',n:'Website',g:0,rr:.215,cg:.35,sh:8,fe:3,co:0,ad:26},
{k:'amazon',n:'Amazon',g:0,rr:.135,cg:.35,sh:8,fe:3,co:15,ad:15},
{k:'myntra',n:'Myntra',g:0,rr:.31,cg:.35,sh:6,fe:0,co:24,ad:3},
{k:'blk',n:'Commuter 28L Black',g:1,rr:.20,cg:.36,sh:8,fe:3,co:0,ad:26},
{k:'sage',n:'Commuter Sage',g:1,rr:.27,cg:.36,sh:8,fe:3,co:0,ad:26},
{k:'rose',n:'Commuter Dusty Rose',g:1,rr:.29,cg:.36,sh:8,fe:3,co:0,ad:26},
{k:'voy',n:'Voyager 40L duffle',g:1,rr:.24,cg:.38,sh:8,fe:3,co:0,ad:26},
{k:'sch',n:'School bags',g:1,rr:.04,cg:.55,sh:8,fe:3,co:0,ad:8}
];
function mrows(p,rr,c){var kept=100*(1-rr),rev=rr*100/AOV*(c+60),sec=rr*100*.12*.4;
 var a=[['Order value',100],['Refunded returns',-100*rr],['Product cost',-kept*p.cg],['Forward shipping',-p.sh],['Payment and packing',-p.fe]];
 if(p.co)a.push(['Marketplace commission',-p.co]);
 a.push(['Reverse pickup, QC, repack',-rev],['Seconds sold at 40% off',-sec],['Ads and creator discounts',-p.ad]);
 return{rows:a,m:a.reduce(function(s,x){return s+x[1]},0)}}
function renderM(){
 var p=MI.filter(function(x){return x.k===msel})[0];
 if(mrr===null)mrr=p.rr*100;
 var h='',g=-1;
 MI.forEach(function(x){if(x.g!==g){g=x.g;h+=`<div class='mgl'>${g?'By product (website orders)':'By channel'}</div>`}
  var m=mrows(x,x.rr,160).m;
  h+=`<button class='mrow' data-m='${x.k}' aria-pressed='${x.k===msel}'><span>${x.n}</span><span class='tr'><i style='width:${Math.max(0,Math.min(100,m/30*100))}%'></i><s style='left:60%'></s></span><b>${m.toFixed(1)}%</b></button>`});
 h+=`<div class='small mute' style='margin-top:6px'>Red line marks the 18% target.</div>`;
 document.getElementById('mlist').innerHTML=h;
 var r=mrows(p,mrr/100,mc),cum=0,w='';
 r.rows.forEach(function(x,i){var v=x[1];
  if(i===0){w+=`<div class='pos'><span>${x[0]}</span><span class='t'><em style='left:0;width:100%'></em></span><span>₹100</span></div>`;cum=100}
  else{var lo=cum+v;w+=`<div><span>${x[0]}</span><span class='t'><em style='left:${Math.max(0,lo).toFixed(1)}%;width:${Math.max(0.8,-v).toFixed(1)}%'></em></span><span>−₹${(-v).toFixed(1)}</span></div>`;cum=lo}});
 w+=`<div class='pos'><span><b>Left over</b></span><span class='t'><em style='left:0;width:${Math.max(0.8,Math.max(0,r.m)).toFixed(1)}%'></em></span><span><b>₹${r.m.toFixed(1)}</b></span></div>`;
 document.getElementById('mwf').innerHTML=w;
 var a=document.getElementById('srr'),b=document.getElementById('sc');
 if(+a.value!==mrr)a.value=mrr;if(+b.value!==mc)b.value=mc;
 document.getElementById('vrr').textContent=mrr.toFixed(1)+'% (today '+(p.rr*100).toFixed(1)+'%)';
 document.getElementById('vc').textContent='₹'+mc+' (today ₹160)';
 var base=mrows(p,p.rr,160).m,d=r.m-base;
 document.getElementById('wtxt').textContent=p.n+': margin '+r.m.toFixed(1)+'% ('+(d>=0?'+':'')+d.toFixed(1)+' points vs today). '+(r.m>=18?'This reaches the 18% target on returns alone.':(18-r.m).toFixed(1)+' points short of 18%; the rest would have to come from ad efficiency, discounts or shipping.');
}
document.getElementById('mlist').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b)return;msel=b.dataset.m;mrr=null;mc=160;renderM()});
document.getElementById('srr').addEventListener('input',function(){mrr=+this.value;renderM()});
document.getElementById('sc').addEventListener('input',function(){mc=+this.value;renderM()});
var km=document.getElementById('kpiMargin'),mcEl=document.getElementById('mcard');
km.addEventListener('click',function(){var o=mcEl.hidden;mcEl.hidden=!o;km.setAttribute('aria-expanded',o);if(o){closeOtherKpis(km);mcEl.scrollIntoView({block:'nearest'})}});
renderM();
