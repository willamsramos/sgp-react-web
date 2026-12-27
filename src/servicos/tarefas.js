import { api, extrairLista, extrairMensagemErro } from "./api";

export async function listarTarefas(setTarefas) {
  try {
    const resposta = await api.get("/tarefas", { params: { size: 100 } });
    const lista = extrairLista(resposta.data);
    setTarefas?.(lista);
    return lista;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao listar tarefas."));
  }
}

export async function buscarTarefaPeloId(idTarefa) {
  try {
    const resposta = await api.get(`/tarefas/${idTarefa}`);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao buscar tarefa."));
  }
}

export async function cadastrarTarefa(dadosTarefa) {
  try {
    const resposta = await api.post("/tarefas", dadosTarefa);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao cadastrar tarefa."));
  }
}

export async function atualizarTarefa(idTarefa, dadosTarefa) {
  try {
    const resposta = await api.put(`/tarefas/${idTarefa}`, dadosTarefa);
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao atualizar tarefa."));
  }
}

export async function excluirTarefaPeloId(idTarefa, setExibirModal) {
  try {
    await api.delete(`/tarefas/${idTarefa}`);
    setExibirModal?.(false);
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Erro ao excluir tarefa."));
  }
}
