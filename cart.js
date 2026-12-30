const menu=[
 ['Catupiry empanado',0,'Carne, cheddar, bacon, Catupiry empanado, alface e cebola roxa. Consulte a disponibilidade.'],
 ['Ring of Fire',42,'Carne, mussarela, cebola caramelizada, bacon, batata crispy e maionese tradicional.'],
 ['Cheese Bacon',48,'Carne, mussarela, bacon e maionese caseira. Acompanha fritas com cheddar e bacon.'],
 ['Onion rings',0,'Anéis de cebola empanados. Consulte a disponibilidade da porção.']
]
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
let qty=[0,0,0]
try{qty=JSON.parse(localStorage.azburger||'[0,0,0]')}catch{}
qty=menu.map((_,i)=>Number.isSafeInteger(qty?.[i]) && qty[i]>0?qty[i]:0)
document.querySelectorAll('dialog:not(#cart)').forEach(d=>d.insertAdjacentHTML('beforeend','<button class="close" aria-label="Fechar" onclick="this.parentElement.close()">×</button>'))
cards.innerHTML=menu.map(([name,price,desc],i)=>`<article><div class="photo" style="background-position:${i%2*100}% ${i<2?0:100}%"></div><div class="itemTitle"><h3>${name}</h3><b>${price?money(price):'Consultar'}</b></div><p>${desc}</p><button class="buy" aria-label="Adicionar ${name} à sacola" onclick="change(${i},1);abrir()">Adicionar à sacola ＋</button></article>`).join('')
function change(i,n){
 qty[i]+=n
 try{localStorage.azburger=JSON.stringify(qty)}catch{}
 render()
}
function abrir(){
 render(true)
}
function render(open=false){
 count.textContent=qty.reduce((a,b)=>a+b,0)||''
 const barra=document.getElementById('resumo')
 const n=Number(count.textContent)
 barra.hidden=!n
 barra.querySelector('span').textContent=n+(n===1?' item':' itens')+(qty.some((q,i)=>q&&!menu[i][1])?'':' · '+money(qty.reduce((s,q,i)=>s+q*Math.round(menu[i][1]*100),0)/100))
 document.querySelector('.bag').setAttribute('aria-label','Abrir sacola, '+n+(n===1?' item':' itens'))
 if(open||document.querySelector('#cart').open){
   exibir({
     itens:menu.map(([nome,p],id)=>({id,nome,centavos:Math.round(p*100),qtd:qty[id]})),
     alterar:change
   },open)
 }
}
render()

const sections=[...document.querySelectorAll('.chapter, #cardapio h2, article, footer')]
sections.forEach(el=>el.classList.add('waiting'))
function showSection(el){
 el.classList.remove('waiting')
 el.classList.add('arriving')
}
let started=false
function revealMenu(){
 if(started || main.inert)return
 
 started=true
 removeEventListener('scroll',revealMenu)
 removeEventListener('resize',revealMenu)
 if(!window.IntersectionObserver)return sections.forEach(showSection)
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting && entry.boundingClientRect.bottom>0)continue
   showSection(entry.target)
   observer.unobserve(entry.target)
  }
 },{threshold:0})
 sections.forEach(el=>observer.observe(el))
}
addEventListener('scroll',revealMenu,{passive:true})
addEventListener('resize',revealMenu)
main.addEventListener('focusin',e=>{
 const section=e.target.closest('.waiting')
 if(section)showSection(section)
})

document.querySelectorAll('.atalhos a').forEach(link=>{
 const title=link.querySelector('strong')
 const name=title.textContent
 title.setAttribute('aria-label',name)
 title.replaceChildren(...Array.from(name,(letter,index)=>{
  const part=document.createElement('i')
  part.style.setProperty('--n',index)
  part.textContent=letter
  return part
 }))
 link.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>')
 link.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType==='touch')return
  const rect=link.getBoundingClientRect()
  link.style.setProperty('--x',52+16*(e.clientX-rect.left)/rect.width+'%')
  link.style.setProperty('--y',60-20*(e.clientY-rect.top)/rect.height+'%')
 })
 link.addEventListener('pointerleave',()=>{
  link.style.removeProperty('--x')
  link.style.removeProperty('--y')
 })
})

const scooter=document.querySelector('.scooter')
function ajustarRodas(){
 // Uma volta percorre uma circunferência. A moto cruza 140vw em 7s.
 const diametro=scooter.getBoundingClientRect().width*260/1254
 scooter.style.setProperty('--volta',Math.PI*diametro*7/(1.4*innerWidth)+'s')
}
ajustarRodas()
window.addEventListener('resize',ajustarRodas)
