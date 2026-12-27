import { useRef } from "react";

const formas = {
  Ver: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  Editar: "M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4",
  Excluir: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  Prioridade: "M5 21V3q4-2 8 0t7 0v11q-4 2-7 0t-8 0",
  Pessoas: "M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a8 6 0 0 1 16 0v2",
  Pasta: "M2 5h8l2 3h10v12H2z",
  Tempo: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  Feito: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7",
  Lua: "M21 14A10 10 0 0 1 10 3a10 10 0 1 0 11 11Z",
  Sol: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
};

export function Icone({ nome, tamanho = 17 }) {
  return <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={formas[nome]} /></svg>;
}

export function Detalhes({ titulo, campos }) {
  const painel = useRef(null);
  return <>
    <button type="button" title="Visualizar" aria-label={"Visualizar " + titulo} className="btn btn-light" onClick={() => painel.current.showModal()}><Icone nome="Ver" /></button>
    <dialog ref={painel} className="surface-card detalhes" aria-label={titulo}>
      <h2 className="chart-title mb-3">{titulo}</h2>
      <dl>{Object.entries(campos).map(([nome, valor]) => <div key={nome}><dt>{nome}</dt><dd>{valor || "—"}</dd></div>)}</dl>
      <button className="btn btn-primary" onClick={() => painel.current.close()}>Fechar</button>
    </dialog>
  </>;
}
