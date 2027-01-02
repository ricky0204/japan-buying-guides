// Anonymous page counts. No cookies, no storage, no names, no IDs. Off when the browser asks not to be tracked.
(()=>{const n=navigator,q=location.search;if(n.globalPrivacyControl||n.doNotTrack==='1'||(n.webdriver&&!/stattest/.test(q))||!/github\.io$/.test(location.hostname))return;
try{if(/[?&]nostat/.test(q))localStorage.setItem('nostat','1');if(localStorage.getItem('nostat'))return}catch(e){}
const p=location.pathname.replace(/^\/japan-buying-guides\//,'').replace(/^\/japanese-knife-guide\//,'k/');let r='';
try{const u=new URL(document.referrer);r=u.host===location.host?'in':u.host}catch(e){}
const m=q.match(/utm_source=([\w.-]+)/);if(m)r=m[1];
const send=e=>n.sendBeacon('https://script.google.com/macros/s/AKfycbz8xHdVDA60d_F6PgKz3suc-8xTPB4tKP6K2qTVbsM9ZyVSAuQKIMCI7s-hKZ7tf3oWOw/exec',new Blob([JSON.stringify({e,p,r,l:n.language,w:innerWidth,t:/stattest/.test(q)?1:0})],{type:'text/plain'}));
const once={},one=e=>{if(!once[e]){once[e]=1;send(e)}};
one('view');
let s=0;const t=setInterval(()=>{if(!document.hidden&&++s>=30){clearInterval(t);one('stay')}},1000);
addEventListener('scroll',()=>{if(scrollY+innerHeight>document.documentElement.scrollHeight*.75)one('read')},{passive:true});
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.go[rel*=noopener],a.sh');if(a)one('shop');else if(e.target.closest&&e.target.closest('#find button'))one('find')},true);
addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#find'))one('find')},true)})();
