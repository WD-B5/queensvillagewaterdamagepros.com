(function(){var b=document.querySelector('.navtoggle'),m=document.getElementById('mobmenu');if(!b||!m){return}
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');document.documentElement.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){set(!m.classList.contains('open'))});
var mq=window.matchMedia('(min-width:901px)');var h=function(e){if(e.matches){set(false)}};
if(mq.addEventListener){mq.addEventListener('change',h)}else{mq.addListener(h)}})();
