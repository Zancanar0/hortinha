import { useState, useEffect } from "react";
import plantas from "../data/plantas";

const STORAGE_KEY = "horta-grid";
const SIZE_KEY = "horta-size";

function criarGridVazio(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );
}

function carregarSize() {
  try {
    const saved = localStorage.getItem(SIZE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { rows: 4, cols: 6 };
}

function carregarGrid(rows, cols) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Resize saved grid to match current dimensions
      return Array.from({ length: rows }, (_, ri) =>
        Array.from({ length: cols }, (_, ci) =>
          parsed[ri]?.[ci] ?? null
        )
      );
    }
  } catch {}
  return criarGridVazio(rows, cols);
}

export default function HortaGrid({ plantasFiltradas }) {
  const plantasPaleta = plantasFiltradas.length > 0 ? plantasFiltradas : plantas;
  const [size, setSize] = useState(carregarSize);
  const [grid, setGrid] = useState(() => carregarGrid(size.rows, size.cols));
  const [plantaSelecionada, setPlantaSelecionada] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(grid));
  }, [grid]);

  useEffect(() => {
    localStorage.setItem(SIZE_KEY, JSON.stringify(size));
  }, [size]);

  function handleResize(newRows, newCols) {
    const r = Math.max(1, Math.min(20, newRows));
    const c = Math.max(1, Math.min(20, newCols));
    setSize({ rows: r, cols: c });
    setGrid((prev) =>
      Array.from({ length: r }, (_, ri) =>
        Array.from({ length: c }, (_, ci) =>
          prev[ri]?.[ci] ?? null
        )
      )
    );
  }

  function handleCellClick(row, col) {
    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      if (next[row][col] === plantaSelecionada?.id) {
        next[row][col] = null;
      } else if (plantaSelecionada) {
        next[row][col] = plantaSelecionada.id;
      } else if (next[row][col]) {
        next[row][col] = null;
      }
      return next;
    });
  }

  function limparGrid() {
    setGrid(criarGridVazio(size.rows, size.cols));
  }

  function getPlanta(id) {
    return plantas.find((p) => p.id === id);
  }

  function getAlertasCell(row, col) {
    const id = grid[row][col];
    if (!id) return [];
    const planta = getPlanta(id);
    if (!planta) return [];
    const alertas = [];
    const vizinhos = [];

    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = row + dr;
        const nc = col + dc;
        if (nr >= 0 && nr < size.rows && nc >= 0 && nc < size.cols && grid[nr][nc]) {
          const vizinho = getPlanta(grid[nr][nc]);
          if (vizinho && vizinho.id !== id) vizinhos.push(vizinho);
        }
      }
    }

    for (const v of vizinhos) {
      if (planta.antagonistas.includes(v.nome)) {
        alertas.push(`❌ ${planta.nome} não vai bem perto de ${v.nome}`);
      }
      if (planta.companheiras.includes(v.nome)) {
        alertas.push(`✅ ${planta.nome} vai bem com ${v.nome}!`);
      }
    }
    return [...new Set(alertas)];
  }

  const areaTotal = size.rows * size.cols;

  return (
    <div className="horta-grid-section">
      <h2>🌱 Minha Horta</h2>
      <p className="horta-instrucao">
        Cada quadrado = 1m². Defina o tamanho da sua horta e clique para plantar.
      </p>

      <div className="horta-tamanho">
        <label>
          Largura:
          <input
            type="number"
            min={1}
            max={20}
            value={size.cols}
            onChange={(e) => handleResize(size.rows, Number(e.target.value))}
          />
          m
        </label>
        <span className="tamanho-x">×</span>
        <label>
          Comprimento:
          <input
            type="number"
            min={1}
            max={20}
            value={size.rows}
            onChange={(e) => handleResize(Number(e.target.value), size.cols)}
          />
          m
        </label>
        <span className="tamanho-area">= {areaTotal} m²</span>
      </div>

      <div className="horta-paleta">
        <button
          className={`paleta-btn ${!plantaSelecionada ? "ativo" : ""}`}
          onClick={() => setPlantaSelecionada(null)}
        >
          🧹 Borracha
        </button>
        {plantasPaleta.map((p) => (
          <button
            key={p.id}
            className={`paleta-btn ${plantaSelecionada?.id === p.id ? "ativo" : ""}`}
            onClick={() => setPlantaSelecionada(p)}
            title={p.nome}
          >
            {p.emoji} {p.nome}
          </button>
        ))}
      </div>

      <div
        className="horta-grid"
        style={{ gridTemplateColumns: `repeat(${size.cols}, 1fr)` }}
      >
        {grid.map((row, ri) =>
          row.map((cellId, ci) => {
            const planta = cellId ? getPlanta(cellId) : null;
            const alertas = getAlertasCell(ri, ci);
            const temConflito = alertas.some((a) => a.startsWith("❌"));
            const temBoa = alertas.some((a) => a.startsWith("✅"));
            return (
              <div
                key={`${ri}-${ci}`}
                className={`horta-cell ${temConflito ? "conflito" : ""} ${temBoa && !temConflito ? "boa" : ""}`}
                onClick={() => handleCellClick(ri, ci)}
                title={alertas.join("\n") || (planta ? `${planta.nome} (${ri + 1},${ci + 1})` : `Vazio (${ri + 1},${ci + 1})`)}
              >
                {planta ? (
                  <span className="cell-emoji">{planta.emoji}</span>
                ) : (
                  <span className="cell-vazio"></span>
                )}
              </div>
            );
          })
        )}
      </div>

      <button className="btn-limpar" onClick={limparGrid}>
        🗑️ Limpar Horta
      </button>
    </div>
  );
}
