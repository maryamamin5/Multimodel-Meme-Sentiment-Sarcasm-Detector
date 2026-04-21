export function Auth() {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Meme Analyzer</h1>
      <button onClick={() => window.location.reload()}>Continue without login</button>
    </div>
  );
}