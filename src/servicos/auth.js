import { api, extrairMensagemErro, limparTokens } from "./api";

export function encerrarSessao() {
  limparTokens();
}

export async function autenticarUsuario(email, senha, marcado, navigate) {
  try {
    const resposta = await api.post("/auth/login", { email, senha });
    const armazenamento = marcado ? localStorage : sessionStorage;
    const outroArmazenamento = marcado ? sessionStorage : localStorage;

    outroArmazenamento.removeItem("accessToken");
    outroArmazenamento.removeItem("refreshToken");
    armazenamento.setItem("accessToken", resposta.data.accessToken);
    if (resposta.data.refreshToken) {
      armazenamento.setItem("refreshToken", resposta.data.refreshToken);
    }
    navigate("/dashboard", { replace: true });
    return resposta.data;
  } catch (erro) {
    throw new Error(extrairMensagemErro(erro, "Não foi possível autenticar. Confira e-mail e senha."));
  }
}
