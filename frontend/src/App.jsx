import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormProduto from './components/FormProduto.jsx';
import ListaProdutos from './components/ListaProdutos.jsx';
import { produtosIniciais } from './data/produtos.js';
import { prepararProduto } from './services/produtoRegras.js';

export default function App() {
  const [produtos, setProdutos] = useState(produtosIniciais);
  const [aviso, setAviso] = useState(null);

  function cadastrar(campos) {
    try {
      const dados = prepararProduto(campos);
      const id = String(Math.max(0, ...produtos.map((p) => Number(p.id))) + 1);
      setProdutos([...produtos, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `produto "${dados.title}" cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(produto) {
    if (!confirm(`Remover "${produto.title}"?`)) return;
    setProdutos(produtos.filter((p) => p.id !== produto.id));
    setAviso({ tipo: 'sucesso', texto: `produto "${produto.title}" removido.` });
  }

  return (
    <>
      <Cabecalho
        titulo="Bazar & Brechó · Painel"
        subtitulo="Gerenciamento de produtos em React"
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo produto</h2>
              </div>
              <div className="card-body">
                <FormProduto onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Produtos ({produtos.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaProdutos produtos={produtos} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
