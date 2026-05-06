import { useState, useEffect } from 'react';

function SolicitudesList() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/solicitudes')
      .then(res => res.json())
      .then(data => {
        setSolicitudes(data.data);
        setCargando(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando solicitudes...</p>;

  return (
    <div className="estudiantes-container">
      <h2>📋 Solicitudes</h2>
      <table className="tabla-estudiantes">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Estudiante</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {solicitudes.map(sol => (
            <tr key={sol.id}>
              <td>{sol.tipoSolicitud}</td>
              <td>{sol.estudiante?.nombreCompleto || 'N/A'}</td>
              <td>{sol.descripcion || '-'}</td>
              <td>
                <span className={`estado ${sol.estado === 'Aprobada' ? 'activo' : sol.estado === 'Rechazada' ? 'inactivo' : 'pendiente'}`}>
                  {sol.estado}
                </span>
              </td>
              <td>{new Date(sol.fechaCreacion).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {solicitudes.length === 0 && <p className="sin-datos">No hay solicitudes.</p>}
    </div>
  );
}

export default SolicitudesList;