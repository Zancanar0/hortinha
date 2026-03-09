import { MESES } from "../data/meses";

export default function MesSeletor({ mesSelecionado, setMesSelecionado }) {
  return (
    <div className="mes-seletor">
      <button
        className={`mes-btn ${mesSelecionado === 0 ? "ativo" : ""}`}
        onClick={() => setMesSelecionado(0)}
      >
        Todos
      </button>
      {MESES.map((m, i) => (
        <button
          key={i}
          className={`mes-btn ${mesSelecionado === i + 1 ? "ativo" : ""}`}
          onClick={() => setMesSelecionado(i + 1)}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
