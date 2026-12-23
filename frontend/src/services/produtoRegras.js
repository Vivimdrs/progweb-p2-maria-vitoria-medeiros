// Regras puras do front-end para Produto (sem React, DOM ou fetch)

export function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function prepararProduto({ title, price, condition, categoryId }) {
  const dados = {
    title: (title ?? '').trim(),
    price: Number(String(price ?? '').replace(',', '.')),
    condition: (condition ?? '').trim(),
    categoryId: (categoryId ?? '').trim() || 'cat-1',
  };
  if (!dados.title) throw new Error('Informe o título do produto.');
  if (Number.isNaN(dados.price) || dados.price <= 0) {
    throw new Error('Informe um preço válido maior que zero.');
  }
  if (!dados.condition) throw new Error('Selecione a condição do produto.');
  return dados;
}
