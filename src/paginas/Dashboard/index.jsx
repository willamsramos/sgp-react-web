import { Icone } from "../../componentes/Interface";
import { formatarData } from "../../componentes/EstadoPagina";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import { Carregando, ErroPagina, EstadoVazio } from "../../componentes/EstadoPagina";
import { listarUsuarios } from "../../servicos/usuarios";
import { listarProjetos } from "../../servicos/projetos";
import { listarTarefas } from "../../servicos/tarefas";
import {
  Chart as ChartJS, ArcElement, BarElement, CategoryScale,
  Legend, LinearScale, Title, Tooltip,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const CORES = {
  pendente: "#D99A13", fazendo: "#3979E6", concluida: "#179662",
  alta: "#DC4545", media: "#F58031", baixa: "#8191A6",
};

function Resumo({ tarefas, projetos }) {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setAgora(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + 7);
  const concluiu = t => ["CONCLUIDA", "FINALIZADA"].includes(t.status);
  const ativos = projetos.filter(p => p.status === "ATIVO");
  const porProjeto = new Map(ativos.map(p => [String(p.id), { ...p, total: 0, feitas: 0 }]));
  const prazos = [];
  for (const t of tarefas) {
    const projeto = porProjeto.get(String(t.projetoId));
    if (!projeto) continue;
    projeto.total++;
    if (concluiu(t)) projeto.feitas++;
    else if (t.dataConclusao) {
      const dia = new Date(t.dataConclusao.slice(0, 10) + "T00:00:00");
      if (dia < limite) prazos.push({ ...t, dia, projeto: projeto.nome });
    }
  }
  prazos.sort((a, b) => a.dia - b.dia);
  const atrasadas = prazos.filter(t => t.dia < hoje).length;
  return <>
    <div className="col-lg-6">
      <article className="surface-card chart-card">
        <h2 className="chart-title">Progresso dos projetos ativos</h2>
        <p className="chart-subtitle">Tarefas concluídas por projeto</p>
        <div className="resumo">
          {!ativos.length && "Nenhum projeto ativo."}
          {Array.from(porProjeto.values()).map(p => (
            <div key={p.id} className="mb-3">
              <div className="linha"><Link to={"/projetos/" + p.id}>{p.nome}</Link>
                <span>{p.total ? p.feitas + "/" + p.total + " · " + Math.round(100 * p.feitas / p.total) + "%" : "Sem tarefas"}</span>
              </div>
              {!!p.total && <progress aria-label={p.nome} max={p.total} value={p.feitas} />}
            </div>
          ))}
        </div>
      </article>
    </div>
    <div className="col-lg-6">
      <article className="surface-card chart-card">
        <h2 className="chart-title">Prazos da semana {atrasadas > 0 && <span className="badge-status badge-bloqueado">Em atraso · {atrasadas}</span>}</h2>
        <p className="chart-subtitle">Atrasos e próximos 7 dias em projetos ativos</p>
        <div className="resumo">
          {!prazos.length && "Nenhuma tarefa em aberto nesse período."}
          {prazos.map(t => <div className="linha mb-3" key={t.id}>
            <div><Link to={"/tarefas/" + t.id}>{t.titulo}</Link><small className="cell-muted d-block">{t.projeto}</small></div>
            <span className={"badge-status " + (t.dia < hoje ? "badge-bloqueado" : "badge-pendente")}>
              {t.dia < hoje ? "Atrasada · " : ""}{formatarData(t.dataConclusao)}
            </span>
          </div>)}
        </div>
      </article>
    </div>
  </>;
}

function Dashboard() {
  const [usuarios, setUsuarios] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      const [listaUsuarios, listaProjetos, listaTarefas] = await Promise.all([
        listarUsuarios(), listarProjetos(), listarTarefas(),
      ]);
      setUsuarios(listaUsuarios);
      setProjetos(listaProjetos);
      setTarefas(listaTarefas);
    } catch (erroCarregamento) {
      setErro(erroCarregamento.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  const indicadores = useMemo(() => ({
    usuariosAtivos: usuarios.filter((u) => u.status === "ATIVO").length,
    projetosAtivos: projetos.filter((p) => p.status === "ATIVO").length,
    tarefasPendentes: tarefas.filter((t) => t.status === "PENDENTE").length,
    tarefasConcluidas: tarefas.filter((t) => ["CONCLUIDA", "FINALIZADA"].includes(t.status)).length,
  }), [usuarios, projetos, tarefas]);

  const labels = projetos.map((projeto) => projeto.nome);
  const contar = (campo, valor) => projetos.map((projeto) =>
    tarefas.filter((tarefa) => String(tarefa.projetoId) === String(projeto.id) && (
      campo === "status" && valor === "CONCLUIDA"
        ? ["CONCLUIDA", "FINALIZADA"].includes(tarefa.status)
        : tarefa[campo] === valor
    )).length
  );

  const [tema, setTema] = useState(document.documentElement.dataset.bsTheme);
  useEffect(() => {
    const atualizar = () => setTema(document.documentElement.dataset.bsTheme);
    window.addEventListener("sgp-tema", atualizar);
    return () => window.removeEventListener("sgp-tema", atualizar);
  }, []);
  const color = tema === "dark" ? "#CBD5E1" : "#475569";
  const animation = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? false : { duration: 400 };
  const opcoesBase = {
    animation, responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom", labels: { color, usePointStyle: true, boxWidth: 10 } } },
    scales: {
      x: { ticks: { color, autoSkip: true, maxRotation: 35 }, grid: { display: false } },
      y: { beginAtZero: true, ticks: { color, precision: 0 }, grid: { color: "rgba(148,163,184,.23)" } },
    },
  };

  const dadosStatus = {
    labels,
    datasets: [
      { label: "Pendente", data: contar("status", "PENDENTE"), backgroundColor: CORES.pendente, borderRadius: 6 },
      { label: "Em andamento", data: contar("status", "FAZENDO"), backgroundColor: CORES.fazendo, borderRadius: 6 },
      { label: "Concluída", data: contar("status", "CONCLUIDA"), backgroundColor: CORES.concluida, borderRadius: 6 },
    ],
  };

  const dadosPrioridade = {
    labels,
    datasets: [
      { label: "Alta", data: contar("prioridade", "ALTA"), backgroundColor: CORES.alta, borderRadius: 6 },
      { label: "Média", data: contar("prioridade", "MEDIA"), backgroundColor: CORES.media, borderRadius: 6 },
      { label: "Baixa", data: contar("prioridade", "BAIXA"), backgroundColor: CORES.baixa, borderRadius: 6 },
    ],
  };

  const dadosUsuarios = {
    labels: ["Ativos", "Inativos", "Bloqueados"],
    datasets: [{
      label: "Usuários",
      data: ["ATIVO", "INATIVO", "BLOQUEADO"].map((status) =>
        usuarios.filter((usuario) => usuario.status === status).length),
      backgroundColor: [CORES.concluida, CORES.baixa, CORES.alta],
      borderColor: "#fff",
      borderWidth: 3,
    }],
  };

  const cards = [
    { rotulo: "Usuários ativos", valor: indicadores.usuariosAtivos, ajuda: `${usuarios.length} usuário(s) cadastrado(s)`, caminho: "/usuarios" },
    { rotulo: "Projetos ativos", valor: indicadores.projetosAtivos, ajuda: `${projetos.length} projeto(s) no total`, caminho: "/projetos" },
    { rotulo: "Tarefas pendentes", valor: indicadores.tarefasPendentes, ajuda: "Aguardando início", caminho: "/tarefas" },
    { rotulo: "Tarefas concluídas", valor: indicadores.tarefasConcluidas, ajuda: `${tarefas.length} tarefa(s) no total`, caminho: "/tarefas" },
  ];

  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="app-main">
        <section className="container page-wrap">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">Visão geral</p>
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Acompanhe o andamento da equipe, dos projetos e das tarefas em um só lugar.</p>
            </div>
            <Link className="btn btn-accent" to="/projetos/novo">+ Novo projeto</Link>
          </div>

          <ErroPagina mensagem={erro} aoTentarNovamente={carregar} />

          {carregando ? <Carregando texto="Carregando indicadores..." /> : !erro && (
            <>
              <div className="row g-3 mb-3">
                {cards.map((card, i) => (
                  <div className="col-sm-6 col-xl-3" key={card.rotulo}>
                    <Link className="surface-card stat-card d-block text-decoration-none" to={card.caminho}>
                      <span className={"indicador badge-" + ["ativo", "fazendo", "pendente", "ativo"][i]}><Icone nome={["Pessoas", "Pasta", "Tempo", "Feito"][i]} tamanho={21} /></span>
                      <span className="stat-label">{card.rotulo}</span>
                      <span className="stat-value d-block">{card.valor}</span>
                      <span className="stat-help">{card.ajuda}</span>
                    </Link>
                  </div>
                ))}
              </div>

              {projetos.length === 0 && tarefas.length === 0 && usuarios.length === 0 ? (
                <div className="surface-card">
                  <EstadoVazio
                    titulo="Nenhum dado para mostrar ainda"
                    texto="Cadastre usuários, projetos e tarefas para ver os indicadores aqui."
                    acao={<Link className="btn btn-primary" to="/projetos/novo">Cadastrar primeiro projeto</Link>}
                  />
                </div>
              ) : (
                <div className="row g-3">
                  <Resumo projetos={projetos} tarefas={tarefas} />
                  <div className="col-lg-6">
                    <article className="surface-card chart-card">
                      <h2 className="chart-title">Status das tarefas por projeto</h2>
                      <p className="chart-subtitle">Quantidade de tarefas pendentes, em andamento e concluídas.</p>
                      <div className="chart-area"><Bar options={opcoesBase} data={dadosStatus} /></div>
                    </article>
                  </div>
                  <div className="col-lg-6">
                    <article className="surface-card chart-card">
                      <h2 className="chart-title">Prioridade das tarefas por projeto</h2>
                      <p className="chart-subtitle">Distribuição das tarefas por nível de prioridade.</p>
                      <div className="chart-area"><Bar options={opcoesBase} data={dadosPrioridade} /></div>
                    </article>
                  </div>
                  <div className="col-lg-6 mx-lg-auto">
                    <article className="surface-card chart-card">
                      <h2 className="chart-title text-center">Situação dos usuários</h2>
                      <p className="chart-subtitle text-center">Usuários ativos, inativos e bloqueados.</p>
                      <div className="chart-area chart-area-small">
                        <Pie data={dadosUsuarios} options={{ animation, responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { color, usePointStyle: true } } } }} />
                      </div>
                    </article>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>
      <Rodape />
    </>
  );
}

export default Dashboard;
