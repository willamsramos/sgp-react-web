import { Detalhes, Icone } from "../../componentes/Interface";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import Modal from "../../componentes/Modal";
import { BadgeStatus, Carregando, ErroPagina, EstadoVazio, formatarData } from "../../componentes/EstadoPagina";
import { excluirTarefaPeloId, listarTarefas } from "../../servicos/tarefas";
import { listarProjetos } from "../../servicos/projetos";

function Tarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [exibirModal, setExibirModal] = useState(false);
  const [selecionada, setSelecionada] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const carregar = useCallback(async () => {
    setCarregando(true); setErro("");
    try {
      const [listaTarefas, listaProjetos] = await Promise.all([listarTarefas(), listarProjetos()]);
      setTarefas(listaTarefas); setProjetos(listaProjetos);
    } catch (e) { setErro(e.message); }
    finally { setCarregando(false); }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);
  useEffect(() => { if (location.state?.mensagem) setSucesso(location.state.mensagem); }, [location.state]);

  const nomeProjeto = (id) => projetos.find((p) => p.id === id)?.nome || `Projeto ${id ?? "—"}`;

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const itens = tarefas.filter(({ status }) => !filtro || status === filtro || (filtro === "CONCLUIDA" && status === "FINALIZADA"));
    if (!termo) return itens;
    return itens.filter((t) => [t.titulo, t.descricao, t.status, t.status === "FAZENDO" ? "Em andamento" : "", ["CONCLUIDA", "FINALIZADA"].includes(t.status) ? "Concluída" : "", t.prioridade, nomeProjeto(t.projetoId)].join(" ").toLowerCase().includes(termo));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tarefas, filtro, busca, projetos]);

  const excluir = async () => {
    try {
      await excluirTarefaPeloId(selecionada.id, setExibirModal);
      setTarefas((atuais) => atuais.filter((t) => t.id !== selecionada.id));
      setSucesso("Tarefa excluída com sucesso.");
      setSelecionada(null);
    } catch (e) { setErro(e.message); setExibirModal(false); }
  };

  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="app-main">
        <section className="container page-wrap">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">Execução</p>
              <h1 className="page-title">Tarefas cadastradas</h1>
              <p className="page-subtitle">Priorize o trabalho e acompanhe o que está pendente, em andamento ou concluído.</p>
            </div>
            <Link className="btn btn-accent" to="/tarefas/nova">+ Nova tarefa</Link>
          </div>

          {sucesso && <div className="alert alert-success" role="status">{sucesso}</div>}
          <ErroPagina mensagem={erro} aoTentarNovamente={carregar} />

          <div className="surface-card toolbar-card">
            <label className="form-label" htmlFor="busca-tarefas">Buscar tarefa</label>
            <input id="busca-tarefas" className="form-control search-box" type="search"
              placeholder="Título, projeto, status ou prioridade" value={busca}
              onChange={(e) => setBusca(e.target.value)} />
            <select className="form-select filtro" aria-label="Filtrar por status" value={filtro} onChange={e => setFiltro(e.target.value)}>
              <option value="">Todos os status</option>
              <option value="PENDENTE">Pendente</option>
              <option value="FAZENDO">Em andamento</option>
              <option value="CONCLUIDA">Concluída</option>
            </select>
          </div>

          {carregando ? <Carregando texto="Carregando tarefas..." /> : (
            <div className="surface-card table-card">
              {filtradas.length === 0 ? (
                <EstadoVazio titulo={tarefas.length ? "Nenhuma tarefa encontrada" : "Nenhuma tarefa cadastrada"}
                  texto={tarefas.length ? "Tente outro termo de busca." : "Crie uma tarefa e ligue ela a um projeto."}
                  acao={!tarefas.length && <Link className="btn btn-primary" to="/tarefas/nova">Criar tarefa</Link>} />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead><tr><th>Tarefa</th><th>Projeto</th><th>Conclusão</th><th>Prioridade</th><th>Status</th><th className="text-end">Opções</th></tr></thead>
                    <tbody>
                      {filtradas.map((tarefa) => (
                        <tr key={tarefa.id}>
                          <td style={{ minWidth: "220px" }}><span className="cell-main d-block">{tarefa.titulo}</span><span className="cell-muted">{tarefa.descricao || "Sem descrição"}</span></td>
                          <td>{nomeProjeto(tarefa.projetoId)}</td>
                          <td className="text-nowrap">{formatarData(tarefa.dataConclusao)}</td>
                          <td><BadgeStatus valor={tarefa.prioridade} /></td>
                          <td><BadgeStatus valor={tarefa.status} /></td>
                          <td className="text-end">
                            <div className="acoes" aria-label={`Opções de ${tarefa.titulo}`}>
                              <Detalhes titulo={tarefa.titulo} campos={{ Descrição: tarefa.descricao, Projeto: nomeProjeto(tarefa.projetoId), Prazo: formatarData(tarefa.dataConclusao), Prioridade: <BadgeStatus valor={tarefa.prioridade} />, Status: <BadgeStatus valor={tarefa.status} /> }} />
                              <button title="Editar" aria-label={"Editar " + tarefa.titulo} className="btn btn-outline-primary" onClick={() => navigate(`/tarefas/${tarefa.id}`)}><Icone nome="Editar" /></button>
                              <button title="Excluir" aria-label={"Excluir " + tarefa.titulo} className="btn btn-outline-danger" onClick={() => { setSelecionada(tarefa); setExibirModal(true); }}><Icone nome="Excluir" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
      {exibirModal && selecionada && (
        <Modal titulo="Excluir tarefa?"
          texto="Você está prestes a excluir a tarefa" destaque={`“${selecionada.titulo}”?`} aviso="Essa ação não pode ser desfeita."
          txtBtn01="Sim, excluir" onClickBtn01={excluir}
          txtBtn02="Não, cancelar" onClickBtn02={() => { setExibirModal(false); setSelecionada(null); }} />
      )}
      <Rodape />
    </>
  );
}
export default Tarefas;
