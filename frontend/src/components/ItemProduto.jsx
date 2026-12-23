import { formatarPreco } from '../services/produtoRegras.js';

export default function ItemProduto({ produto, onRemover }) {
  return (
    <tr>
      <td>{produto.id}</td>
      <td>{produto.title}</td>
      <td className="text-nowrap">{formatarPreco(produto.price)}</td>
      <td>{produto.condition}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(produto)}
        >
          Remover
          <span className="visually-hidden"> {produto.title}</span>
        </button>
      </td>
    </tr>
  );
}
