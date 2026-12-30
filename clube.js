const one=s=>document.querySelector(s)
function dropdown(open){
 links.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
}
toggle.onclick=()=>dropdown(!links.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))dropdown(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){dropdown(false);toggle.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))dropdown(false)})
ficha.onsubmit=e=>{e.preventDefault();titular.textContent=nome.value.trim();ticket.hidden=false;ficha.hidden=true;ticket.querySelector('button').focus()}
function gallery(root){
 const buttons=root.querySelectorAll('.options button')
 function select(i){
 buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
 root.querySelectorAll('figure>div').forEach((item,j)=>{
   item.hidden=false
   item.setAttribute('aria-hidden',i!==j)
 })
 for(const group of ['[aria-live] p'])root.querySelectorAll(group).forEach((item,j)=>item.hidden=i!==j)
 }
 buttons.forEach((btn,i)=>btn.onclick=()=>select(i))
 select(0)
}
gallery(casa)
gallery(preparo)
const cuts=[0,315,526,789,995,1261,1536]
const offsets=[330,175,45,-61,-180,-302]
stack.innerHTML=['Pão','Alface','Catupiry','Bacon','Carne + queijo','Pão'].map((label,i)=>{
 const h=cuts[i+1]-cuts[i]
 return '<div style="top:'+cuts[i]/15.36+'%;height:'+h/15.36+'%;background-size:100% '+153600/h+'%;background-position:0 '+100*cuts[i]/(1536-h)+'%;z-index:'+(6-i)+'"><span>'+label+'</span></div>'
}).join('')
const original=one('#quero')
original.querySelector('b').textContent=''
original.onclick=()=>{change(0,1);abrir()}
const layers=[...stack.children]
layers.forEach((layer,index)=>layer.style.setProperty('--order',index))
const whole=new Image()
whole.alt=''
whole.src='hero.webp'
whole.className='inteiro'
stack.append(whole)
let opened
function explode(p){
 opened=p>.5
 montar.textContent=opened?'Fechar lanche':'Abrir o lanche'
 stack.setAttribute('aria-label',montar.textContent+' — Catupiry empanado')
 stack.setAttribute('aria-expanded',opened)
 montar.setAttribute('aria-expanded',opened)
 stack.classList.toggle('labels',opened)
 layers.forEach((el,i)=>el.style.transform='translateY('+offsets[i]*(1-p)*100/(cuts[i+1]-cuts[i])+'%)')
}
montar.onclick=()=>explode(opened?0:1)

stack.onclick=montar.onclick
explode(0)
document.querySelectorAll('a[href="#cardapio"]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault()
 if(location.hash!=='#cardapio') history.pushState(null,'','#cardapio')
 cardapio.scrollIntoView({behavior:'instant'})
 cardapio.focus({preventScroll:true})
 revealMenu()
}))
addEventListener('scroll',()=>{
 if(!reduced.matches)one('.city').style.backgroundPositionX=entrega.getBoundingClientRect().top*.18+'px'
},{passive:true})
// Ícones de estado do material enviado, ativados pelas ações do cliente.
document.querySelectorAll('#cards article').forEach((card,i)=>{
 const heart=document.createElement('button')
 heart.className='favorito'
 heart.setAttribute('aria-label','Favorito: '+menu[i][0])
 heart.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34s-12-7.5-12-16a7.5 7.5 0 0112-6 7.5 7.5 0 0112 6c0 8.5-12 16-12 16z"/></svg>'
 const key='az-favorito-'+i
 let liked=false
 try{liked=localStorage.getItem(key)==='1'}catch{}
 heart.setAttribute('aria-pressed',liked)
 heart.onclick=()=>{
  liked=!liked
  heart.setAttribute('aria-pressed',liked)
  try{localStorage.setItem(key,liked?'1':'0')}catch{}
 }
 card.prepend(heart)
})
