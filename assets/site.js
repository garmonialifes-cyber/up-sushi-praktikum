
document.querySelectorAll('.copybtn').forEach(b=>b.addEventListener('click',()=>{
  const t=b.parentElement.querySelector('.t').innerText;
  navigator.clipboard.writeText(t).then(()=>{const o=b.textContent;b.textContent='Скопировано';setTimeout(()=>b.textContent=o,1800)})
}));
const lb=document.getElementById('lb');
document.querySelectorAll('[data-zoom]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lb.querySelector('img').src=a.dataset.zoom||a.href;lb.classList.add('on')}));
lb&&lb.addEventListener('click',()=>lb.classList.remove('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb&&lb.classList.remove('on')});
