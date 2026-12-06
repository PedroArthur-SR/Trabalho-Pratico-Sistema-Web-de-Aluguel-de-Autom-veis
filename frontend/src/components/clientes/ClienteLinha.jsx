function ClienteLinha({ cliente }) {
  const renda = cliente.vinculos.reduce((soma, v) => soma + v.rendimento, 0);

  return (
    <tr>
      <td>{cliente.nome}</td>
      <td>{cliente.cpf}</td>
      <td>{cliente.profissao}</td>
      <td>{cliente.vinculos.length}</td>
      <td>R$ {renda.toFixed(2)}</td>
    </tr>
  );
}

export default ClienteLinha;