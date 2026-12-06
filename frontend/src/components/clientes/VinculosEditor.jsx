import VinculoItem from './VinculoItem';

const MAX_VINCULOS = 3;

function VinculosEditor({ vinculos, onAdicionar, onAlterar, onRemover }) {
  const limiteAtingido = vinculos.length >= MAX_VINCULOS;

  return (
    <fieldset className="vinculos">
      <legend>
        Vínculos empregatícios ({vinculos.length}/{MAX_VINCULOS})
      </legend>

      {vinculos.map((v, i) => (
        <VinculoItem key={i} vinculo={v} indice={i} onAlterar={onAlterar} onRemover={onRemover} />
      ))}

      <button type="button" className="btn btn-secundario" onClick={onAdicionar} disabled={limiteAtingido}>
        Adicionar vínculo
      </button>
      {limiteAtingido && <small>Limite de {MAX_VINCULOS} vínculos atingido.</small>}
    </fieldset>
  );
}

export default VinculosEditor;