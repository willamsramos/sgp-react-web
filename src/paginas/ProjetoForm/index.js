import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import EntradaForm from "../../componentes/EntradaForm";
import { Carregando, ErroPagina } from "../../componentes/EstadoPagina";
import { listarUsuarios } from "../../servicos/usuarios";
import { atualizarProjeto, buscarProjetoPeloId, cadastrarProjeto } from "../../servicos/projetos";

function ProjetoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataConclusao, setDataConclusao] = useState("");
  const [status, setStatus] = useState("ATIVO");
  const [responsavelId, setResponsavelId] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const [listaUsuarios, projeto] = await Promise.all([
          listarUsuarios(), id ? buscarProjetoPeloId(id) : Promise.resolve(null),
        ]);
        if (!ativo) return;
        setUsuarios(listaUsuarios);
        if (projeto) {
          setNome(projeto.nome || ""); setDescricao(projeto.descricao || "");
          setDataInicio(projeto.dataInicio || ""); setDataConclusao(projeto.dataConclusao || "");
          setStatus(projeto.status || "ATIVO");
          setResponsavelId(projeto.responsavel?.id ? String(projeto.responsavel.id) : "");
        }
      } catch (e) { if (ativo) setErro(e.message); }
      finally { if (ativo) setCarregando(false); }
    }
    carregar();
    return () => { ativo = false; };
  }, [id]);

  const enviar = async (e) => {
    e.preventDefault(); setErro("");
    if (dataConclusao && dataInicio && dataConclusao < dataInicio) {
      setErro("A data de conclusão não pode ser anterior à data de início.");
      return;
    }
    setSalvando(true);
    const dados = {
      nome: nome.trim(), descricao: descricao.trim(), dataInicio,
      dataConclusao: dataConclusao || null, status,
      responsavelId: Number(responsavelId),
    };
    try {
      if (id) await atualizarProjeto(id, dados);
      else await cadastrarProjeto(dados);
      navigate("/projetos", { state: { mensagem: id ? "Projeto atualizado com sucesso." : "Projeto cadastrado com sucesso." } });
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
              <p className="page-eyebrow">Gestão</p>
              <h1 className="page-title">{id ? "Editar projeto" : "Novo projeto"}</h1>
              <p className="page-subtitle">Defina objetivo, prazo, situação e quem responde pelo projeto.</p>
            </div>
            <Link className="btn btn-outline-primary" to="/projetos">← Voltar para projetos</Link>
          </div>

          <ErroPagina mensagem={erro} />
          {carregando ? <Carregando texto="Carregando projeto..." /> : (
            <form className="surface-card form-card row g-3" onSubmit={enviar}>
              <h2 className="chart-title">Dados gerais</h2>
              <EntradaForm htmlFor="nome" label="Nome do projeto" placeholder="Digite o nome do projeto"
                state={nome} setState={setNome} required classeColuna="col-12" />
              <div className="col-12">
                <label className="form-label" htmlFor="descricao">Descrição</label>
                <textarea id="descricao" className="form-control" rows="4" maxLength="500"
                  placeholder="Descreva o objetivo do projeto" value={descricao}
                  onChange={(e) => setDescricao(e.target.value)} />
                <div className="form-text">{descricao.length}/500 caracteres</div>
              </div>
              <h2 className="chart-title border-top pt-3">Período e responsável</h2>
              <EntradaForm htmlFor="dataInicio" label="Data de início" type="date"
                state={dataInicio} setState={setDataInicio} required />
              <EntradaForm htmlFor="dataConclusao" label="Data de conclusão" type="date"
                state={dataConclusao} setState={setDataConclusao} min={dataInicio || undefined} />
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="status">Status *</label>
                <select id="status" className="form-select" value={status}
                  onChange={(e) => setStatus(e.target.value)} required>
                  <option value="ATIVO">Ativo</option>
                  <option value="CONCLUIDO">Concluído</option>
                  <option value="CANCELADO">Cancelado</option>
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
              </div>
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="responsavel">Responsável *</label>
                <select id="responsavel" className="form-select" value={responsavelId}
                  onChange={(e) => setResponsavelId(e.target.value)} required>
                  <option value="" disabled>Escolha uma pessoa...</option>
                  {usuarios.map((usuario) => (
                    <option value={usuario.id} key={usuario.id}>{usuario.nome}</option>
                  ))}
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
                {usuarios.length === 0 && <div className="form-text">Cadastre um usuário antes de criar o projeto.</div>}
              </div>
              <div className="col-12 form-actions">
                <button type="submit" className="btn btn-primary" disabled={salvando || usuarios.length === 0}>
                  {salvando ? "Salvando..." : id ? "Salvar alterações" : "Cadastrar projeto"}
                </button>
                <Link className="btn btn-outline-secondary" to="/projetos">Cancelar</Link>
              </div>
            </form>
          )}
        </section>
      </main>
      <Rodape />
    </>
  );
}
export default ProjetoForm;
