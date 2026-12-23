import { useState } from 'react';

export default function FormProduto({ onCadastrar }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('Usado - Bom');

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ title, price, condition, categoryId: 'cat-1' });
    if (deuCerto) {
      setTitle('');
      setPrice('');
      setCondition('Usado - Bom');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="prod-title" className="form-label">Título</label>
        <input
          id="prod-title"
          type="text"
          className="form-control"
          placeholder="Ex: Camisa Xadrez"
          value={title}
          onChange={(evento) => setTitle(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="prod-price" className="form-label">Preço (R$)</label>
        <input
          id="prod-price"
          type="text"
          className="form-control"
          inputMode="decimal"
          placeholder="Ex: 35,00"
          value={price}
          onChange={(evento) => setPrice(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="prod-condition" className="form-label">Condição</label>
        <select
          id="prod-condition"
          className="form-select"
          value={condition}
          onChange={(evento) => setCondition(evento.target.value)}
        >
          <option value="Novo">Novo</option>
          <option value="Usado - Ótimo">Usado - Ótimo</option>
          <option value="Usado - Bom">Usado - Bom</option>
          <option value="Usado - Regular">Usado - Regular</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar produto</button>
    </form>
  );
}
