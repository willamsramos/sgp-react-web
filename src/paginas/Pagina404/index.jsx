import { Link } from "react-router-dom";
import Cabecalho from "../../componentes/Cabecalho";
import Rodape from "../../componentes/Rodape";
import robo from "../../imagens/robo_404.png";

function Pagina404() {
  const autenticado = Boolean(localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken"));
  const conteudo = (
    <main id="conteudo" className="app-main">
      <section className="container page-wrap text-center">
        <div className="surface-card p-4 p-md-5">
          <p className="page-eyebrow">Erro 404</p>
          <h1 className="page-title">Esta página não existe</h1>
          <p className="page-subtitle mx-auto">
            O endereço pode ter sido digitado errado ou a página foi movida.
          </p>
          <img
            src={robo} alt="Robô ilustrando uma página não encontrada"
            className="img-fluid my-4" style={{ maxWidth: "340px" }}
          />
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link className="btn btn-primary" to={autenticado ? "/dashboard" : "/"}>
              {autenticado ? "Voltar ao dashboard" : "Ir para o login"}
            </Link>
            {autenticado && <Link className="btn btn-outline-primary" to="/projetos">Ver projetos</Link>}
          </div>
        </div>
      </section>
    </main>
  );

  if (!autenticado) return conteudo;
  return <><Cabecalho />{conteudo}<Rodape /></>;
}

export default Pagina404;
