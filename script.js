const openBtn=document.getElementById('openBtn');
const intro=document.getElementById('intro');
const letterWrap=document.getElementById('letterWrap');
const againBtn=document.getElementById('againBtn');

openBtn.addEventListener('click',()=>{
  intro.style.display='none';
  letterWrap.classList.add('visible');
  letterWrap.setAttribute('aria-hidden','false');
  window.scrollTo({top:0,behavior:'smooth'});
});
againBtn.addEventListener('click',()=>{
  letterWrap.classList.remove('visible');
  letterWrap.setAttribute('aria-hidden','true');
  intro.style.display='';
  window.scrollTo({top:0,behavior:'smooth'});
});
