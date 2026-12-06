import ClienteLinha from './ClienteLinha';

function ClienteTabela({ clientes }) {
  if (clientes.length === 0) return <p>Nenhum cliente cadastrado.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>CPF</th>
          <th>Profissão</th>
          <th>Vínculos</th>
          <th>Renda total</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((c) => (
          <ClienteLinha key={c._id} cliente={c} />
        ))}
      </tbody>
    </table>
  );
}

export default ClienteTabela;