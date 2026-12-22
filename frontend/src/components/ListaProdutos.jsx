import ItemProduto from './ItemProduto.jsx';

export default function ListaProdutos({ produtos, onRemover }) {
  if (produtos.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum produto cadastrado ainda. Adicione o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Produtos cadastrados no bazar</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Título</th>
            <th scope="col">Preço</th>
            <th scope="col">Condição</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <ItemProduto key={produto.id} produto={produto} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
