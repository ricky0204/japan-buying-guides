{const $=i=>document.getElementById(i),D=JSON.parse($('d').textContent),F=$('find'),Q=F.querySelector('.quiz');
const press=(a,v)=>F.querySelectorAll(`button[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
const K=v=>{press('k',v);if($('res'))$('res').innerHTML=D.r[v];if($('sl')){$('sl').value=v;$('so').textContent=F.querySelectorAll('button[data-k]')[v].textContent;$('sl').setAttribute('aria-valuetext',$('so').textContent)}};
const N=v=>{press('n',v);$('nt').textContent=D.n[v]},step=v=>{Q.dataset.step=v;const e=Q.children[v].querySelector('button,a');e&&e.focus({preventScroll:true})};
F.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k){K(d.k);Q&&step(1)}else if(d.n){N(d.n);Q&&step(2)}else if(d.b)step(+d.b)});
F.addEventListener('input',e=>{const i=e.target.id,v=e.target.value;if(i=='sk'||i=='sl')K(v);if(i=='sn')N(v)});
}
