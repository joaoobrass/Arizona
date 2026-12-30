import {useRef, useState, useLayoutEffect} from 'react'
import './cupom.css'

export type Item = {id:number; nome:string; centavos:number; qtd:number}
export type Props = {
  itens: Item[]
  alterar: (id:number, delta:1|-1)=>void
  fechar: ()=>void
}
const reais = (valor:number) => (valor/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})

export function Cupom({itens, alterar, fechar}:Props) {
  const papel = useRef<HTMLDivElement>(null)
  const proximo = useRef<number|null>(null)
  const [aviso, avisar] = useState('')
  const linhas = itens.filter(i=>i.qtd>0)
  const pendente=linhas.some(i=>i.centavos===0)
  const total = linhas.reduce((s,i)=>s+i.centavos*i.qtd,0)
  const unidades = linhas.reduce((s,i)=>s+i.qtd,0)
  useLayoutEffect(()=>{
    if(proximo.current===null)return
    const botoes=papel.current!.querySelectorAll<HTMLButtonElement>('[data-menos]')
    const alvo=botoes[Math.min(proximo.current,botoes.length-1)] ?? papel.current!.querySelector('a')
    alvo?.focus()
    proximo.current=null
  })
  function mudar(i:Item, delta:1|-1, pos:number){
    if(delta===-1 && i.qtd===1)proximo.current=pos
    avisar('')
    alterar(i.id,delta)
  }
  const [etapa,ir]=useState(0)
  const [dados,setDados]=useState({nome:'',rua:'',numero:'',bairro:'',cidade:'',extra:'',pagamento:'Pix',obs:''})
  const [retirar,setRetirar]=useState(false)
  const [troco,setTroco]=useState('')
  const titulo=useRef<HTMLHeadingElement>(null)
  useLayoutEffect(()=>{
    if(etapa || titulo.current?.closest('dialog')?.open){
      titulo.current?.focus({preventScroll:true})
      if(papel.current?.parentElement)papel.current.parentElement.scrollTop=0
    }
    avisar('')
  },[etapa])
  const texto=[
    'Olá, Arizona Burger Club! Sou '+dados.nome.trim()+'.',
    'Simulação de pedido — não preparar:',
    ...linhas.map(i=>i.qtd+' × '+i.nome+' — '+(i.centavos?reais(i.centavos*i.qtd):'A consultar')),
    pendente?'Total a confirmar com a loja':'Subtotal: '+reais(total),'',
    retirar?'Retirada na loja':'Entrega: '+[dados.rua,dados.numero,dados.bairro,dados.cidade,dados.extra].map(v=>v.trim()).filter(Boolean).join(', '),
    'Pagamento: '+dados.pagamento+(dados.pagamento==='Dinheiro'&&troco?' (troco para '+reais(Math.round(Number(troco)*100))+')':''),
    ...(dados.obs.trim()?['Observações: '+dados.obs.trim()]:[]),
    retirar?'Pode confirmar o horário de retirada?':'Pode confirmar a taxa de entrega, o total e o prazo?'
  ].join('\n')
  async function copiar(){
    try{await navigator.clipboard.writeText(texto);avisar('Pedido copiado!')}
    catch{avisar('Selecione a mensagem acima e copie manualmente.')}
  }
  function campo(k:keyof typeof dados,label:string,auto='off',obrigatorio=true){
    return <label>{label}<input autoComplete={auto} required={obrigatorio} pattern={obrigatorio?'.*\\S.*':undefined}
      maxLength={k==='numero'?12:80} value={dados[k]} onChange={e=>setDados({...dados,[k]:e.target.value})}/></label>
  }
  return <div className="cupom" ref={papel}>
    <button type="button" className="sair" aria-label="Fechar sacola" onClick={fechar}>×</button>
    <div className="marca"><img src="logo.webp" alt=""/>ARIZONA BURGER CLUB</div>
    <h2 tabIndex={-1} ref={titulo}>{['Seu pedido','Dados do pedido','Revisar mensagem'][etapa]}</h2>
    {etapa===0 && <>
    <div className="carimbo">Demonstração</div>
    {linhas.length===0 && <div className="vazio">Sua sacola está vazia.</div>}
    {unidades>0 && <div className="fala">{linhas.some(i=>i.id===2)?'Vai uma frita também?':unidades>1?'Já chamou a turma?':'Essa escolha dá gosto!'}</div>}
    {linhas.map((i,pos)=><div className="produto" key={i.id}>
      <div className="pontos"><strong>{i.nome}</strong><i/>{(i.centavos?reais(i.centavos*i.qtd):'A consultar')}</div>
      <div className="ajuste">
        <span>{i.centavos?reais(i.centavos)+' / un.':'Consultar a loja'}</span>
        <button type="button" data-menos="" aria-label={'Remover uma unidade de '+i.nome} onClick={()=>mudar(i,-1,pos)}>−</button>
        <b>{i.qtd}</b>
        <button type="button" aria-label={'Adicionar uma unidade de '+i.nome} onClick={()=>mudar(i,1,pos)}>+</button>
      </div>
    </div>)}
    <div aria-live="polite" aria-atomic="true" className="soma">
      <div className="pontos">{pendente?'Total':'Subtotal'}<i/>{pendente?'A confirmar':reais(total)}</div>
      <small>{unidades} {unidades===1?'item':'itens'} • Sem valor fiscal</small>
    </div>
    <div className="barras" aria-hidden="true"/>
    {unidades>0 && <button className="copiar" onClick={()=>ir(1)}>Continuar →</button>}
    <a href="#cardapio" onClick={fechar}>Voltar ao cardápio →</a></>}
    {etapa===1 && <form className="perguntas" onSubmit={e=>{e.preventDefault();ir(2)}}>
      <small>Use dados fictícios para testar o pedido.</small>
      {campo('nome','Como você se chama?','name')}
      <fieldset><legend>Como quer receber?</legend>
      {['Entrega','Retirada'].map((v,i)=><button type="button" key={v} aria-pressed={retirar===!!i} onClick={()=>setRetirar(!!i)}>{v}</button>)}</fieldset>
      {!retirar && <>
      {campo('rua','Rua ou avenida','address-line1')}
      <div className="dupla">{campo('numero','Número')}{campo('bairro','Bairro','address-level3')}</div>
      {campo('cidade','Cidade','address-level2')}
      {campo('extra','Complemento ou referência (opcional)','address-line2',false)}
      </>}
      <label>Como vai pagar?<select value={dados.pagamento} onChange={e=>setDados({...dados,pagamento:e.target.value})}>
        {['Pix','Cartão de crédito','Cartão de débito','Dinheiro'].map(v=><option key={v}>{v}</option>)}
      </select></label>
      {dados.pagamento==='Dinheiro' && <label>Troco para quanto? (opcional)<input type="number" step="0.01" min={total/100} value={troco} onChange={e=>setTroco(e.target.value)}/></label>}
      <label>Observações (opcional)<textarea rows={2} maxLength={240} placeholder="Ex. sem picles" value={dados.obs} onChange={e=>setDados({...dados,obs:e.target.value})}/></label>
      <button className="copiar">Revisar mensagem →</button>
      <button type="button" onClick={()=>ir(0)}>Editar sacola</button>
    </form>}
    {etapa===2 && <>
      <pre>{texto}</pre>
      <small>Prévia independente. A mensagem é uma simulação. Escolha um contato de teste e confira antes de enviar.</small>
      <a className="copiar zap" target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text='+encodeURIComponent(texto)}>
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M34 6L16 20l-6-2L34 6z M34 6L22 34l-6-14"/></svg>Abrir WhatsApp</a>
      <button onClick={copiar} className="duplicar"><svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M10 14a2 2 0 00-2 2v18a2 2 0 002 2h14" opacity=".45"/><rect x="13" y="6" width="18" height="25" rx="3"/>
        {aviso==='Pedido copiado!'?<path className="feito" d="M16 21l4 4 6-8"/>:<path d="M17 16h9m-9 5h9m-9 5h5"/>}
      </svg>Copiar pedido</button>
      <div role="status">{aviso}</div>
      <button onClick={()=>ir(1)}>Editar dados</button>
    </>}
  </div>
}
