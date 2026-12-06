function Mensagem({ tipo, texto }) {
  if (!texto) return null;
  return <p className={`mensagem mensagem-${tipo}`}>{texto}</p>;
}

export default Mensagem;