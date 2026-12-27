import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import EntradaForm from "../../componentes/EntradaForm";
import { Carregando, ErroPagina } from "../../componentes/EstadoPagina";
import { listarProjetos } from "../../servicos/projetos";
import { atualizarTarefa, buscarTarefaPeloId, cadastrarTarefa } from "../../servicos/tarefas";

function TarefaForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataConclusao, setDataConclusao] = useState("");
  const [prioridade, setPrioridade] = useState("MEDIA");
  const [status, setStatus] = useState("PENDENTE");
  const [projetoId, setProjetoId] = useState("");
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const [listaProjetos, tarefa] = await Promise.all([
          listarProjetos(), id ? buscarTarefaPeloId(id) : Promise.resolve(null),
        ]);
        if (!ativo) return;
        setProjetos(listaProjetos);
        if (tarefa) {
          setTitulo(tarefa.titulo || ""); setDescricao(tarefa.descricao || "");
          setDataConclusao(tarefa.dataConclusao || "");
          setPrioridade(tarefa.prioridade || "MEDIA");
          setStatus(tarefa.status === "FINALIZADA" ? "CONCLUIDA" : (tarefa.status || "PENDENTE"));
          setProjetoId(tarefa.projetoId ? String(tarefa.projetoId) : "");
        }
      } catch (e) { if (ativo) setErro(e.message); }
      finally { if (ativo) setCarregando(false); }
    }
    carregar();
    return () => { ativo = false; };
  }, [id]);

  const enviar = async (e) => {
    e.preventDefault(); setErro(""); setSalvando(true);
    const dados = {
      titulo: titulo.trim(), descricao: descricao.trim(),
      dataConclusao: dataConclusao || null, prioridade, status,
      projetoId: Number(projetoId),
    };
    try {
      if (id) await atualizarTarefa(id, dados);
      else await cadastrarTarefa(dados);
      navigate("/tarefas", { state: { mensagem: id ? "Tarefa atualizada com sucesso." : "Tarefa cadastrada com sucesso." } });
    } catch (e2) { setErro(e2.message); }
    finally { setSalvando(false); }
  };

  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="app-main">
        <section className="container page-wrap">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">Execução</p>
              <h1 className="page-title">{id ? "Editar tarefa" : "Nova tarefa"}</h1>
              <p className="page-subtitle">Ligue a tarefa a um projeto e defina prioridade, prazo e andamento.</p>
            </div>
            <Link className="btn btn-outline-primary" to="/tarefas">← Voltar para tarefas</Link>
          </div>

          <ErroPagina mensagem={erro} />
          {carregando ? <Carregando texto="Carregando tarefa..." /> : (
            <form className="surface-card form-card row g-3" onSubmit={enviar}>
              <h2 className="chart-title">Dados gerais</h2>
              <EntradaForm htmlFor="titulo" label="Título" placeholder="Digite o título da tarefa"
                state={titulo} setState={setTitulo} required classeColuna="col-12" />
              <div className="col-12">
                <label className="form-label" htmlFor="descricao">Descrição</label>
                <textarea id="descricao" className="form-control" rows="4" maxLength="500"
                  placeholder="Descreva o que precisa ser feito" value={descricao}
                  onChange={(e) => setDescricao(e.target.value)} />
                <div className="form-text">{descricao.length}/500 caracteres</div>
              </div>
              <h2 className="chart-title border-top pt-3">Planejamento</h2>
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="projeto">Projeto *</label>
                <select id="projeto" className="form-select" value={projetoId}
                  onChange={(e) => setProjetoId(e.target.value)} required>
                  <option value="" disabled>Escolha um projeto...</option>
                  {projetos.map((projeto) => (
                    <option value={projeto.id} key={projeto.id}>{projeto.nome}</option>
                  ))}
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
                {projetos.length === 0 && <div className="form-text">Cadastre um projeto antes de criar a tarefa.</div>}
              </div>
              <EntradaForm htmlFor="dataConclusao" label="Data de conclusão" type="date"
                state={dataConclusao} setState={setDataConclusao} />
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="prioridade">Prioridade *</label>
                <select id="prioridade" className="form-select" value={prioridade}
                  onChange={(e) => setPrioridade(e.target.value)} required>
                  <option value="BAIXA">Baixa</option>
                  <option value="MEDIA">Média</option>
                  <option value="ALTA">Alta</option>
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
              </div>
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="status">Status *</label>
                <select id="status" className="form-select" value={status}
                  onChange={(e) => setStatus(e.target.value)} required>
                  <option value="PENDENTE">Pendente</option>
                  <option value="FAZENDO">Em andamento</option>
                  <option value="CONCLUIDA">Concluída</option>
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
              </div>
              <div className="col-12 form-actions">
                <button type="submit" className="btn btn-primary" disabled={salvando || projetos.length === 0}>
                  {salvando ? "Salvando..." : id ? "Salvar alterações" : "Cadastrar tarefa"}
                </button>
                <Link className="btn btn-outline-secondary" to="/tarefas">Cancelar</Link>
              </div>
            </form>
          )}
        </section>
      </main>
      <Rodape />
    </>
  );
}
export default TarefaForm;
