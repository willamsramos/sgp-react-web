import { Icone } from "../Interface";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../imagens/sgp_logo_horizontal.png";
import { encerrarSessao } from "../../servicos/auth";
import "./cabecalho.css";

const itens = [
  { rotulo: "Dashboard", caminho: "/dashboard" },
  { rotulo: "Usuários", caminho: "/usuarios" },
  { rotulo: "Projetos", caminho: "/projetos" },
  { rotulo: "Tarefas", caminho: "/tarefas" },
];

function Cabecalho() {
  const navigate = useNavigate();

  const [escuro, setEscuro] = useState(document.documentElement.dataset.bsTheme === "dark");
  function alternarTema() {
    const tema = escuro ? "light" : "dark";
    document.documentElement.dataset.bsTheme = tema;
    localStorage.setItem("sgp-tema", tema);
    window.dispatchEvent(new Event("sgp-tema"));
    setEscuro(!escuro);
  }

  const logout = () => {
    encerrarSessao();
    navigate("/", { replace: true });
  };

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <nav className="navbar navbar-expand-lg sgp-navbar" aria-label="Navegação principal">
        <div className="container">
          <Link className="navbar-brand sgp-brand" to="/dashboard" aria-label="SGP — ir para o dashboard">
            <img src={logo} alt="SGP — Sistema de Gestão de Projetos" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu-principal"
            aria-controls="menu-principal"
            aria-expanded="false"
            aria-label="Abrir ou fechar o menu"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="menu-principal">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {itens.map((item) => (
                <li className="nav-item" key={item.caminho}>
                  <NavLink
                    className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                    to={item.caminho}
                  >
                    {item.rotulo}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button type="button" className="btn text-white me-2" onClick={alternarTema}>
              <Icone nome={escuro ? "Sol" : "Lua"} /> {escuro ? "Modo claro" : "Modo escuro"}
            </button>
            <button className="btn btn-logout" type="button" onClick={logout}>
              Sair
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Cabecalho;
