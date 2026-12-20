import { produtos } from "../data/data-produtos";
import { CATEGORIA_INICIAL } from "../config/catalogo";

export const buscarProduto = (textoDigitado) => {
  const textoBusca = textoDigitado.trim().toLowerCase();

  return produtos.filter(
    (produto) =>
      produto.nome.toLowerCase().includes(textoBusca) ||
      produto.descricao.toLowerCase().includes(textoBusca) ||
      produto.categoria.toLowerCase().includes(textoBusca)
  );
};


export const filtrarProdutos = (categoria) => {
  if (categoria === CATEGORIA_INICIAL) {
    return produtos;
  }

  return produtos.filter((produto) => produto.categoria === categoria);
};

export const produtosEntradas = filtrarProdutos(CATEGORIA_INICIAL);