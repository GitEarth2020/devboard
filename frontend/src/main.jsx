import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '50px' }}>
      <h1>Devboard Frontend</h1>
      <p>Built with GitHub Actions and Docker!</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
