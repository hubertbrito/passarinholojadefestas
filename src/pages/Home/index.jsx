import "./style.css";
import Banner from "../../assets/banner de doces artesanais xandao.webp";
import { useState } from "react";
import {
  filtrarProdutos,
  buscarProduto,
  produtosEntradas,
} from "../../service";
import Cards from "../../components/Cards";
import Categorias from "../../components/Categorias";
import CampoDeBusca from "../../components/CampoDeBusca";
import { CATEGORIA_INICIAL } from "../../config/catalogo";

const Home = () => {
  const [dadosFiltrados, setDadosFiltrados] = useState(produtosEntradas);
  const [textoBuscaDigitado, setTextoBuscaDigitado] = useState("");

  const [botaoClicado, setBotaoClicado] = useState(CATEGORIA_INICIAL);

  const handleBusca = (textoDigitado) => {
    setTextoBuscaDigitado(textoDigitado);

    if (textoDigitado.trim().length < 3) {
      setDadosFiltrados(filtrarProdutos(botaoClicado));
      return;
    }

    setDadosFiltrados(buscarProduto(textoDigitado));
  };

  const handleFiltro = (categoria) => {
    setTextoBuscaDigitado("");
    setDadosFiltrados(filtrarProdutos(categoria));
    setBotaoClicado(categoria);
  };

  return (
    <div>
      <header className="banner">
        <img
          src={Banner}
          alt="Xandão Doces — Doces Artesanais — Diversos Sabores"
        />
        <div className="titulo">
          <h1>Xandão — Doces</h1>
          <p>Doces artesanais feitos para adoçar seus melhores momentos.</p>
        </div>
      </header>
      <main className="container-principal">
        <Categorias handleFiltro={handleFiltro} botaoClicado={botaoClicado} />

        <CampoDeBusca
          textoBuscaDigitado={textoBuscaDigitado}
          handleBusca={handleBusca}
        />

        <section className="secao-cards">
          <div>
            <h2>Vitrine de doces artesanais</h2>
          </div>

          <div className="container-cards">
            {dadosFiltrados.map((produto) => (
              <Cards key={produto.id} produto={produto} />
            ))}
          </div>

        </section>
      </main>
    </div>
  );
};

export default Home;