import { useEffect, useRef } from "react";

function Modal({ titulo, texto, destaque, aviso, txtBtn01, onClickBtn01, txtBtn02, onClickBtn02 }) {
  const botaoCancelarRef = useRef(null);

  useEffect(() => {
    botaoCancelarRef.current?.focus();
    const fecharComEsc = (evento) => {
      if (evento.key === "Escape") onClickBtn02?.();
    };
    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [onClickBtn02]);

  return (
    <>
      <div className="modal-backdrop fade show sgp-modal-backdrop" aria-hidden="true" />
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" aria-describedby="modal-texto">
        <div className="modal-dialog modal-dialog-centered sgp-modal-dialog">
          <div className="modal-content sgp-modal">
            <button type="button" className="btn-close sgp-modal-fechar" aria-label="Fechar" onClick={onClickBtn02} />
            <div className="sgp-modal-icone" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
            </div>
            <h2 className="sgp-modal-titulo" id="modal-titulo">{titulo}</h2>
            <p className="sgp-modal-texto" id="modal-texto">
              {texto}
              {destaque && <> <strong>{destaque}</strong></>}
            </p>
            {aviso && (
              <div className="sgp-modal-aviso" role="note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                  <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                </svg>
                <span>{aviso}</span>
              </div>
            )}
            <div className="sgp-modal-acoes">
              <button ref={botaoCancelarRef} type="button" className="btn btn-outline-primary" onClick={onClickBtn02}>
                {txtBtn02}
              </button>
              <button type="button" className="btn sgp-btn-excluir" onClick={onClickBtn01}>
                {txtBtn01}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Modal;
