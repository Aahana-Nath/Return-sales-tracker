// Turns description paragraphs under card headings into hover "i" tooltips.
document.querySelectorAll('.card>p,.tipp').forEach(function(p){
 var h=p.parentNode.querySelector('h2');
 if(!h)return;
 var ic=h.querySelector('.i');
 if(!ic){ic=document.createElement('span');ic.className='i';ic.tabIndex=0;ic.setAttribute('role','button');ic.setAttribute('aria-label','More info');ic.appendChild(document.createTextNode('i'));var nb=document.createElement('span');nb.className='tipbox';nb.setAttribute('role','tooltip');ic.appendChild(nb);h.appendChild(ic)}
 var tb=ic.querySelector('.tipbox'),d=document.createElement('div');
 d.innerHTML=p.innerHTML;if(tb.children.length)d.style.marginTop='6px';
 tb.appendChild(d);p.remove();
});
