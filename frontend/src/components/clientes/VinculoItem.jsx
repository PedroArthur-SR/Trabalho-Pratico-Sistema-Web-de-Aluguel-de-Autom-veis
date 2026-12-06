import CampoTexto from '../common/CampoTexto';

function VinculoItem({ vinculo, indice, onAlterar, onRemover }) {
  return (
    <div className="vinculo-item">
      <CampoTexto
        rotulo="Entidade empregadora"
        nome="entidadeEmpregadora"
        valor={vinculo.entidadeEmpregadora}
        onChange={(e) => onAlterar(indice, 'entidadeEmpregadora', e.target.value)}
        required
      />
      <CampoTexto
        rotulo="Rendimento (R$)"
        nome="rendimento"
        tipo="number"
        min="0"
        step="0.01"
        valor={vinculo.rendimento}
        onChange={(e) => onAlterar(indice, 'rendimento', e.target.value)}
        required
      />
      <button type="button" className="btn btn-perigo" onClick={() => onRemover(indice)}>
        Remover
      </button>
    </div>
  );
}

export default VinculoItem;