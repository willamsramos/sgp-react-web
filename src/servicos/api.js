import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:8000/api/`;

export const api = axios.create({ baseURL });

export function extrairLista(dados) {
  if (Array.isArray(dados)) return dados;
  if (Array.isArray(dados?.content)) return dados.content;
  return [];
}

export function extrairMensagemErro(erro, mensagemPadrao = "Algo não saiu como esperado. Tente novamente.") {
  const dados = erro?.response?.data;
  if (typeof dados === "string" && dados.trim()) return dados;
  if (dados?.mensagem) return dados.mensagem;
  if (dados?.message) return dados.message;
  if (dados?.erros && typeof dados.erros === "object") {
    const mensagens = Object.values(dados.erros).filter(Boolean);
    if (mensagens.length) return mensagens.join(" ");
  }
  if (erro?.response?.status === 401) return "Sua sessão expirou. Entre novamente para continuar.";
  if (erro?.response?.status === 403) return "Você não tem permissão para fazer esta ação.";
  if (!erro?.response) return "Não foi possível falar com a API. Confira se o back-end está rodando.";
  return mensagemPadrao;
}

function obterToken(chave) {
  return localStorage.getItem(chave) || sessionStorage.getItem(chave);
}

function salvarAccessToken(token) {
  if (localStorage.getItem("refreshToken")) localStorage.setItem("accessToken", token);
  else sessionStorage.setItem("accessToken", token);
}

export function limparTokens() {
  ["accessToken", "refreshToken"].forEach((chave) => {
    localStorage.removeItem(chave);
    sessionStorage.removeItem(chave);
  });
}

api.interceptors.request.use((config) => {
  const token = obterToken("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let renovandoToken = null;

api.interceptors.response.use(
  (resposta) => resposta,
  async (erro) => {
    const requisicaoOriginal = erro.config;
    const url = requisicaoOriginal?.url || "";
    const ehLoginOuRefresh = url.includes("/auth/login") || url.includes("/auth/refresh");

    if (erro.response?.status !== 401 || !requisicaoOriginal || requisicaoOriginal._tentouRefresh || ehLoginOuRefresh) {
      return Promise.reject(erro);
    }

    const refreshToken = obterToken("refreshToken");
    if (!refreshToken) {
      limparTokens();
      if (window.location.pathname !== "/") window.location.assign("/");
      return Promise.reject(erro);
    }

    requisicaoOriginal._tentouRefresh = true;

    try {
      if (!renovandoToken) {
        renovandoToken = axios.post(`${baseURL.replace(/\/$/, "")}/auth/refresh`, null, {
          headers: { Authorization: `Bearer ${refreshToken}` },
        }).finally(() => { renovandoToken = null; });
      }
      const resposta = await renovandoToken;
      const novoAccessToken = resposta.data?.accessToken;
      if (!novoAccessToken) throw new Error("Refresh sem access token");
      salvarAccessToken(novoAccessToken);
      requisicaoOriginal.headers.Authorization = `Bearer ${novoAccessToken}`;
      return api(requisicaoOriginal);
    } catch (erroRefresh) {
      limparTokens();
      if (window.location.pathname !== "/") window.location.assign("/");
      return Promise.reject(erroRefresh);
    }
  }
);
