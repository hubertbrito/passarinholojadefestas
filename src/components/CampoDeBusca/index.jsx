import "./style.css";
import { Search, X } from "lucide-react";

const CampoDeBusca = ({ textoBuscaDigitado, handleBusca }) => {
  return (
    <div className="barra-de-pesquisa">
      <Search className="icone-busca" size={22} aria-hidden="true" />
      <input
        type="text"
        value={textoBuscaDigitado}
        onChange={(event) => handleBusca(event.target.value)}
        placeholder="Pesquise aqui por nome, sabor ou categoria"
      />
      {textoBuscaDigitado && (
        <button
          type="button"
          className="limpar-busca"
          onClick={() => handleBusca("")}
          aria-label="Limpar busca"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default CampoDeBusca;