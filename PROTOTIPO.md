# Protótipo no Figma — Bazar & Brechó (S7)

## Link do Protótipo
- **Figma (modo Prototype):** [(https://www.figma.com/design/V02alaXUjNUBtOD6nHzfoi/Untitled?node-id=0-1&t=j6O46NtQ6ddfTqW9-1)]
- **Permissão:** Anyone with the link · can view (testado em aba anônima)

## Estados representados
1. **Sucesso:** lista com 3 produtos cadastrados (`Jaqueta Jeans Vintage`, `Vestido Floral Midi`, `Tênis Branco Casual`) e aviso de confirmação.
2. **Vazio:** lista sem itens (`Produtos (0)`) com mensagem orientando o cadastro pelo formulário ao lado.
3. **Carregando:** spinner azul, texto "Carregando produtos..." e skeleton enquanto busca os dados.
4. **Erro:** alerta vermelho de falha de comunicação e botão **Tentar novamente** para recuperação.

## Fluxo navegável
- **Vazio → Carregando → Sucesso:** clicar em `Cadastrar produto` no estado Vazio leva para `Carregando` (transição automática após delay para `Sucesso`).
- **Sucesso → Vazio:** clicar em `Remover` na lista retorna ao estado `Vazio`.
- **Erro → Carregando → Sucesso:** clicar em `Tentar novamente` reinicia o carregamento e retorna para `Sucesso`.

## Teste de usabilidade (1 pessoa)
- **Pessoa testada:** [Colega]
- **Tarefa pedida:** Cadastrar um produto, remover um item e tentar recuperar de um erro.
- **2 pontos em que travou / observações:**
  1. [Não percebeu de primeira que o botão "Tentar novamente" no erro precisava ser clicado para voltar à lista.]
  2. [Tentou clicar em outro campo do formulário achando que era editável no protótipo antes de apertar "Cadastrar produto".]