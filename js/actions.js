// Fix queue buttons (send correction, send tip, etc.).
document.querySelectorAll('[data-done]').forEach(function(b){
 b.addEventListener('click',function(){b.textContent=b.dataset.done;b.classList.add('done');b.disabled=true});
});
