import { MESES_COMPLETO, getEstacao, getAlertasSazonais } from "../data/meses";

export default function PainelSazonal({ mesAtual }) {
  const estacao = getEstacao(mesAtual);
  const alertas = getAlertasSazonais(mesAtual);

  return (
    <div className="painel-sazonal" style={{ borderColor: estacao.cor }}>
      <div className="estacao-header">
        <span className="estacao-emoji">{estacao.emoji}</span>
        <div>
          <h2>{MESES_COMPLETO[mesAtual - 1]}</h2>
          <span className="estacao-nome" style={{ color: estacao.cor }}>
            {estacao.nome} — Sul do Brasil
          </span>
        </div>
      </div>
      {alertas.length > 0 && (
        <div className="alertas">
          {alertas.map((a, i) => (
            <div key={i} className="alerta" style={{ borderLeftColor: a.cor }}>
              {a.texto}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
