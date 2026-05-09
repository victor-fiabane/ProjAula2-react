function Rodape() {
  const ano = new Date().getFullYear();

  return (
    <footer style={{ marginTop: '20px', color: 'gray' }}>
      <hr />
      <p>© {ano}</p>
    </footer>
  );
}

export default Rodape;