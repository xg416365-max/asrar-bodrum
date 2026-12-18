
(function(){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.1});
 function watch(){document.querySelectorAll('.card,.clip,.player,.fb,section>h2').forEach(function(el){el.classList.add('reveal');io.observe(el)})}
 watch();
 var oldShow=window.show;
 window.show=function(id,btn){oldShow(id,btn);setTimeout(watch,60)};
 setTimeout(watch,300);
})();
