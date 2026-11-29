// Screen tabs (Goal tracker / Ads after returns / Fix queue).
var tabs=document.querySelectorAll('nav button'),panels=document.querySelectorAll('.panel');
function show(id){
 tabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===id)});
 panels.forEach(function(p){p.hidden=p.id!==id});
}
// Only one goal-tracker card is open at a time; opening one closes the others.
function closeOtherKpis(btn){
 document.querySelectorAll('.kpi[aria-controls]').forEach(function(k){
  if(k!==btn){k.setAttribute('aria-expanded','false');document.getElementById(k.getAttribute('aria-controls')).hidden=true}
 });
}
tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t)})});
