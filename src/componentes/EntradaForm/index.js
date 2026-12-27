function EntradaForm({
  htmlFor,
  label,
  type = "text",
  placeholder = "",
  state,
  setState,
  required = false,
  autoComplete,
  ajuda,
  erro,
  classeColuna = "col-md-6 col-12",
  min,
  max,
}) {
  const ajudaId = ajuda ? `${htmlFor}-ajuda` : undefined;
  const erroId = erro ? `${htmlFor}-erro` : undefined;

  return (
    <div className={classeColuna}>
      <label className="form-label" htmlFor={htmlFor}>
        {label}{required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        type={type}
        className={`form-control${erro ? " is-invalid" : ""}`}
        id={htmlFor}
        name={htmlFor}
        placeholder={placeholder}
        value={state ?? ""}
        onChange={(e) => setState(e.target.value)}
        required={required}
        autoComplete={autoComplete}
        min={min}
        max={max}
        aria-invalid={erro ? "true" : undefined}
        aria-describedby={[ajudaId, erroId].filter(Boolean).join(" ") || undefined}
      />
      {ajuda && <div className="form-text" id={ajudaId}>{ajuda}</div>}
      {!erro && <div className="invalid-feedback">{type === "email" ? "Informe um e-mail válido." : min ? "Confira o valor mínimo permitido." : "Preencha este campo corretamente."}</div>}
      {erro && <div className="invalid-feedback d-block" id={erroId}>{erro}</div>}
    </div>
  );
}

export default EntradaForm;
