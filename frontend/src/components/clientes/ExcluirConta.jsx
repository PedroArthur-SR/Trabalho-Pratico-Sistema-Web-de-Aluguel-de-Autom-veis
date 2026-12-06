function ExcluirConta({ onExcluir }) {
  function confirmar() {
    if (window.confirm('Tem certeza? Sua conta será excluída e não poderá ser recuperada.')) {
      onExcluir();
    }
  }

  return (
    <div className="zona-perigo">
      <h3>Excluir conta</h3>
      <p>Essa ação encerra o seu cadastro.</p>
      <button className="btn btn-perigo" onClick={confirmar}>
        Excluir minha conta
      </button>
    </div>
  );
}

export default ExcluirConta;