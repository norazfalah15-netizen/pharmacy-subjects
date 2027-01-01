/* Organized-lecture view helpers. NEAT.init(root) wires up whatever a lecture's neat/index.html contains. */
window.NEAT={init(root){
root.classList.add('js');
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});
root.querySelectorAll('.rv').forEach(e=>io.observe(e));
root.addEventListener('click',ev=>{
  const p=ev.target.closest('[data-pick]');
  if(p){const g=p.dataset.pick,v=p.dataset.v;
    root.querySelectorAll(`[data-pick="${g}"]`).forEach(e=>{e.classList.toggle('on',e===p);e.setAttribute('aria-pressed',e===p)});
    root.querySelectorAll(`[data-show="${g}"]`).forEach(e=>e.classList.toggle('on',e.dataset.k===v));return}
  const go=ev.target.closest('[data-go]');
  if(go){const t=root.querySelector(`.sec[data-n="${go.dataset.go}"]`);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}
  const f=ev.target.closest('.fig');
  if(f){const im=f.querySelector('img'),d=document.createElement('div');d.className='lb';d.innerHTML=`<img src="${im.src}" alt="">`;
    const close=()=>{d.remove();removeEventListener('hashchange',close)};d.onclick=close;addEventListener('hashchange',close);document.body.appendChild(d)}
});
const nav=root.querySelector('.nt-nav'),secs=[...root.querySelectorAll('.sec[data-t]')];
if(nav&&secs.length){
  nav.innerHTML=secs.map((s,i)=>`<button type="button" class="${s.dataset.n?'c'+s.dataset.n:''}" data-i="${i}">${s.dataset.t}</button>`).join('');
  const bs=[...nav.children];
  nav.onclick=e=>{const b=e.target.closest('button');if(b)secs[b.dataset.i].scrollIntoView({behavior:'smooth',block:'start'})};
  const so=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const i=secs.indexOf(e.target);bs.forEach((b,j)=>b.classList.toggle('on',i===j));
    const b=bs[i];nav.scrollTo({left:b.offsetLeft-nav.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}},{rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(s=>so.observe(s));
}}};
