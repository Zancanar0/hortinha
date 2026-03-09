export const MESES = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez"
];

export const MESES_COMPLETO = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

// Estações no hemisfério Sul
export function getEstacao(mes) {
  if (mes >= 12 || mes <= 2) return { nome: "Verão", emoji: "☀️", cor: "#f59e0b" };
  if (mes >= 3 && mes <= 5) return { nome: "Outono", emoji: "🍂", cor: "#ea580c" };
  if (mes >= 6 && mes <= 8) return { nome: "Inverno", emoji: "❄️", cor: "#3b82f6" };
  return { nome: "Primavera", emoji: "🌸", cor: "#10b981" };
}

// Alertas sazonais para o Sul do Brasil
export function getAlertasSazonais(mes) {
  const alertas = [];

  if (mes >= 5 && mes <= 8) {
    alertas.push({
      tipo: "geada",
      texto: "⚠️ Risco de geada! Proteja plantas sensíveis com TNT ou plástico.",
      cor: "#3b82f6"
    });
  }
  if (mes >= 6 && mes <= 7) {
    alertas.push({
      tipo: "frio",
      texto: "🌡️ Período mais frio. Ideal para plantar hortaliças de inverno.",
      cor: "#6366f1"
    });
  }
  if (mes >= 11 && mes <= 2) {
    alertas.push({
      tipo: "calor",
      texto: "🌡️ Calor intenso. Regar pela manhã ou fim da tarde. Usar cobertura morta.",
      cor: "#ef4444"
    });
  }
  if (mes >= 9 && mes <= 10) {
    alertas.push({
      tipo: "primavera",
      texto: "🌱 Época de preparar os canteiros de verão! Adubar e corrigir o solo.",
      cor: "#10b981"
    });
  }
  if (mes === 8 || mes === 9) {
    alertas.push({
      tipo: "semeadura",
      texto: "🌱 Início da temporada de semeadura de primavera/verão.",
      cor: "#10b981"
    });
  }

  return alertas;
}
