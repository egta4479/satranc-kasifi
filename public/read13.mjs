import {narrate,quiet} from './voice12.mjs'
const main=document.querySelector('#view')||document.querySelector('.main')
const box=document.createElement('section')
box.className='voice8'
box.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0'
box.innerHTML='<button class="btn" type="button">Yönergeyi dinle</button><button class="btn" type="button">Sesi durdur</button><span id="voiceStatus" role="status"></span>'
if(main.id==='view')main.before(box);else main.prepend(box)
box.firstChild.onclick=()=>{
 const nodes=main.querySelector('#task')?main.querySelectorAll('#task,#coach-text,#hint-text'):main.querySelectorAll('h1,h2,h3,p,.feedback,.lesson-note')
 const text=Array.from(nodes).filter(x=>x.getClientRects().length&&x.innerText.trim()).slice(0,5).map(x=>x.innerText.trim()).join('. ')
 if(text)narrate(text.slice(0,750))
 else box.lastChild.textContent='Bu ekranda okunacak bir yönerge yok.'
}
box.children[1].onclick=quiet
window.addEventListener('hashchange',quiet)
