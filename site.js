window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
function track(name,data){try{window.va('event',{name:name,data:data||{}})}catch(e){}}
var SRC='direct';try{SRC=sessionStorage.getItem('src')||'';if(!SRC){var q=new URLSearchParams(location.search).get('utm_source'),r=document.referrer?new URL(document.referrer).hostname:'';SRC=q||(r&&r!==location.hostname?r:'direct');sessionStorage.setItem('src',SRC)}}catch(e){SRC=SRC||'direct'}

document.querySelectorAll('[data-track]').forEach(function(el){
  el.addEventListener('click',function(){
    track(el.dataset.track.indexOf('cta_')===0?'cta_clicked':el.dataset.track,{location:el.dataset.track});
    if(el.dataset.pick){var r=document.querySelector('input[name=want][value="'+el.dataset.pick+'"]');if(r)r.checked=true}
  });
});

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
  var c=e.target.querySelector('[data-count]');if(c&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var n=+c.dataset.count,t0=performance.now();
    (function step(t){var p=Math.min(1,(t-t0)/900);c.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0)}
}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

var vid=document.getElementById('vid'),player=document.getElementById('player'),playBtn=document.getElementById('playBtn');
if(vid&&player&&playBtn){
playBtn.addEventListener('click',function(){player.classList.add('on');vid.controls=true;vid.play();track('video_played')});
vid.addEventListener('play',function(){player.classList.add('on')});
vid.addEventListener('ended',function(){track('video_finished')});
}

var FORM_KEY='0bc8af4e-7564-4af8-aa1a-c1a9e608e29d';
var form=document.getElementById('checkForm');
var COPY={'Store Teardown':['Book my Store Teardown','Where to send the payment link and teardown'],'Trial Teardown':['Book my Teardown','Where to send the invoice and teardown'],'Three free fixes':['Send me three fixes','Where to send the fixes'],'Full Growth':['Ask about Full Growth','Where I should reply'],'Diagnostic':['Ask about a Diagnostic','Where I should reply']};
function setCopy(){if(!form)return;var c=COPY[form.want.value];if(!c)return;var b=document.getElementById('sendBtn'),l=document.getElementById('emailLabel');if(b)b.firstChild.nodeValue=c[0]+' ';if(l)l.textContent=c[1]}
if(form){form.addEventListener('change',setCopy);document.querySelectorAll('[data-pick]').forEach(function(el){el.addEventListener('click',setCopy)})}
if(form)form.addEventListener('submit',function(e){
  e.preventDefault();
  var f=e.target,url=f.url.value.trim(),email=f.email.value.trim(),note=document.getElementById('note');
  if(!url){note.textContent='Add your website address so I know what to look at.';f.url.focus();return}
  if(!/^\S+@\S+\.\S+$/.test(email)){note.textContent='Add an email address so I can send the fixes back.';f.email.focus();return}
  var want=f.want.value;
  track('form_submitted',{form_type:want});
  var body='Page: '+url+'\nReply to: '+email+'\nI am after: '+want+'\nSource: '+SRC+'\n\nAnything else I should know:\n';
  var to='hello@sauria.studio',sub=want+': '+url;
  if(FORM_KEY&&!f.botcheck.checked){
    var btn=document.getElementById('sendBtn');btn.disabled=true;note.textContent='Sending...';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:FORM_KEY,subject:sub,from_name:'sauria.studio form',email:email,replyto:email,website:url,offer:want,source:SRC,message:body})})
    .then(function(r){return r.json()}).then(function(j){
      if(!j.success)throw 0;
      track('form_sent',{form_type:want});
      f.querySelectorAll('.tabs,.field,#sendBtn').forEach(function(el){el.hidden=true});
      note.innerHTML='<b>Sent.</b> I will reply to '+email.replace(/[<>&"]/g,'')+' within one working day.';
    }).catch(function(){btn.disabled=false;fallback()});
    return;
  }
  fallback();
  function fallback(){
  document.getElementById('viaGmail').href='https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);
  document.getElementById('viaOutlook').href='https://outlook.office.com/mail/deeplink/compose?to='+to+'&subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);
  var cp=document.getElementById('copyMsg');cp.onclick=function(){try{navigator.clipboard.writeText('To: '+to+'\nSubject: '+sub+'\n\n'+body);cp.textContent='Copied. Paste it into an email to '+to}catch(x){cp.textContent='Email '+to}};
  document.getElementById('sent').hidden=false;
  note.textContent='Press send in your email and I will reply within one working day.';
  location.href='mailto:'+to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);
  }
});
