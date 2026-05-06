import { useState } from 'react';
import './App.css';
import EstudiantesList from './EstudiantesList';
import SolicitudesList from './SolicitudesList';
import DocumentosList from './DocumentosList';

function App() {
  const [pestañaActiva, setPestañaActiva] = useState('estudiantes');

  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 CRM Estudiantes</h1>
        <p>Sistema de gestión académica</p>
      </header>

      <nav className="pestanas-nav">
        <button 
          className={pestañaActiva === 'estudiantes' ? 'activa' : ''} 
          onClick={() => setPestañaActiva('estudiantes')}
        >
          👥 Estudiantes
        </button>
        <button 
          className={pestañaActiva === 'solicitudes' ? 'activa' : ''} 
          onClick={() => setPestañaActiva('solicitudes')}
        >
          📋 Solicitudes
        </button>
        <button 
          className={pestañaActiva === 'documentos' ? 'activa' : ''} 
          onClick={() => setPestañaActiva('documentos')}
        >
          📎 Documentos
        </button>
      </nav>

      {pestañaActiva === 'estudiantes' && <EstudiantesList />}
      {pestañaActiva === 'solicitudes' && <SolicitudesList />}
      {pestañaActiva === 'documentos' && <DocumentosList />}
    </div>
  );
}

export default App;