import {createRoot} from 'react-dom/client'
import './assinatura.css'

function Assinatura(){
  const linhas=['Santa Rosa,','hoje é dia de Arizona.']
  return <div className="final-croc"
    onPointerMove={e=>{
      const el=e.currentTarget, rect=el.getBoundingClientRect()
      el.style.setProperty('--mx',e.clientX-rect.left+'px')
      el.style.setProperty('--my',e.clientY-rect.top+'px')
    }}
    onPointerDown={e=>{
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
      const el=e.currentTarget, rect=el.getBoundingClientRect()
      const wave=document.createElement('i')
      wave.className='onda'
      wave.style.left=e.clientX-rect.left+'px'
      wave.style.top=e.clientY-rect.top+'px'
      el.append(wave)
      wave.animate([{transform:'scale(0)',opacity:.6},{transform:'scale(1)',opacity:0}],950).finished.then(()=>wave.remove())
    }}>
    <img src="logo.webp" alt="Arizona Burger Club"/>
    <h2 aria-label={linhas.join(' ')}>{linhas.map((linha,i)=>
      <span key={linha} aria-hidden="true">{linha.split(' ').map((word,j)=>
        <span key={j}><b style={{animationDelay:(i*500+j*125)+'ms'}}>{word}</b>{' '}</span>
      )}</span>)}</h2>
  </div>
}
createRoot(document.getElementById('assinatura')!).render(<Assinatura/>)
