import { MESES } from "../data/meses";

export default function Calendario({ plantas, mesSelecionado, onMesClick }) {
  return (
    <div className="calendario">
      <h2>📅 Calendário de Plantio</h2>
      <div className="calendario-legenda">
        <span className="legenda-item"><span className="dot semeadura"></span> Semeadura</span>
        <span className="legenda-item"><span className="dot transplante"></span> Transplante</span>
        <span className="legenda-item"><span className="dot colheita"></span> Colheita</span>
      </div>
      <div className="calendario-tabela-wrapper">
        <table className="calendario-tabela">
          <thead>
            <tr>
              <th>Planta</th>
              {MESES.map((m, i) => (
                <th
                  key={i}
                  className={`mes-header ${mesSelecionado === i + 1 ? "mes-ativo" : ""}`}
                  onClick={() => onMesClick(i + 1)}
                >
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plantas.map((p) => (
              <tr key={p.id}>
                <td className="planta-nome-cel">
                  <span>{p.emoji} {p.nome}</span>
                </td>
                {MESES.map((_, i) => {
                  const mes = i + 1;
                  const s = p.mesesSemeadura.includes(mes);
                  const t = p.mesesTransplante.includes(mes);
                  const c = p.mesesColheita.includes(mes);
                  return (
                    <td key={i} className={`cel-mes ${mesSelecionado === mes ? "col-ativa" : ""}`}>
                      {s && <span className="marca semeadura" title="Semeadura">S</span>}
                      {t && <span className="marca transplante" title="Transplante">T</span>}
                      {c && <span className="marca colheita" title="Colheita">C</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
