import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../imagens/sgp_logo_vertical.png";
import { autenticarUsuario } from "../../servicos/auth";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [marcado, setMarcado] = useState(true);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [entrando, setEntrando] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken") || localStorage.getItem("accessToken");
    if (token) navigate("/dashboard", { replace: true });
  }, [navigate]);

  const executarLogin = async (e) => {
    e.preventDefault();
    setErro("");
    if (!email.trim() || !senha) {
      setErro("Preencha e-mail e senha para continuar.");
      return;
    }
    setEntrando(true);
    try {
      await autenticarUsuario(email.trim(), senha, marcado, navigate);
    } catch (erroLogin) {
      setErro(erroLogin.message);
    } finally {
      setEntrando(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-titulo">
        <img className="login-logo" src={logo} alt="SGP — Sistema de Gestão de Projetos" />
        <h1 className="login-title" id="login-titulo">Bem-vindo de volta</h1>
        <p className="login-subtitle">Entre para acompanhar usuários, projetos e tarefas.</p>

        {erro && <div className="alert alert-danger" role="alert">{erro}</div>}

        <form onSubmit={executarLogin} noValidate>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">E-mail</label>
            <input
              id="email" name="email" type="email" className="form-control"
              placeholder="voce@empresa.com.br" value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" required autoFocus
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="senha">Senha</label>
            <div className="password-wrap">
              <input
                id="senha" name="senha" type={mostrarSenha ? "text" : "password"}
                className="form-control" placeholder="Digite sua senha" value={senha}
                onChange={(e) => setSenha(e.target.value)}
                autoComplete="current-password" required
              />
              <button
                type="button" className="password-toggle"
                onClick={() => setMostrarSenha((valor) => !valor)}
                aria-pressed={mostrarSenha}
              >
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </div>

          <div className="form-check mb-4">
            <input
              className="form-check-input" type="checkbox" id="manter-conectado"
              checked={marcado} onChange={(e) => setMarcado(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="manter-conectado">Mantenha-me conectado</label>
          </div>

          <button type="submit" className="btn btn-accent login-submit" disabled={entrando}>
            {entrando ? "Entrando..." : "Acessar o SGP"}
          </button>
        </form>
        <p className="login-note">Acesso restrito a usuários cadastrados no sistema.</p>
      </section>
    </main>
  );
}

export default Login;
