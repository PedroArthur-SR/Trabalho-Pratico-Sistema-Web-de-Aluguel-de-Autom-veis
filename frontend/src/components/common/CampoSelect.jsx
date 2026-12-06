function CampoSelect({ rotulo, nome, valor, onChange, opcoes, ...resto }) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      <select name={nome} value={valor} onChange={onChange} {...resto}>
        <option value="">Selecione...</option>
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CampoSelect;