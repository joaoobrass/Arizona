import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import {Cupom, type Props} from './Cupom'

// O site mantém as quantidades e fornece os itens e a função alterar.
const dialogo=document.querySelector<HTMLDialogElement>('#cart')!
const root=createRoot(dialogo)
function exibir(props:Omit<Props,'fechar'>, abrir=false){
  if(abrir) flushSync(()=>root.render(null))
  flushSync(()=>root.render(<Cupom {...props} fechar={()=>dialogo.close()}/>))
  if(abrir){
    dialogo.showModal()
    dialogo.scrollTop=0
  }
}
Object.assign(window,{exibir})
import './Assinatura'
