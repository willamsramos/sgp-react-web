import { Detalhes, Icone } from "../../componentes/Interface";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import Modal from "../../componentes/Modal";
import { BadgeStatus, Carregando, ErroPagina, EstadoVazio, formatarData } from "../../componentes/EstadoPagina";
import { excluirProjetoPeloId, listarProjetos } from "../../servicos/projetos";

function Projetos() {
  const [projetos, setProjetos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [exibirModal, setExibirModal] = useState(false);
  const [selecionado, setSelecionado] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const carregar = useCallback(async () => {
    setCarregando(true); setErro("");
    try { setProjetos(await listarProjetos()); }
    catch (e) { setErro(e.message); }
    finally { setCarregando(false); }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);
  useEffect(() => { if (location.state?.mensagem) setSucesso(location.state.mensagem); }, [location.state]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const itens = projetos.filter(({ status }) => !filtro || status === filtro || (filtro === "CONCLUIDA" && status === "FINALIZADA"));
    if (!termo) return itens;
    return itens.filter((p) => [p.nome, p.descricao, p.status, p.responsavel?.nome].join(" ").toLowerCase().includes(termo));
  }, [projetos, filtro, busca]);

  const excluir = async () => {
    try {
      await excluirProjetoPeloId(selecionado.id, setExibirModal);
      setProjetos((atuais) => atuais.filter((p) => p.id !== selecionado.id));
      setSucesso("Projeto excluído com sucesso.");
      setSelecionado(null);
    } catch (e) { setErro(e.message); setExibirModal(false); }
  };

  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="app-main">
        <section className="container page-wrap">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">Gestão</p>
              <h1 className="page-title">Projetos cadastrados</h1>
              <p className="page-subtitle">Veja prazos, responsáveis e a situação de cada projeto.</p>
            </div>
            <Link className="btn btn-accent" to="/projetos/novo">+ Novo projeto</Link>
          </div>

          {sucesso && <div className="alert alert-success" role="status">{sucesso}</div>}
          <ErroPagina mensagem={erro} aoTentarNovamente={carregar} />

          <div className="surface-card toolbar-card">
            <label className="form-label" htmlFor="busca-projetos">Buscar projeto</label>
            <input id="busca-projetos" className="form-control search-box" type="search"
              placeholder="Nome, descrição, status ou responsável" value={busca}
              onChange={(e) => setBusca(e.target.value)} />
            <select className="form-select filtro" aria-label="Filtrar por status" value={filtro} onChange={e => setFiltro(e.target.value)}>
              <option value="">Todos os status</option>
              <option value="ATIVO">Ativo</option>
              <option value="CONCLUIDO">Concluído</option>
              <option value="CANCELADO">Cancelado</option>
            </select>
          </div>

          {carregando ? <Carregando texto="Carregando projetos..." /> : (
            <div className="surface-card table-card">
              {filtrados.length === 0 ? (
                <EstadoVazio titulo={projetos.length ? "Nenhum projeto encontrado" : "Nenhum projeto cadastrado"}
                  texto={projetos.length ? "Tente outro termo de busca." : "Crie o primeiro projeto para organizar as tarefas da equipe."}
                  acao={!projetos.length && <Link className="btn btn-primary" to="/projetos/novo">Criar projeto</Link>} />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead><tr><th>Projeto</th><th>Período</th><th>Status</th><th>Responsável</th><th className="text-end">Opções</th></tr></thead>
                    <tbody>
                      {filtrados.map((projeto) => (
                        <tr key={projeto.id}>
                          <td style={{ minWidth: "220px" }}><span className="cell-main d-block">{projeto.nome}</span><span className="cell-muted">{projeto.descricao || "Sem descrição"}</span></td>
                          <td className="text-nowrap">{formatarData(projeto.dataInicio)}<span className="cell-muted d-block">até {formatarData(projeto.dataConclusao)}</span></td>
                          <td><BadgeStatus projeto valor={projeto.status} /></td>
                          <td>{projeto.responsavel?.nome || "—"}</td>
                          <td className="text-end">
                            <div className="acoes" aria-label={`Opções de ${projeto.nome}`}>
                              <Detalhes titulo={projeto.nome} campos={{ Descrição: projeto.descricao, Responsável: projeto.responsavel?.nome, Início: formatarData(projeto.dataInicio), Conclusão: formatarData(projeto.dataConclusao), Status: <BadgeStatus projeto valor={projeto.status} /> }} />
                              <button title="Editar" aria-label={"Editar " + projeto.nome} className="btn btn-outline-primary" onClick={() => navigate(`/projetos/${projeto.id}`)}><Icone nome="Editar" /></button>
                              <button title="Excluir" aria-label={"Excluir " + projeto.nome} className="btn btn-outline-danger" onClick={() => { setSelecionado(projeto); setExibirModal(true); }}><Icone nome="Excluir" /></button>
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
      {exibirModal && selecionado && (
        <Modal titulo="Excluir projeto?"
          texto="Você está prestes a excluir o projeto" destaque={`“${selecionado.nome}”?`} aviso="Essa ação não pode ser desfeita. As tarefas ligadas a ele também podem ser removidas."
          txtBtn01="Sim, excluir" onClickBtn01={excluir}
          txtBtn02="Não, cancelar" onClickBtn02={() => { setExibirModal(false); setSelecionado(null); }} />
      )}
      <Rodape />
    </>
  );
}
export default Projetos;
