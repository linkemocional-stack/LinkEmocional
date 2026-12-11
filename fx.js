/* Efectos de Link Emocional: solo visuales, no tocan la lógica de la página */
(function(){
  var d=document,root=d.documentElement;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var touch=window.matchMedia&&matchMedia('(hover:none)').matches;
  function $$(s,c){return [].slice.call((c||d).querySelectorAll(s))}
  function init(){
    root.classList.add('fx-on');

    /* barra de progreso */
    var bar=d.createElement('div');bar.className='fx-prog';bar.innerHTML='<i></i>';d.body.appendChild(bar);

    /* titular del hero palabra por palabra */
    var h1=d.querySelector('.lp-hero h1');
    if(h1&&!still){var i=0;
      (function wrap(n){[].slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3){var f=d.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(function(t){
          if(!t)return;if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(' '));return}
          var w=d.createElement('span');w.className='fx-w';var s=d.createElement('span');s.textContent=t;s.style.setProperty('--i',i++);w.appendChild(s);f.appendChild(w)});
          n.replaceChild(f,c)}
        else if(c.nodeType===1)wrap(c)})})(h1);
    }

    /* orbes de fondo en el hero */
    var hero=d.querySelector('.lp-hero');
    if(hero&&!still){['o1','o2'].forEach(function(c){var o=d.createElement('span');o.className='fx-orb '+c;hero.insertBefore(o,hero.firstChild)})}

    /* elementos que aparecen al hacer scroll */
    var sel=['.lp-sec h2','.lp-sec .lp-sub','.lp-sec .lp-in>p','.lp-form','.lp-card','.lp-step','.lp-feat>div','.lp-sp','.lp-about>*','.lp-fq','.lp-faq details',
      '.pz-teaser','.lp-end','.lp-try>*','.page>h1','.page>.sub','.page>.card','.page>.legal-note','.page .tcard','.mp-item','.grid>*'];
    var targets=[];
    sel.forEach(function(s){$$(s).forEach(function(el){if(targets.indexOf(el)<0&&!el.closest('#lpDemo'))targets.push(el)})});
    targets.forEach(function(el){
      /* retraso escalonado entre hermanos */
      var sib=[].indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',Math.min(sib,6)*70+'ms');el.classList.add('fx')});
    if('IntersectionObserver' in window&&!still){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');
        setTimeout(function(){e.target.classList.add('fx-done')},1200);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
      targets.forEach(function(el){io.observe(el)});
    }else targets.forEach(function(el){el.classList.add('fx-in')});

    /* contenido que se agrega después por JS (catálogo, mis páginas) */
    if('MutationObserver' in window&&!still){
      var mo=new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){
        if(n.nodeType!==1)return;var els=[n].concat($$('.lp-card,.mp-item,.cat-card,.card',n));
        els.forEach(function(el){if(el.classList&&!el.classList.contains('fx')&&/lp-card|mp-item|cat-card|(^|\s)card(\s|$)/.test(el.className)){el.classList.add('fx');requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('fx-in')})})}})})})});
      mo.observe(d.body,{childList:true,subtree:true});
    }

    /* foco que sigue al mouse en tarjetas */
    if(!touch){
      d.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest('.lp-card,.lp-feat>div,.lp-step,.card');
        if(!t)return;if(!t.classList.contains('fx-spot'))t.classList.add('fx-spot');var r=t.getBoundingClientRect();
        t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
    }

    /* teléfono 3D que reacciona al mouse */
    var stage=d.getElementById('lpStage'),ph=d.querySelector('.lp-phone'),fcs=$$('.lp-fc');
    if(stage&&ph&&!still&&!touch){
      var raf=0,tx=0,ty=0;
      stage.addEventListener('pointermove',function(e){var r=stage.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tx=x;ty=y;
        if(raf)return;raf=requestAnimationFrame(function(){raf=0;
          ph.classList.add('fx-live');
          ph.style.setProperty('--ry',(-9+tx*16).toFixed(2)+'deg');ph.style.setProperty('--rx',(4-ty*12).toFixed(2)+'deg');
          fcs.forEach(function(c){var k=Number(c.dataset.d)||20;c.style.setProperty('--tx',(tx*k).toFixed(1)+'px');c.style.setProperty('--ty',(ty*k).toFixed(1)+'px')})})});
      stage.addEventListener('pointerleave',function(){ph.classList.remove('fx-live');ph.style.removeProperty('--ry');ph.style.removeProperty('--rx');
        fcs.forEach(function(c){c.style.removeProperty('--tx');c.style.removeProperty('--ty')})});
    }

    /* scroll: progreso, menú compacto, orbes */
    var orbs=$$('.fx-orb'),tick=0;
    function onScroll(){if(tick)return;tick=requestAnimationFrame(function(){tick=0;
      var y=window.pageYOffset||root.scrollTop,h=root.scrollHeight-root.clientHeight;
      bar.firstChild.style.setProperty('--p',h>0?Math.min(1,y/h):0);
      root.classList.toggle('fx-scrolled',y>40);
      orbs.forEach(function(o,k){o.style.setProperty('--py',(y*(k?-.08:.12)).toFixed(1)+'px')})})}
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
