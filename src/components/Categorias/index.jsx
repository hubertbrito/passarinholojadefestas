import "./style.css";
import { CATEGORIAS } from "../../config/catalogo";
import { Cookie, LayoutGrid, Square } from "lucide-react";

const Categorias = ({ handleFiltro, botaoClicado }) => {
  const icones = [LayoutGrid, Square, Cookie];

  return (
    <section className="secao-categorias">
      <div className="container-botoes">
        {CATEGORIAS.map((categoria, indice) => {
          const Icone = icones[indice];

          return (
            <button
              key={categoria}
              className={botaoClicado === categoria ? "acenderBtn" : "apagarBtn"}
              aria-pressed={botaoClicado === categoria}
              onClick={() => handleFiltro(categoria)}
            >
              <Icone size={20} strokeWidth={1.8} aria-hidden="true" />
              {categoria}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categorias;