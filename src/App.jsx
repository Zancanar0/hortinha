import { useState, useMemo } from "react";
import plantas from "./data/plantas";
import PainelSazonal from "./components/PainelSazonal";
import Filtros from "./components/Filtros";
import PlantaCard from "./components/PlantaCard";
import Calendario from "./components/Calendario";
import HortaGrid from "./components/HortaGrid";
import MesSeletor from "./components/MesSeletor";
import "./App.css";

const mesAtual = new Date().getMonth() + 1;

const TABS = [
  { id: "catalogo", label: "📋 Catálogo" },
  { id: "calendario", label: "📅 Calendário" },
  { id: "horta", label: "🌱 Minha Horta" },
];

export default function App() {
  const [tab, setTab] = useState("catalogo");
  const [categoriaAtiva, setCategoriaAtiva] = useState("todas");
  const [mesSelecionado, setMesSelecionado] = useState(0);
  const [busca, setBusca] = useState("");
  const [filtroGeada, setFiltroGeada] = useState(false);

  const plantasFiltradas = useMemo(() => {
    return plantas.filter((p) => {
      if (categoriaAtiva !== "todas" && p.categoria !== categoriaAtiva) return false;
      if (mesSelecionado > 0 && !p.mesesSemeadura.includes(mesSelecionado) && !p.mesesTransplante.includes(mesSelecionado))
        return false;
      if (filtroGeada && !p.toleraGeada) return false;
      if (busca && !p.nome.toLowerCase().includes(busca.toLowerCase())) return false;
      return true;
    });
  }, [categoriaAtiva, mesSelecionado, busca, filtroGeada]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌿 Horta Sul</h1>
        <p>Planejador de horta para o clima do Sul do Brasil</p>
        <MesSeletor mesSelecionado={mesSelecionado} setMesSelecionado={setMesSelecionado} />
      </header>

      <PainelSazonal mesAtual={mesSelecionado || mesAtual} />

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? "ativo" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "catalogo" && (
        <>
          <Filtros
            categoriaAtiva={categoriaAtiva}
            setCategoriaAtiva={setCategoriaAtiva}
            busca={busca}
            setBusca={setBusca}
            filtroGeada={filtroGeada}
            setFiltroGeada={setFiltroGeada}
          />
          <div className="plantas-grid">
            {plantasFiltradas.length === 0 ? (
              <p className="sem-resultado">Nenhuma planta encontrada com esses filtros.</p>
            ) : (
              plantasFiltradas.map((p) => <PlantaCard key={p.id} planta={p} />)
            )}
          </div>
        </>
      )}

      {tab === "calendario" && (
        <Calendario
          plantas={plantasFiltradas.length > 0 ? plantasFiltradas : plantas}
          mesSelecionado={mesSelecionado}
          onMesClick={setMesSelecionado}
        />
      )}

      {tab === "horta" && <HortaGrid plantasFiltradas={plantasFiltradas} />}

      <footer className="app-footer">
        <p>🌿 Horta Sul — Dados para clima subtropical (Cfa/Cfb) do Sul do Brasil</p>
      </footer>
    </div>
  );
}
