// Goal tracker > "Meta ROAS vs net ROAS" card: net ROAS model, ad accordion, budget what-if, attribution, trend. Needs ads-table.js and margin.js loaded first.
var RB=1.9,SP=[4,3.5,3,3,2.5,2,1.5,8.5],mv=0,RM=['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],RMETA=[3.0,3.1,3.1,3.2,3.2,3.3,3.2,3.2];
function netR(R,rto,rr){var d=100*R*(1-rto),rv=d*rr,hd=rv/AOV*220+rv*.048+100*R*rto/AOV*120;return{steps:[['Meta reported sales',100*R],['Orders never delivered (RTO)',-100*R*rto],['Refunds on returns',-rv],['Return handling cost',-hd]],net:(d-rv-hd)/100}}
function dec(n,rr){return n<RB?['Pause','t-bad']:(rr>.25?['Fix claim, then scale','t-warn']:['Scale','t-good'])}
function rule(m){return m>3?'Scale':(m<1.8?'Kill':'Hold')}
ads.forEach(function(a){var rr=parseFloat(a.r)/100,x=netR(a.m,.06,rr),d=dec(x.net,rr);a.net=x.net;a.d=d[0];a.k=d[1]});
draw();
function trendSvg(nl){
 var el=document.getElementById('rtrend'),W=Math.max(300,(el.clientWidth||520)-26),H=170,L=34,R=10,T=10,B=24,n=RM.length,lo=1.5,hi=3.5;
 var net=RMETA.map(function(v,i){return i===n-1?nl:[2.4,2.35,2.3,2.2,2.15,2.1,2.0][i]});
 function X(j){return L+j*(W-L-R)/(n-1)}
 function Y(v){return T+(H-T-B)*(1-(v-lo)/(hi-lo))}
 var g='',p='',lg='';
 [1.5,2,2.5,3,3.5].forEach(function(v){g+=`<line x1='${L}' x2='${W-R}' y1='${Y(v)}' y2='${Y(v)}' style='stroke:var(--line)'/><text x='${L-5}' y='${Y(v)+4}' text-anchor='end' font-size='11' style='fill:var(--mute)'>${v}x</text>`});
 RM.forEach(function(m,j){g+=`<text x='${X(j)}' y='${H-6}' text-anchor='middle' font-size='11' style='fill:var(--mute)'>${m}</text>`});
 g+=`<line x1='${L}' x2='${W-R}' y1='${Y(RB)}' y2='${Y(RB)}' stroke-dasharray='4 4' style='stroke:var(--bad)'/>`;
 [[RMETA,'#2a7de1','Meta ROAS'],[net,'var(--accent)','Net ROAS']].forEach(function(s){
  p+=`<path d='${s[0].map(function(v,j){return (j?'L':'M')+X(j).toFixed(1)+' '+Y(v).toFixed(1)}).join(' ')}' fill='none' stroke-width='2.5' style='stroke:${s[1]}'/>`;
  s[0].forEach(function(v,j){p+=`<circle cx='${X(j).toFixed(1)}' cy='${Y(v).toFixed(1)}' r='3' style='fill:${s[1]}'/>`});
  lg+=`<span style='margin-left:12px;white-space:nowrap'><i style='display:inline-block;width:10px;height:10px;border-radius:2px;background:${s[1]};margin-right:5px'></i>${s[2]}</span>`});
 el.innerHTML=`<div class='hrow'><b>Since April</b><div class='small'>${lg}</div></div><svg viewBox='0 0 ${W} ${H}' role='img' aria-label='Meta ROAS and net ROAS by month' width='${W}' style='max-width:100%;height:auto;display:block'>${g}${p}</svg><p class='small mute' style='margin:6px 0 0'>Dashed red line: break-even net ROAS (assumption). Monthly values are illustrative; the Commuter 28L has been scaled hard since April and returns rose around then (call).</p>`;
}
var PR=['Commuter 28L','Commuter 28L','Commuter Dusty Rose','Commuter 28L Black','Commuter 28L Black','Voyager 40L duffle','Commuter Sage','Mixed (catalogue)'],FM=['UGC video','Carousel','Creator reel','Static','Video','UGC video','Creator reel','Static catalogue'],NM=['Meta reported sales','Orders never delivered (RTO)','Refunds on returns','Return handling cost'],openA='all';
function tile(l,v,sub,col){return `<div class='kpi'${col?` style='border-top:3px solid ${col}'`:''}><span class='small mute'>${l}</span><b>${v}</b>${sub?`<span class='small'>${sub}</span>`:''}</div>`}
function bridge(st,net){
 var rep=st[0],rto=-st[1],rv=-st[2],hd=-st[3],k=rep-rto-rv-hd,C=['#2a7de1','var(--mute)','var(--bad)','#e08a00'];
 var seg=[[k,'var(--accent)'],[hd,C[3]],[rv,C[2]],[rto,C[1]]].map(function(q){return `<i style='display:block;height:100%;width:${(q[0]/rep*100).toFixed(1)}%;background:${q[1]}'></i>`}).join('');
 return `<div class='kpis s' style='margin-bottom:8px'>${tile(NM[0],'\u20b9'+Math.round(rep),'per \u20b9100 of spend',C[0])}${tile(NM[1],'\u2212\u20b9'+Math.round(rto),'',C[1])}${tile(NM[2],'\u2212\u20b9'+Math.round(rv),'',C[2])}${tile(NM[3],'\u2212\u20b9'+Math.round(hd),'',C[3])}${tile('Net revenue kept','\u20b9'+Math.round(k),'Net ROAS '+net.toFixed(2)+'x','var(--accent)')}</div><div style='display:flex;height:12px;border-radius:6px;overflow:hidden;background:var(--line)' title='Share of Meta reported sales that is kept (green) vs lost'>${seg}</div>`}
function arow(key,name,sub,prod,sp,m,rrp,net,tag,st){var o=openA===key;
 return `<button class='ar' data-a='${key}' aria-expanded='${o}'><span class='nm'><b>${o?'\u25be':'\u25b8'} ${name}</b>${sub?`<small>${sub}</small>`:''}</span><span>${prod}</span><span>\u20b9${sp} L</span><span>${m.toFixed(1)}x</span><span>${rrp}</span><span class='net'>${net.toFixed(2)}x</span><span>${tag}</span></button>`+(o?`<div class='apanel'>${bridge(st,net)}</div>`:'')}
function renderR(){
 var L=ads.map(function(a,i){var rr=parseFloat(a.r)/100;return{a:a,i:i,s:SP[i],rr:rr,x:netR(a.m,.06,rr)}}),T=0,mr=0,dT=0,rvT=0,low=0,lowS=0,Sx=[0,0,0,0];
 L.forEach(function(o){T+=o.s;mr+=o.s*o.a.m;dT+=o.s*100*o.a.m*.94;rvT+=o.s*(-o.x.steps[2][1]);for(var j=0;j<4;j++)Sx[j]+=o.s*o.x.steps[j][1];if(o.x.net<RB){low++;lowS+=o.s}});
 var st=Sx.map(function(v){return v/T}),netT=(st[0]+st[1]+st[2]+st[3])/100,mT=mr/T;
 document.getElementById('kpiRoas').textContent=mT.toFixed(1)+'x \u2192 '+netT.toFixed(1)+'x';
 document.getElementById('rk').innerHTML=tile('Ad spend listed','\u20b9'+T+' lakh','Meta total is about \u20b928 lakh (call)')+tile('Meta ROAS',mT.toFixed(1)+'x','Dashboard says 3.2x (call)')+tile('Net ROAS',netT.toFixed(2)+'x',Math.round((1-netT/mT)*100)+'% below Meta\u2019s number','var(--accent)')+tile('Below break-even',low+' of '+L.length+' ads','\u20b9'+lowS+' lakh, '+Math.round(lowS/T*100)+'% of spend','var(--bad)')+tile('Orders with a known source','40%','Rest cannot be tied to an ad (call)');
 var h=`<div class='ahead'><span>Ad</span><span>Product</span><span>Spend</span><span>Meta ROAS</span><span>Return %</span><span>Net ROAS</span><span>Net view</span></div>`;
 h+=arow('all','All listed ads','',' All products',T,mT,Math.round(rvT/dT*1000)/10+'%',netT,`<span class='tag t-warn'>${low} below break-even</span>`,st);
 L.slice().sort(function(p,q){return q.x.net-p.x.net}).forEach(function(o){var a=o.a,rl=rule(a.m),dis=(rl==='Scale')!==(a.d==='Scale');
  h+=arow(String(o.i),a.n,FM[o.i],PR[o.i],o.s,a.m,a.r,o.x.net,`<span class='tag ${a.k}'>${a.d}</span>${dis?` <span class='small mute'>differs</span>`:''}`,o.x.steps.map(function(z){return z[1]}))});
 document.getElementById('racc').innerHTML=h;
 var lo2=L[0],hi2=L[0];L.forEach(function(o){if(o.x.net<lo2.x.net)lo2=o;if(o.x.net>hi2.x.net)hi2=o});
 var base=0;L.forEach(function(o){base+=o.s*o.x.net});
 var m=Math.min(mv,lo2.s),aft=base+m*(hi2.x.net-lo2.x.net),sl=document.getElementById('smv');
 if(+sl.value!==mv)sl.value=mv;
 document.getElementById('vmv').textContent='\u20b9'+m+' lakh';
 document.getElementById('rtiles').innerHTML=tile('From',lo2.a.n,'net '+lo2.x.net.toFixed(2)+'x','var(--bad)')+tile('To',hi2.a.n,'net '+hi2.x.net.toFixed(2)+'x','var(--accent)')+tile('Blended net ROAS',(base/T).toFixed(2)+'x \u2192 '+(aft/T).toFixed(2)+'x','Spend stays \u20b9'+T+' lakh')+tile('Net revenue kept','\u20b9'+base.toFixed(1)+' \u2192 \u20b9'+aft.toFixed(1)+' L','Assumes the receiving ad holds its net ROAS');
 var AT=[['Orders with a known source in Shopify',40],['Orders Meta claims credit for',65],['\u2026of which view-through only',12]];
 document.getElementById('rattr').innerHTML=AT.map(function(q){return `<div class='mrow' style='cursor:default'><span>${q[0]}</span><span class='tr'><i style='width:${q[1]}%'></i></span><b>${q[1]}%</b></div>`}).join('');
 trendSvg(netT);
}
document.getElementById('racc').addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;openA=openA===b.dataset.a?null:b.dataset.a;renderR()});
var kr=document.getElementById('kpiR'),rc=document.getElementById('rcard');
kr.addEventListener('click',function(){var o=rc.hidden;rc.hidden=!o;kr.setAttribute('aria-expanded',o);if(o){closeOtherKpis(kr);renderR();rc.scrollIntoView({block:'nearest'})}});
document.getElementById('smv').addEventListener('input',function(){mv=+this.value;renderR()});
window.addEventListener('resize',function(){if(!rc.hidden)renderR()});
renderR();
