import { Link } from "react-router-dom";
import miniatura from "../../imagens/treina_recife_miniatura.png";
import "./rodape.css";

function Rodape() {
  return (
    <footer className="sgp-footer">
      <div className="container sgp-footer-inner">
        <p className="mb-0">
          <strong>SGP</strong> · Sistema de Gestão de Projetos · Treina Recife © {new Date().getFullYear()}
        </p>
        <img src={miniatura} alt="Treina Recife" />
        <nav aria-label="Links do rodapé">
          <ul className="nav">
            <li className="nav-item"><Link className="nav-link px-2" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link px-2" to="/usuarios">Usuários</Link></li>
            <li className="nav-item"><Link className="nav-link px-2" to="/projetos">Projetos</Link></li>
            <li className="nav-item"><Link className="nav-link px-2" to="/tarefas">Tarefas</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Rodape;
