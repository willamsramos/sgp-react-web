import { Detalhes, Icone } from "../../componentes/Interface";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import Modal from "../../componentes/Modal";
import { BadgeStatus, Carregando, ErroPagina, EstadoVazio, formatarData } from "../../componentes/EstadoPagina";
import { excluirUsuarioPeloId, listarUsuarios } from "../../servicos/usuarios";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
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
    try { setUsuarios(await listarUsuarios()); }
    catch (e) { setErro(e.message); }
    finally { setCarregando(false); }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);
  useEffect(() => { if (location.state?.mensagem) setSucesso(location.state.mensagem); }, [location.state]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const itens = usuarios.filter(({ status }) => !filtro || status === filtro || (filtro === "CONCLUIDA" && status === "FINALIZADA"));
    if (!termo) return itens;
    return itens.filter((u) => [u.nome, u.email, u.cpf, u.status].join(" ").toLowerCase().includes(termo));
  }, [usuarios, filtro, busca]);

  const excluir = async () => {
    try {
      await excluirUsuarioPeloId(selecionado.id, setExibirModal);
      setUsuarios((atuais) => atuais.filter((u) => u.id !== selecionado.id));
      setSucesso("Usuário excluído com sucesso.");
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
              <p className="page-eyebrow">Equipe</p>
              <h1 className="page-title">Usuários cadastrados</h1>
              <p className="page-subtitle">Gerencie quem acessa o sistema e acompanha os projetos.</p>
            </div>
            <Link className="btn btn-accent" to="/usuarios/novo">+ Novo usuário</Link>
          </div>

          {sucesso && <div className="alert alert-success" role="status">{sucesso}</div>}
          <ErroPagina mensagem={erro} aoTentarNovamente={carregar} />

          <div className="surface-card toolbar-card">
            <label className="form-label" htmlFor="busca-usuarios">Buscar usuário</label>
            <input id="busca-usuarios" className="form-control search-box" type="search"
              placeholder="Nome, e-mail, CPF ou status" value={busca}
              onChange={(e) => setBusca(e.target.value)} />
            <select className="form-select filtro" aria-label="Filtrar por status" value={filtro} onChange={e => setFiltro(e.target.value)}>
              <option value="">Todos os status</option>
              <option value="ATIVO">Ativo</option>
              <option value="INATIVO">Inativo</option>
              <option value="BLOQUEADO">Bloqueado</option>
            </select>
          </div>

          {carregando ? <Carregando texto="Carregando usuários..." /> : (
            <div className="surface-card table-card">
              {filtrados.length === 0 ? (
                <EstadoVazio titulo={usuarios.length ? "Nenhum usuário encontrado" : "Nenhum usuário cadastrado"}
                  texto={usuarios.length ? "Tente outro termo de busca." : "Cadastre o primeiro usuário para começar."}
                  acao={!usuarios.length && <Link className="btn btn-primary" to="/usuarios/novo">Cadastrar usuário</Link>} />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead><tr><th>Usuário</th><th>CPF</th><th>Nascimento</th><th>Status</th><th className="text-end">Opções</th></tr></thead>
                    <tbody>
                      {filtrados.map((usuario) => (
                        <tr key={usuario.id}>
                          <td><span className="avatar" aria-hidden="true">{usuario.nome?.trim().split(/\s+/).slice(0, 2).map(n => n[0]).join("").toUpperCase()}</span><span className="cell-main d-block">{usuario.nome}</span><span className="cell-muted">{usuario.email}</span></td>
                          <td>{usuario.cpf || "—"}</td>
                          <td>{formatarData(usuario.dataNascimento)}</td>
                          <td><BadgeStatus valor={usuario.status} /></td>
                          <td className="text-end">
                            <div className="acoes" aria-label={`Opções de ${usuario.nome}`}>
                              <Detalhes titulo={usuario.nome} campos={{ Email: usuario.email, CPF: usuario.cpf, Nascimento: formatarData(usuario.dataNascimento), Status: <BadgeStatus valor={usuario.status} /> }} />
                              <button title="Editar" aria-label={"Editar " + usuario.nome} className="btn btn-outline-primary" onClick={() => navigate(`/usuarios/${usuario.id}`)}><Icone nome="Editar" /></button>
                              <button title="Excluir" aria-label={"Excluir " + usuario.nome} className="btn btn-outline-danger" onClick={() => { setSelecionado(usuario); setExibirModal(true); }}><Icone nome="Excluir" /></button>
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
        <Modal titulo="Excluir usuário?"
          texto="Você está prestes a excluir o usuário" destaque={`${selecionado.nome}?`} aviso="Essa ação não pode ser desfeita. As tarefas ligadas a esse usuário também podem ser afetadas."
          txtBtn01="Sim, excluir" onClickBtn01={excluir}
          txtBtn02="Não, cancelar" onClickBtn02={() => { setExibirModal(false); setSelecionado(null); }} />
      )}
      <Rodape />
    </>
  );
}
export default Usuarios;
