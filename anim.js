(function(){
  var sel='.hero .wrap>div, section h2, section .lead, .card, .area, .post, .split>div, #pobierz p, article h2, article ul, .box';
  var els=[].slice.call(document.querySelectorAll(sel));
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  els.forEach(function(e){
    e.classList.add('reveal');
    var sib=[].filter.call(e.parentNode.children,function(c){return c.matches&&c.matches('.card,.area,.post')});
    var i=sib.indexOf(e); if(i>0) e.style.transitionDelay=(Math.min(i,5)*80)+'ms';
  });
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
})();
