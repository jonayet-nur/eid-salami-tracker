import EidSalami from './EidSalami';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B3528',
      display: 'flex',
      justifyContent: 'center',
    }}>
      <div style={{ width: '100%', maxWidth: '560px' }}>
        <EidSalami />
      </div>
    </div>
  );
}

export default App;
