const hd=document.querySelector('header');
const tt=document.querySelector('.totop');
const onScroll=()=>{hd.classList.toggle('solid',scrollY>40);tt.classList.toggle('on',scrollY>900)};onScroll();addEventListener('scroll',onScroll,{passive:true});
const nav=document.getElementById('nav'),mb=document.querySelector('.menu-btn');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);if(o)hd.classList.add('solid')};
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
function setLang(l){
  document.documentElement.lang=l;
  document.querySelectorAll('[data-'+l+']').forEach(el=>el.textContent=el.dataset[l]);
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  try{localStorage.setItem('hp-lang',l)}catch(e){}
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let saved='en';try{saved=localStorage.getItem('hp-lang')||(navigator.language||'').startsWith('vi')?'vi':'en'}catch(e){}
try{const s=localStorage.getItem('hp-lang');if(s)saved=s}catch(e){}
if(saved==='vi')setLang('vi');
const ff=document.getElementById('f');if(ff)ff.onsubmit=e=>{
  e.preventDefault();const d=new FormData(e.target);
  location.href='mailto:sales@leomvn.com?subject='+encodeURIComponent('Website enquiry from '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\n'+d.get('n')+' <'+d.get('e')+'>');
};
