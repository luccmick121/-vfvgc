import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('/api')
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <h1>Full-Stack Monorepo</h1>
      <div className="card">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <p>{message || 'No message from backend'}</p>
        )}
      </div>
      <p className="info">
        Edit <code>src/App.tsx</code> or <code>backend/src/index.ts</code> and save to test HMR
      </p>
    </div>
  );
}

export default App;
