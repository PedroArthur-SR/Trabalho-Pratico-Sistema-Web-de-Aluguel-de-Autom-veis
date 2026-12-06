function CampoTexto({ rotulo, nome, valor, onChange, tipo = 'text', ...resto }) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      <input type={tipo} name={nome} value={valor} onChange={onChange} {...resto} />
    </label>
  );
}

export default CampoTexto;