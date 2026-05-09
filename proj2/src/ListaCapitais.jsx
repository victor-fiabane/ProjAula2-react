function ListaCapitais() {
  const previsoes = [
    { cidade: "São Paulo", min: 20, max: 29, condicao: "Ensolarado" },
    { cidade: "Rio de Janeiro", min: 22, max: 31, condicao: "Poucas nuvens" },
    { cidade: "Brasília", min: 18, max: 26, condicao: "Seco" },
    { cidade: "Porto Alegre", min: 13, max: 19, condicao: "Tempestade" },
    { cidade: "Curitiba", min: 16, max: 22, condicao: "Chuva" },
    { cidade: "Manaus", min: 24, max: 30, condicao: "Pancadas de chuva" }
  ];

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: 'center' }}>Previsão nas Capitais (08/05)</h2>
      <table style={styles.table}>
        <thead>
          <tr style={styles.header}>
            <th>Cidade</th>
            <th>Min</th>
            <th>Max</th>
            <th>Condição</th>
          </tr>
        </thead>
        <tbody>
          {previsoes.map((cap, index) => (
            <tr key={index} style={index % 2 === 0 ? styles.rowEven : {}}>
              <td>{cap.cidade}</td>
              <td style={{ color: 'blue' }}>{cap.min}°C</td>
              <td style={{ color: 'red' }}>{cap.max}°C</td>
              <td>{cap.condicao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '500px', margin: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  header: { borderBottom: '2px solid #333', textAlign: 'left' },
  rowEven: { backgroundColor: '#f2f2f2' }
};

export default ListaCapitais;