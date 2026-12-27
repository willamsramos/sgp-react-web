import { Icone } from "../Interface";
export function Carregando({ texto = "Carregando dados..." }) {
  return (
    <div className="surface-card loading-state" role="status" aria-live="polite">
      <div className="spinner-border text-primary mb-3" aria-hidden="true" />
      <p className="mb-0">{texto}</p>
    </div>
  );
}

export function ErroPagina({ mensagem, aoTentarNovamente }) {
  if (!mensagem) return null;
  return (
    <div className="alert alert-danger d-flex flex-wrap gap-3 align-items-center justify-content-between" role="alert">
      <span>{mensagem}</span>
      {aoTentarNovamente && (
        <button type="button" className="btn btn-outline-danger btn-sm" onClick={aoTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}

export function EstadoVazio({ titulo, texto, acao }) {
  return (
    <div className="empty-state">
      <strong>{titulo}</strong>
      <p>{texto}</p>
      {acao}
    </div>
  );
}

export function formatarData(valor) {
  if (!valor) return "—";
  const [ano, mes, dia] = String(valor).slice(0, 10).split("-");
  if (!ano || !mes || !dia) return valor;
  return `${dia}/${mes}/${ano}`;
}

export function BadgeStatus({ valor, projeto }) {
  if (!valor) return <span className="cell-muted">—</span>;
  const classe = projeto && valor === "ATIVO" ? "projeto-ativo" : String(valor).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const rotulos = {
    ATIVO: "Ativo", INATIVO: "Inativo", BLOQUEADO: "Bloqueado",
    CONCLUIDO: "Concluído", CONCLUIDA: "Concluída", CANCELADO: "Cancelado",
    PENDENTE: "Pendente", FAZENDO: "Em andamento", FINALIZADA: "Concluída",
    ALTA: "Alta", MEDIA: "Média", BAIXA: "Baixa",
  };
  return <span className={`badge badge-status badge-${classe}`}>{["ALTA","MEDIA","BAIXA"].includes(valor) ? <Icone nome="Prioridade" tamanho={14} /> : <i aria-hidden="true" />}{rotulos[valor] || valor}</span>;
}
