window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
var b=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{if(!sessionStorage.getItem('src'))sessionStorage.setItem('src','instagram')}catch(e){}
function set(){b.className=location.hash==='#art'?'art':'';document.querySelector('.room').scrollTop=0}
document.querySelectorAll('[data-track]').forEach(function(el){el.addEventListener('click',function(){try{window.va('event',{name:el.dataset.track})}catch(e){}})});
document.querySelector('.logo').addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',location.pathname);set()});
document.querySelectorAll('[data-mkt]').forEach(function(el){el.addEventListener('click',function(e){
  if(calm||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();b.className='mkt';setTimeout(function(){location.href=el.href},750)})});
addEventListener('hashchange',set);addEventListener('popstate',set);addEventListener('pageshow',set);set();
