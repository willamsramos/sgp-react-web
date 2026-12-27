import { api, extrairLista, extrairMensagemErro } from "./api";

export async function listarProjetos(setProjetos) {
  try {
    const resposta = await api.get("/projetos", { params: { size: 100 } });
    const lista = extrairLista(resposta.data);
    setProjetos?.(lista);
    return lista;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao listar projetos."));
  }
}

export async function buscarProjetoPeloId(idProjeto) {
  try {
    const resposta = await api.get(`/projetos/${idProjeto}`);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao buscar projeto."));
  }
}

export async function cadastrarProjeto(dadosProjeto) {
  try {
    const resposta = await api.post("/projetos", dadosProjeto);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao cadastrar projeto."));
  }
}

export async function atualizarProjeto(idProjeto, dadosProjeto) {
  try {
    const resposta = await api.put(`/projetos/${idProjeto}`, dadosProjeto);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao atualizar projeto."));
  }
}

export async function excluirProjetoPeloId(idProjeto, setExibirModal) {
  try {
    await api.delete(`/projetos/${idProjeto}`);
    setExibirModal?.(false);
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao excluir projeto."));
  }
}
