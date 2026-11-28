(function(){
  var d=document; d.documentElement.classList.add('js');
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});
  // lazy-start background videos only when visible; respect reduced motion & data saver
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save=navigator.connection&&navigator.connection.saveData;
  var vids=[].slice.call(d.querySelectorAll('video[data-src]'));
  if(!reduce&&!save){
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
      if(e.isIntersecting){if(v.dataset.userPaused==='1')return; if(!v.src){v.src=v.dataset.src;} var p=v.play(); if(p&&p.catch)p.catch(function(){});}
      else if(v.src){v.pause();}
    })},{threshold:.15});
    vids.forEach(function(v){vio.observe(v)});
  }
  // pause / play control (WCAG 2.2.2)
  [].slice.call(d.querySelectorAll('.motion-toggle')).forEach(function(b){
    var v=d.getElementById(b.getAttribute('aria-controls'));
    if(reduce||save||!v){b.hidden=true;return;}
    b.addEventListener('click',function(){
      var on=b.getAttribute('aria-pressed')!=='true';
      if(on){v.dataset.userPaused='1';v.pause();b.textContent='Play motion';b.setAttribute('aria-pressed','true');}
      else{v.dataset.userPaused='';if(!v.src){v.src=v.dataset.src;}var p=v.play();if(p&&p.catch)p.catch(function(){});b.textContent='Pause motion';b.setAttribute('aria-pressed','false');}
    });
  });
  // ---- waitlist (production). Endpoint lives in assets/js/config.js. No success message unless the provider confirms. ----
  var cfg=window.MB_CONFIG||{};
  [].slice.call(d.querySelectorAll('form[data-waitlist]')).forEach(function(f){
    var m=d.getElementById('wl-msg'), btn=f.querySelector('button[type=submit]');
    if(cfg.waitlistEndpoint){f.action=cfg.waitlistEndpoint;}
    f.addEventListener('submit',function(ev){ev.preventDefault();
      var i=f.querySelector('input[type=email]');
      m.removeAttribute('data-state');
      if(!i.checkValidity()){m.textContent='Please enter a valid email address.';m.setAttribute('data-state','error');i.focus();return;}
      if(f.querySelector('.hp').value){return;}
      if(!cfg.waitlistEndpoint){
        m.textContent='Our waitlist is not open yet. Please check back soon.';
        m.setAttribute('data-state','error'); return;
      }
      btn.disabled=true; m.textContent='Sending…';
      var data=new FormData(f); data.delete('_gotcha');
      fetch(cfg.waitlistEndpoint,{method:'POST',body:data,headers:{'Accept':'application/json'}})
        .then(function(r){ if(!r.ok) throw new Error(r.status);
          m.textContent='Thank you. You are on the waitlist.'; f.reset(); })
        .catch(function(){ m.textContent='Sorry, that did not go through. Please try again in a moment.'; m.setAttribute('data-state','error'); })
        .then(function(){ btn.disabled=false; });
    });
  });
  // ---- analytics consent hook: does nothing unless an analytics ID is set in config.js ----
  var KEY='mb-consent';
  function loadAnalytics(){
    if(cfg.ga4Id&&!window.__mbGa){window.__mbGa=1;
      var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.ga4Id);d.head.appendChild(s);
      window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',cfg.ga4Id,{anonymize_ip:true});}
    // Add Meta/TikTok/Klaviyo onsite pixels here, ONLY inside this function.
  }
  function showBar(){
    if(d.querySelector('.consent-bar'))return;
    var b=d.createElement('div');b.className='consent-bar';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie preferences');
    b.innerHTML='<p>We would like to use analytics cookies to understand how this site is used. They stay off unless you allow them. <a href="privacy.html">Privacy Policy</a></p><div class="row"><button type="button" data-consent="accept">Allow analytics</button><button type="button" data-consent="reject">Essential only</button></div>';
    b.addEventListener('click',function(e){var c=e.target.getAttribute('data-consent');if(!c)return;
      try{localStorage.setItem(KEY,c)}catch(_){}
      b.remove(); if(c==='accept')loadAnalytics();});
    d.body.appendChild(b);
  }
  if(cfg.ga4Id){
    var gpc=navigator.globalPrivacyControl===true, saved=null;
    try{saved=localStorage.getItem(KEY)}catch(_){}
    if(gpc){saved='reject';}
    if(saved==='accept')loadAnalytics(); else if(!saved)showBar();
    [].slice.call(d.querySelectorAll('[data-open-consent]')).forEach(function(x){x.hidden=false;x.addEventListener('click',showBar)});
  }
})();
