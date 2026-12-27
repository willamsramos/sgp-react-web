import { api, extrairLista, extrairMensagemErro } from "./api";

export async function listarUsuarios(setUsuarios) {
  try {
    const resposta = await api.get("/usuarios", { params: { size: 100 } });
    const lista = extrairLista(resposta.data);
    setUsuarios?.(lista);
    return lista;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao listar usuários."));
  }
}

export async function cadastrarUsuario(dadosUsuario) {
  try {
    const resposta = await api.post("/usuarios", dadosUsuario);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao cadastrar usuário."));
  }
}

export async function atualizarUsuario(idUsuario, dadosUsuario) {
  try {
    const resposta = await api.put(`/usuarios/${idUsuario}`, dadosUsuario);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao atualizar usuário."));
  }
}

export async function buscarUsuarioPeloId(idUsuario, setNome, setCpf, setEmail, setSenha, setDataNascimento, setStatus) {
  try {
    const resposta = await api.get(`/usuarios/${idUsuario}`);
    const usuario = resposta.data;
    if (typeof setNome === "function") {
      setNome(usuario?.nome || "");
      setCpf?.(usuario?.cpf || "");
      setEmail?.(usuario?.email || "");
      setSenha?.("");
      setDataNascimento?.(usuario?.dataNascimento || "");
      setStatus?.(usuario?.status || "");
    }
    return usuario;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao buscar usuário."));
  }
}

export async function excluirUsuarioPeloId(idUsuario, setExibirModal) {
  try {
    await api.delete(`/usuarios/${idUsuario}`);
    setExibirModal?.(false);
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao excluir usuário."));
  }
}
