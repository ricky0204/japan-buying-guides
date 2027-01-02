// サイトごとの見た目と作りを決める。h=冒頭 f=診断の操作 y=種類の見せ方 p=注意の見せ方 o=並び順 t=書体 r=ボタンの形 g=地色 n=メニュー
const N={h:10,f:8,y:8,p:5,o:6,t:20,r:5,g:4,n:4},W={h:6,f:5,y:4,t:4,g:2,o:2,p:1,r:1,n:1};
const FONT=[['Archivo','archivo',850],['Young Serif','youngserif',400],['DM Serif Display','dmserif',400],['Unbounded','unbounded',700,.6],['Syne','syne',800,.68],['Rubik','rubik',800,.92],['Zilla Slab','zilla',700],['Space Grotesk','spacegrotesk',700,.94],['Fraunces','fraunces',800,.95],['Alfa Slab One','alfaslab',400,.8],['Josefin Sans','josefin',700],['Caprasimo','caprasimo',400,.92],['Familjen Grotesk','familjen',700],['Instrument Serif','instrument',400,1.16],['Big Shoulders Display','bigshoulders',800,1.2],['Gabarito','gabarito',800],['Bitter','bitter',800,.88],['Lilita One','lilita',400],['Poppins','poppins',700,.88],['Lora','lora',700,.94]];
const ok=d=>!(d.h==5&&[2,7].includes(d.f))&&!(d.h==7&&[2,7].includes(d.f))&&!(d.h==7&&[4,7].includes(d.y))&&!(d.f==5&&d.y==5)&&!(d.f==7&&[0,1].includes(d.y))&&!(d.h==8&&d.y==6)&&!(d.h==4&&d.f==0);
// 先のサイトほど先に決まる（後からサイトを足しても、既存の見た目は変わらない）
exports.assign=n=>{let x=20270102;const rnd=k=>(x=(x*1103515245+12345)%2147483648,Math.floor(x/65536)%k),R=[],use={};
for(const k in N)use[k]=Array(N[k]).fill(0);
for(let i=0;i<n;i++){let best,bs=1e9;for(let c=0;c<900;c++){const d={};for(const k in N)d[k]=rnd(N[k]);if(!ok(d))continue;
let worst=0,s=0;R.forEach((e,j)=>{let m=0;for(const k in W)if(e[k]===d[k])m+=W[k];worst=Math.max(worst,m);if(i-j<4)s+=m*3});
for(const k in W)s+=(use[k][d[k]]-Math.min(...use[k]))*W[k]*2;s+=worst*6;if(s<bs){bs=s;best=d}}
R.push(best);for(const k in N)use[k][best[k]]++}return R};
exports.FONT=FONT;exports.N=N;
if(require.main===module){const R=exports.assign(100),K=Object.keys(N);let mx=0,same=0;R.forEach((a,i)=>R.slice(0,i).forEach(b=>{const m=K.filter(k=>a[k]===b[k]).length;mx=Math.max(mx,m);if(a.h===b.h&&a.f===b.f&&a.y===b.y)same++}));console.log('9項目のうち一致する最大数',mx,'／冒頭・診断・種類が全部同じ組',same);for(const k of K)console.log(k,Array.from({length:N[k]},(_,v)=>R.filter(d=>d[k]===v).length).join(' '))}
