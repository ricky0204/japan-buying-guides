// 使い方: node _src/build.js → 全サイトを作り直す
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),ALL=[1,2,3,4,5,6].flatMap(n=>require(`./sites${n}.js`)),A=ALL.filter(s=>fs.existsSync(path.join(R,'img',s.s+'-h.jpg')));// 写真ができたサイトだけ公開
const DS=require('./design.js');DS.assign(ALL.length).forEach((d,i)=>ALL[i].D=d);
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v*t+hx(b)[i]*(1-t)).toString(16).padStart(2,'0')).join('');
const BASE='https://ricky0204.github.io/japan-buying-guides/',D0='2027-01-01',DATE='2027-01-02',KN='https://ricky0204.github.io/japanese-knife-guide/en/';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const ink=h=>{const l=lum(h);return (1.05/(l+.05))>=((l+.05)/.055)?'#ffffff':'#0b0b12'};
const w=(f,s)=>{f=path.join(R,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
const paid=s=>/[?&](aff|ref)=|awin1\.com|tidd\.ly/.test(s.u), has=f=>fs.existsSync(path.join(R,'img',f));
const note=s=>paid(s)?`Ad: links to ${s.shop} are affiliate links. We earn a commission if you buy through them. You pay the same price.`:`Links to ${s.shop} are ordinary links. We are not paid for them today. If that changes, this line will say so.`;
const GAP='Lepont Inc. is a participant in the GoAffPro Affiliate Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to the partner site.';
const tag=s=>paid(s)?'Ad · affiliate link':'Shop link, not paid';
const go=s=>`<p class="tag">${tag(s)}</p><a class="go" rel="${paid(s)?'sponsored ':''}noopener" href="${E(s.u)}">See options at ${E(s.shop)}</a>${s.sn?`<p class="tag" style="margin-top:10px">${E(s.sn)}</p>`:''}`;
const im=(f,alt,w,h,first)=>`<img src="../img/${f}.jpg" alt="${E(alt)}" width="${w}" height="${h}"${first?' fetchpriority="high"':' loading="lazy"'}>`;
const LD=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const org={'@type':'Organization',name:'Lepont Inc.'};
const ground=s=>{const[a,b]=s.c,dk=lum(a)<lum(b)?a:b;let t=1;while(lum(mix(dk,'#000000',t))>.022)t-=.04;const g=[['#ffffff','#0b0b12'],[mix(a,'#ffffff',.13),'#0b0b12'],[mix(dk,'#000000',t),'#ffffff'],[mix(b,'#ffffff',.17),'#0b0b12']][s.D.g];return `--bg:${g[0]};--fg:${g[1]}`};
const shell=(s,i,p,title,desc,main,ld)=>{const u=BASE+s.s+'/'+(p?p+'.html':'');const d=s.D,c=s.c,ft=DS.FONT[d.t],L=`s h${d.h}p f${d.f} r${d.r} n${d.n}${p?' gd':''}`;
return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${E(title)}</title><meta name="description" content="${E(desc)}"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${u}"><meta property="og:title" content="${E(title)}"><meta property="og:description" content="${E(desc)}"><meta property="og:url" content="${u}"><meta property="og:image" content="${BASE}img/${s.s}-h.jpg"><meta property="og:type" content="${p?'article':'website'}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="../site.css"><style>@font-face{font-family:"D";src:url(../font/${ft[1]}.woff2) format("woff2");${d.t?"":"font-weight:400 900;font-stretch:100% 125%;"}font-display:swap}:root{--fw:${d.t?400:ft[2]};--fs:${ft[3]||1};${ground(s)};--a:${c[0]};--ai:${ink(c[0])};--b:${c[1]};--bi:${ink(c[1])}}</style>${ld?LD(ld):''}</head><body class="${L}">
<div class="bar"><a class="home" href="./">${E(s.n)}</a><nav><a href="./#find">Finder</a><a href="guide.html">Guide</a><a href="../">All guides</a></nav></div>${main}
<footer><p>${E(note(s))}</p>${s.shop==='BECOS'?`<p>${GAP}</p>`:''}<p><a href="../about.html">About and privacy</a><a href="../">All guides</a></p><p>© 2027 Lepont Inc.</p></footer></body></html>`};
const urls=[BASE,BASE+'about.html'];
const first=new Set([1,2].flatMap(n=>require(`./sites${n}.js`)).map(s=>s.s));
A.forEach((s,i)=>{const pd=first.has(s.s)?D0:DATE,other=[1,7,13].map(k=>A[(i+k)%A.length]);
const more=`<section class="more"><h2>More guides from Japan</h2><ul class="g3">${other.map(o=>`<li><a href="../${o.s}/">${im(o.s+'-h','',900,600)}<b>${E(o.n)}</b></a></li>`).join('')}</ul></section>`;
const d=s.D,ja=t=>`<span lang="ja">${E(t[1])}</span>`,pic=(k,alt='')=>has(`${s.s}-${k+1}.jpg`)?im(`${s.s}-${k+1}`,alt,600,400):'',hero=`<img src="../img/${s.s}-h.jpg" alt="" width="1536" height="1024" fetchpriority="high">`;
const res=k=>{const t=s.t[k];return `<h3>${E(t[0])}</h3>${pic(k,t[0])}<p>${E(t[3])}</p><p><b>${E(t[4])}</b></p>`};
const data={r:s.t.map((_,k)=>res(k)),n:[s.q2[1][1],s.q2[2][1]]};
const cta=`<a class="go" href="#find">${E(s.q)}</a>`,tg=`<p class="tag">${E(note(s))}</p>`,T=`<h1>${E(s.h)}</h1>`,D=`<p class="lead">${E(s.d)}</p>`;
// 診断 8種
const q2=`<div class="q2"><h3 id="q2">${E(s.q2[0])}</h3><div class="o" role="group" aria-labelledby="q2">${[1,2].map(k=>`<button type="button" data-n="${k-1}" aria-pressed="${k===1}">${E(s.q2[k][0])}</button>`).join('')}</div></div>`;
const nt=`<p id="nt">${E(s.q2[1][1])}</p>`,out=`<div class="res" aria-live="polite"><div id="res">${res(0)}</div>${nt}${go(s)}</div>`;
const B=(k,x,c='')=>`<button type="button" data-k="${k}" aria-pressed="${k===0}"${c}>${x}</button>`,G=x=>`role="group" aria-label="${E(s.q)}">${s.t.map(x).join('')}</div>`;
const F=[()=>`<div class="tool"><div><div class="pics" ${G((t,k)=>B(k,pic(k)+`<span>${E(t[2])}</span>`))}${q2}</div>${out}</div>`,
()=>`<div class="tool"><div><div class="rows" ${G((t,k)=>B(k,E(t[2])))}${q2}</div>${out}</div>`,
()=>`<div class="tabs" ${G((t,k)=>B(k,E(t[2])))}<div class="wide">${out}${q2}</div>`,
()=>`<div class="say"><p><label for="sk">${E(s.q)}</label> <select id="sk">${s.t.map((t,k)=>`<option value="${k}">${E(t[2])}</option>`).join('')}</select></p><p><label for="sn">${E(s.q2[0])}</label> <select id="sn">${[1,2].map(k=>`<option value="${k-1}">${E(s.q2[k][0])}</option>`).join('')}</select></p></div>${out}`,
()=>`<div class="dial"><output id="so" for="sl">${E(s.t[0][2])}</output><input id="sl" type="range" min="0" max="3" value="0" step="1" aria-label="${E(s.q)}" aria-valuetext="${E(s.t[0][2])}"><div class="ticks" ${G((t,k)=>B(k,E(t[2])))}</div><div class="wide">${out}${q2}</div>`,
()=>`<div class="acc">${s.t.map((t,k)=>`<details name="a"${k?'':' open'}><summary>${E(t[2])}</summary><div>${res(k)}</div></details>`).join('')}</div><div class="wide"><div class="res" aria-live="polite">${nt}${go(s)}</div>${q2}</div>`,
()=>`<div class="quiz" data-step="0"><div class="st"><div class="big" ${G((t,k)=>B(k,E(t[2])))}</div><div class="st">${q2}<button type="button" class="bk" data-b="0">Back</button></div><div class="st">${out}<button type="button" class="bk" data-b="0">Start again</button></div></div>`,
()=>`<div class="board" ${G((t,k)=>B(k,`${pic(k)}<b>${E(t[2])}</b><span>${E(t[0])}</span><em>${E(t[4])}</em>`))}<div class="wide">${out}${q2}</div>`][d.f]();
const find=`<section id="find" class="find">${`<h2>${E(s.q)}</h2>`}${F}</section>`,inHero=d.h===5;
// 冒頭 10種
const HD=[()=>`<header class="hero h0">${hero}<div>${T}${D}${cta}${tg}</div></header>`,
()=>`<header class="hero h1"><div class="ph">${hero}</div><div class="tx">${T}${D}${cta}${tg}</div></header>`,
()=>`<header class="hero h2">${T}<div class="rw"><div>${D}${cta}${tg}</div><div class="ph">${hero}</div></div></header>`,
()=>`<header class="hero h3"><div class="ph">${hero}</div>${T}${D}${cta}${tg}</header>`,
()=>`<header class="hero h4"><div class="tx">${T}${D}${cta}${tg}</div>${has(s.s+'-4.jpg')?`<div class="mo">${[0,1,2,3].map(k=>pic(k)).join('')}</div>`:`<div class="ph">${hero}</div>`}</header>`,
()=>`<header class="hero h5"><div class="tx">${T}${D}${tg}<div class="ph">${hero}</div></div>${find}</header>`,
()=>`<header class="hero h6"><div class="ph">${hero}</div><div class="bx">${T}${D}${cta}${tg}</div></header>`,
()=>`<header class="hero h7">${T}${D}${cta}<div class="ph">${hero}</div>${tg}</header>`,
()=>`<header class="hero h8"><div class="ph">${hero}</div><div class="tx">${T}${D}<ul>${s.t.map(t=>`<li><a href="#types">${E(t[0])} ${ja(t)}</a></li>`).join('')}</ul>${tg}</div></header>`,
()=>`<header class="hero h9"><div class="ph">${hero}</div><div class="rw">${T}<div>${D}${cta}${tg}</div></div></header>`][d.h]();
// 種類の見せ方 8種
const yh='<h2>The four types</h2>',cell=(t,k,p)=>`<div>${p?pic(k):''}<h3>${E(t[0])} ${ja(t)}</h3><p><b>${E(t[2])}.</b> ${E(t[3])}</p><p class="sp">${E(t[4])}</p></div>`;
const Y=`<section id="types" class="types y${d.y}">${yh}${[()=>`<div class="list">${s.t.map((t,k)=>cell(t,k)).join('')}</div>`,
()=>`<div class="list">${s.t.map((t,k)=>cell(t,k,1)).join('')}</div>`,
()=>`<div class="tw"><table><thead><tr><th scope="col">Type</th><th scope="col">Best for</th><th scope="col">What it does</th><th scope="col">Look for</th></tr></thead><tbody>${s.t.map(t=>`<tr><th scope="row">${E(t[0])}<br>${ja(t)}</th><td>${E(t[2])}</td><td>${E(t[3])}</td><td>${E(t[4])}</td></tr>`).join('')}</tbody></table></div>`,
()=>`<div class="alt">${s.t.map((t,k)=>cell(t,k,1).replace('<h3>','<div class="c"><h3>')+'</div>').join('')}</div>`,
()=>`<div class="strip" tabindex="0" role="region" aria-label="The four types">${s.t.map((t,k)=>cell(t,k,1)).join('')}</div>`,
()=>`<div class="fold">${s.t.map((t,k)=>`<details${k?'':' open'}><summary>${E(t[0])} ${ja(t)}</summary><div><p><b>${E(t[2])}.</b> ${E(t[3])}</p><p class="sp">${E(t[4])}</p></div></details>`).join('')}</div>`,
()=>`<dl>${s.t.map(t=>`<div><dt>${ja(t)}${E(t[0])}</dt><dd><p><b>${E(t[2])}.</b> ${E(t[3])}</p><p class="sp">${E(t[4])}</p></dd></div>`).join('')}</dl>`,
()=>`<div class="blocks">${s.t.map((t,k)=>cell(t,k)).join('')}</div>`][d.y]()}</section>`;
const A1=`<section class="teaser"><h2>${E(s.a[0])}</h2><div><p>${E(s.a[1])}</p><a class="go" href="guide.html">Read the guide</a></div></section>`;
const P=`<section class="tips p${d.p}"><h2>Before you buy</h2><ul>${s.tips.map((x,k)=>d.p===1?`<li><label><input type="checkbox" id="c${k}"><span>${E(x)}</span></label></li>`:`<li>${E(x)}</li>`).join('')}</ul></section>`;
const FF=inHero?'':find,ord=[[FF,Y,A1,P],[Y,FF,A1,P],[FF,A1,Y,P],[FF,P,Y,A1],[A1,FF,Y,P],[Y,P,FF,A1]][d.o].join('');
w(s.s+'/index.html',shell(s,i,'',`${s.h} | ${s.n}`,s.d,`${HD}<main>${ord}${more}</main>
<script type="application/json" id="d">${JSON.stringify(data).replace(/</g,'\\u003c')}</script><script src="../finder.js"></script>`));
w(s.s+'/guide.html',shell(s,i,'guide',`${s.a[0]} | ${s.n}`,s.a[1],
`<header class="art"><div><h1>${E(s.a[0])}</h1><p>${E(s.a[1])}</p><p class="tag">${E(note(s))}</p></div>${im(s.s+'-h','',1536,1024,1)}</header><main><section class="read">${s.a.slice(2).map(x=>`<h2>${E(x[0])}</h2><p>${E(x[1])}</p>`).join('')}
<h2>Compare the types</h2><div class="tw"><table><thead><tr><th scope="col">Type</th><th scope="col">Best for</th><th scope="col">Look for</th></tr></thead><tbody>${s.t.map(t=>`<tr><th scope="row">${E(t[0])}</th><td>${E(t[2])}</td><td>${E(t[4])}</td></tr>`).join('')}</tbody></table></div>
${go(s)}<p class="date"><time datetime="${pd}">Published ${+pd.slice(8)} January 2027</time></p></section>${more}</main>`,
{'@context':'https://schema.org','@type':'Article',headline:s.a[0],description:s.a[1],image:BASE+'img/'+s.s+'-h.jpg',datePublished:pd,dateModified:DATE,author:org,publisher:org,mainEntityOfPage:BASE+s.s+'/guide.html'}));
urls.push(BASE+s.s+'/',BASE+s.s+'/guide.html')});
const CAT=[['Kitchen and knives','knife|knives|whetstone|cutting-board|scissors|mandoline|cleaver|sushi|corkscrew|grater|iron-pans|donabe|tetsubin|bento'],['Drinks and tea','sake|glass|tumbler|mugs|tea|matcha|kyusu|edo-kiriko|tinware'],['Tableware','bowl|plate|chopstick|tray|coaster|cutlery|ceramics|arita|kutani|kiyomizu|mino|lacquerware|kintsugi'],['Bags, textiles and style','wallet|card-case|bag|inden|nishijin|key-holder|tenugui|towel|scar|necktie|earring|necklace|kanzashi|makeup|mirror|nail|haori|yukata|furoshiki|fans|umbrella|sashiko|slipper'],['Home, garden, luck and paper','']];
const cat=s=>CAT.findIndex(c=>new RegExp(c[1]).test(s.s));
const plain=(f,title,desc,body)=>w(f,`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${E(title)}</title><meta name="description" content="${E(desc)}"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${BASE}${f==='index.html'?'':f}"><link rel="stylesheet" href="style.css"><style>:root{--a:#ffd60a;--ai:#0b0b12;--b:#0b0b12;--bi:#fff}</style></head><body class="la"><div class="bar"><a class="home" href="./">Japan Buying Guides</a><nav><a href="about.html">About</a></nav></div>${body}<footer><p><a href="./">All guides</a><a href="about.html">About and privacy</a></p><p>© 2027 Lepont Inc.</p></footer></body></html>`);
plain('index.html','Japan Buying Guides: choose Japanese goods with confidence','Short, practical guides that help you choose Japanese tools, tableware, tea and crafts from abroad.',`<header class="art solo"><div><h1>Buy from Japan, and get the right one</h1><p>Each guide asks two quick questions and explains what to look for.</p></div></header><main><section><p class="jump">${CAT.map((c,k)=>`<a href="#c${k}">${c[0]}</a>`).join('')}</p></section>${CAT.map((c,k)=>`<section id="c${k}"><h2>${c[0]}</h2><ul class="g3">${k?'':`<li><a href="${KN}"><img src="${KN.replace('en/','')}img/og.jpg" alt="" width="1200" height="630" loading="lazy"><b>Japanese Knife Guide</b></a></li>`}${A.filter(s=>cat(s)===k).map(s=>`<li><a href="${s.s}/"><img src="img/${s.s}-h.jpg" alt="" width="1536" height="1024" loading="lazy"><b>${E(s.n)}</b><span>${E(s.h)}</span></a></li>`).join('')}</ul></section>`).join('')}</main>`);
plain('about.html','About and privacy | Japan Buying Guides','Who runs these guides, how we earn money and how we handle privacy.',`<header class="art solo"><div><h1>About and privacy</h1></div></header><main><section class="read"><h2>Who runs this site</h2><p>Lepont Inc. (株式会社lepont), Japan.</p><h2>How we earn</h2><p>Some shop links are affiliate links, and each one is marked as an ad. We receive a commission on sales made through them. Other shop links are ordinary links and say so.</p><p>${GAP}</p><h2>How we write</h2><p>The guides explain general differences between types of product. Text and pictures are made with the help of AI. The pictures show examples, not the exact items a shop sells. We have not tested every product.</p><h2>Privacy</h2><p>This site sets no cookies and uses no analytics. It is hosted on GitHub Pages, which may log IP addresses for security. Shops and their affiliate systems may set cookies under their own policies when you follow a link.</p></section></main>`);
w('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`<url><loc>${u}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')+'\n</urlset>\n');w('.nojekyll','');
console.log('公開できるサイト',A.length,'/',ALL.length,'ページ',urls.length,'報酬リンク稼働',A.filter(paid).length);
