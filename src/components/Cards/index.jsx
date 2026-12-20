import "./style.css";
import {
  MENSAGEM_PADRAO_PEDIDO,
  NUMERO_WHATSAPP,
} from "../../config/catalogo";
import { Lightbulb, MessageCircle, Wheat } from "lucide-react";

const Cards = ({ produto }) => {
  const mensagemWhatsApp = MENSAGEM_PADRAO_PEDIDO(produto.nome);
  const linkWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagemWhatsApp)}`;

  return (
    <div className="card">
      <figure>
        <img src={produto.imagem} alt={produto.nome} />
      </figure>
      <div className="container-informacoes">
        <div>
          <h4>{produto.nome}</h4>
          <small>{produto.categoria}</small>
          <div><span className="prop-segmento">Segmento: {produto.segmento}</span></div>
          <p>{produto.descricao}</p>
          <p className="detalhe-doce">
            <Wheat size={15} aria-hidden="true" />
            <span><strong>Ingredientes:</strong> {produto.ingredientes}</span>
          </p>
          <p className="detalhe-doce conceito-doce">
            <Lightbulb size={15} aria-hidden="true" />
            <span><strong>Conceito:</strong> {produto.conceito}</span>
          </p>
        </div>
        <div className="detalhes-cards">
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="botao-whatsapp"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Fazer pedido
          </a>
        </div>
      </div>
    </div>
  );
};

export default Cards;