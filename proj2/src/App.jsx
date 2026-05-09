import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Rodape from './Rodape'
import ListaCapiais from './ListaCapitais'

function App() {
  return (
    <div>
      <h1>Painel do Clima</h1>
      <div style={{ padding: '20px' }}>
      <h1>Temperatura</h1>
      <ListaCapiais />
    </div>
      
      <Rodape />
    </div>
  );
}

export default App
