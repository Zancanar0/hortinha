import { MESES } from "../data/meses";

export default function PlantaCard({ planta, onClick }) {
  const formatMeses = (meses) =>
    meses.map((m) => MESES[m - 1]).join(", ") || "—";

  return (
    <div className="planta-card" onClick={() => onClick?.(planta)}>
      <div className="planta-card-header">
        <span className="planta-emoji">{planta.emoji}</span>
        <div>
          <h3>{planta.nome}</h3>
          <span className={`badge cat-${planta.categoria}`}>{planta.categoria}</span>
          {planta.toleraGeada && <span className="badge geada">❄️ tolera geada</span>}
        </div>
      </div>
      <div className="planta-card-body">
        <div className="planta-info-row">
          <strong>🌱 Semeadura:</strong> {formatMeses(planta.mesesSemeadura)}
        </div>
        {planta.mesesTransplante.length > 0 && (
          <div className="planta-info-row">
            <strong>🔄 Transplante:</strong> {formatMeses(planta.mesesTransplante)}
          </div>
        )}
        <div className="planta-info-row">
          <strong>🧺 Colheita:</strong> {formatMeses(planta.mesesColheita)}
        </div>
        <div className="planta-info-row">
          <strong>☀️ Sol:</strong> {planta.sol} &nbsp;|&nbsp;
          <strong>💧 Rega:</strong> {planta.rega}
        </div>
        <div className="planta-info-row">
          <strong>📏 Espaçamento:</strong> {planta.espacamento.entre}cm × {planta.espacamento.fileiras}cm
        </div>
        <div className="planta-info-row">
          <strong>⏱️ Dias até colheita:</strong> {planta.diasColheita[0]}–{planta.diasColheita[1]} dias
        </div>
        {planta.companheiras.length > 0 && (
          <div className="planta-info-row companheiras">
            <strong>✅ Companheiras:</strong> {planta.companheiras.join(", ")}
          </div>
        )}
        {planta.antagonistas.length > 0 && (
          <div className="planta-info-row antagonistas">
            <strong>❌ Evitar com:</strong> {planta.antagonistas.join(", ")}
          </div>
        )}
        <p className="planta-dica">💡 {planta.dicas}</p>
      </div>
    </div>
  );
}
