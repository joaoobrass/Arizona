# Cupom do Clube Arizona

O site já inclui recibo.js e recibo.css compilados. Abra index.html para testar. A sacola é demonstrativa e não envia pedidos.

## Compilar
Na pasta cupom, execute `npm ci` e `npm run build`. Isso verifica os tipos e recompila os arquivos na pasta superior.

Para instalar separadamente em outro projeto, use `npm install react@19 react-dom@19` para renderizar o componente. Para desenvolvimento, `npm install -D typescript@5 @types/react@19 @types/react-dom@19 esbuild` instala o verificador de tipos, as definições e o empacotador usado neste exemplo. O CSS usa a fonte Anton do site com alternativa local.

## Exemplo de integração
Inclua `<dialog id="cart" aria-label="Seu pedido"></dialog>`, o CSS recibo.css e o script recibo.js após o diálogo. O exemplo.tsx registra a função exibir. No script da página:

```js
const itens = [{id: 0, nome: 'Arizona Original', centavos: 2990, qtd: 1}]
function alterar(id, delta) {
  const item = itens.find(i => i.id === id)
  item.qtd = Math.max(0, item.qtd + delta)
  window.exibir({itens, alterar})
}
window.exibir({itens, alterar}, true)
```

O segundo parâmetro abre a janela. Nas atualizações, omita-o para preservar o foco. O exemplo completo em cart.js mantém os itens no armazenamento local. A cópia usa a área de transferência em HTTPS ou localhost e mostra o texto para seleção se o acesso falhar.
