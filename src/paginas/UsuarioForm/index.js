import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import EntradaForm from "../../componentes/EntradaForm";
import { Carregando, ErroPagina } from "../../componentes/EstadoPagina";
import { atualizarUsuario, buscarUsuarioPeloId, cadastrarUsuario } from "../../servicos/usuarios";

function UsuarioForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [status, setStatus] = useState("ATIVO");
  const [carregando, setCarregando] = useState(Boolean(id));
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!id) return;
    let ativo = true;
    buscarUsuarioPeloId(id)
      .then((usuario) => {
        if (!ativo) return;
        setNome(usuario.nome || ""); setCpf(usuario.cpf || "");
        setEmail(usuario.email || ""); setDataNascimento(usuario.dataNascimento || "");
        setStatus(usuario.status || "ATIVO"); setSenha("");
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false));
    return () => { ativo = false; };
  }, [id]);

  const enviar = async (e) => {
    e.preventDefault(); setErro(""); setSalvando(true);
    const dados = { nome: nome.trim(), cpf: cpf.trim(), email: email.trim(), dataNascimento, status };
    if (senha) dados.senha = senha;
    try {
      if (id) await atualizarUsuario(id, dados);
      else await cadastrarUsuario(dados);
      navigate("/usuarios", { state: { mensagem: id ? "Usuário atualizado com sucesso." : "Usuário cadastrado com sucesso." } });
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
              <p className="page-eyebrow">Equipe</p>
              <h1 className="page-title">{id ? "Editar usuário" : "Novo usuário"}</h1>
              <p className="page-subtitle">Preencha os dados de acesso e a situação do usuário no sistema.</p>
            </div>
            <Link className="btn btn-outline-primary" to="/usuarios">← Voltar para usuários</Link>
          </div>

          <ErroPagina mensagem={erro} />
          {carregando ? <Carregando texto="Carregando usuário..." /> : (
            <form className="surface-card form-card row g-3" onSubmit={enviar}>
              <h2 className="chart-title">Dados gerais</h2>
              <EntradaForm htmlFor="nome" label="Nome completo" placeholder="Digite o nome completo"
                state={nome} setState={setNome} required autoComplete="name" />
              <EntradaForm htmlFor="cpf" label="CPF" placeholder="000.000.000-00"
                state={cpf} setState={setCpf} required autoComplete="off" />
              <h2 className="chart-title border-top pt-3">Acesso e contato</h2>
              <EntradaForm htmlFor="email" label="E-mail" type="email" placeholder="voce@empresa.com.br"
                state={email} setState={setEmail} required autoComplete="email" />
              <EntradaForm htmlFor="senha" label={id ? "Nova senha" : "Senha"} type="password"
                placeholder={id ? "Deixe em branco para manter" : "Mínimo de 6 caracteres"}
                state={senha} setState={setSenha} required={!id}
                autoComplete={id ? "new-password" : "new-password"}
                ajuda={id ? "A API não devolve a senha atual. Preencha só se quiser trocar." : undefined} />
              <EntradaForm htmlFor="data-nascimento" label="Data de nascimento" type="date"
                state={dataNascimento} setState={setDataNascimento} required autoComplete="bday" />
              <div className="col-md-6 col-12">
                <label className="form-label" htmlFor="status">Status *</label>
                <select id="status" className="form-select" value={status}
                  onChange={(e) => setStatus(e.target.value)} required>
                  <option value="ATIVO">Ativo</option>
                  <option value="INATIVO">Inativo</option>
                  <option value="BLOQUEADO">Bloqueado</option>
                </select>
                <div className="invalid-feedback">Selecione uma opção.</div>
              </div>
              <div className="col-12 form-actions">
                <button type="submit" className="btn btn-primary" disabled={salvando}>
                  {salvando ? "Salvando..." : id ? "Salvar alterações" : "Cadastrar usuário"}
                </button>
                <Link className="btn btn-outline-secondary" to="/usuarios">Cancelar</Link>
              </div>
            </form>
          )}
        </section>
      </main>
      <Rodape />
    </>
  );
}
export default UsuarioForm;
