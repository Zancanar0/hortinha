export default function Filtros({
  categoriaAtiva,
  setCategoriaAtiva,
  busca,
  setBusca,
  filtroGeada,
  setFiltroGeada,
}) {
  return (
    <div className="filtros">
      <input
        type="text"
        placeholder="🔍 Buscar planta..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="busca-input"
      />

      <div className="filtros-grupo">
        <label>Categoria:</label>
        <div className="filtros-botoes">
          {["todas", "hortaliça", "erva", "fruta"].map((cat) => (
            <button
              key={cat}
              className={`filtro-btn ${categoriaAtiva === cat ? "ativo" : ""}`}
              onClick={() => setCategoriaAtiva(cat)}
            >
              {cat === "todas" ? "Todas" : cat.charAt(0).toUpperCase() + cat.slice(1) + "s"}
            </button>
          ))}
        </div>
      </div>

      <label className="filtro-check">
        <input
          type="checkbox"
          checked={filtroGeada}
          onChange={(e) => setFiltroGeada(e.target.checked)}
        />
        ❄️ Apenas plantas que toleram geada
      </label>
    </div>
  );
}
