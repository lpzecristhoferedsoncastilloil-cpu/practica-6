import React from 'react';
import './App.css';
import Binaria from './components/binaria';
import resultbinario from './components/resultbinario';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>laboratorio de .tsx</h1>
      <Binaria />
    </div>
  );
}

export default App;
