import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Login from "./paginas/Login";
import Pagina404 from "./paginas/Pagina404";
import Usuarios from "./paginas/Usuarios";
import Projetos from "./paginas/Projetos";
import Tarefas from "./paginas/Tarefas";
import UsuarioForm from "./paginas/UsuarioForm";
import ProjetoForm from "./paginas/ProjetoForm";
import TarefaForm from "./paginas/TarefaForm";
import Dashboard from "./paginas/Dashboard";
import "./App.css";

function RotaProtegida({ children }) {
  const location = useLocation();
  const token = localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
  if (!token) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  return <div className="app-shell">{children}</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<Login />} />
        <Route path="/dashboard" element={<RotaProtegida><Dashboard /></RotaProtegida>} />
        <Route path="/usuarios" element={<RotaProtegida><Usuarios /></RotaProtegida>} />
        <Route path="/usuarios/novo" element={<RotaProtegida><UsuarioForm /></RotaProtegida>} />
        <Route path="/usuarios/:id" element={<RotaProtegida><UsuarioForm /></RotaProtegida>} />
        <Route path="/projetos" element={<RotaProtegida><Projetos /></RotaProtegida>} />
        <Route path="/projetos/novo" element={<RotaProtegida><ProjetoForm /></RotaProtegida>} />
        <Route path="/projetos/:id" element={<RotaProtegida><ProjetoForm /></RotaProtegida>} />
        <Route path="/tarefas" element={<RotaProtegida><Tarefas /></RotaProtegida>} />
        <Route path="/tarefas/nova" element={<RotaProtegida><TarefaForm /></RotaProtegida>} />
        <Route path="/tarefas/:id" element={<RotaProtegida><TarefaForm /></RotaProtegida>} />
        <Route path="*" element={<Pagina404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
