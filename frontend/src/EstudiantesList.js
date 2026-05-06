import { useState, useEffect } from 'react';
import EstudianteForm from './EstudianteForm';
import EstudianteDetalle from './EstudianteDetalle';

function EstudiantesList() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/estudiantes')
      .then(res => res.json())
      .then(data => {
        setEstudiantes(data.data);
        setCargando(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setCargando(false);
      });
  }, []);

  const agregarEstudiante = (nuevo) => {
    setEstudiantes([nuevo, ...estudiantes]);
    setMostrarForm(false);
  };

  if (cargando) return <p>Cargando estudiantes...</p>;

  if (estudianteSeleccionado) {
    return (
      <EstudianteDetalle 
        estudianteId={estudianteSeleccionado} 
        onVolver={() => setEstudianteSeleccionado(null)} 
      />
    );
  }

  return (
    <div className="estudiantes-container">
      <div className="estudiantes-header">
        <h2>📋 Lista de Estudiantes</h2>
        <button className="btn-nuevo" onClick={() => setMostrarForm(true)}>
          ➕ Nuevo Estudiante
        </button>
      </div>
      
      {mostrarForm && (
        <EstudianteForm 
          onGuardar={agregarEstudiante} 
          onCancelar={() => setMostrarForm(false)} 
        />
      )}
      
      <table className="tabla-estudiantes">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Documento</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map(est => (
            <tr key={est.id} onClick={() => setEstudianteSeleccionado(est.id)} className="fila-clickeable">
              <td>{est.nombreCompleto}</td>
              <td>{est.email}</td>
              <td>{est.telefono || '-'}</td>
              <td>{est.tipoDocumento} {est.numeroDocumento}</td>
              <td>
                <span className={`estado ${est.estado === 'Activo' ? 'activo' : 'inactivo'}`}>
                  {est.estado}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {estudiantes.length === 0 && (
        <p className="sin-datos">No hay estudiantes registrados aún.</p>
      )}
    </div>
  );
}

export default EstudiantesList;