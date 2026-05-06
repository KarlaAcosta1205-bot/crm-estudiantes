import { useState, useEffect } from 'react';

function EstudianteDetalle({ estudianteId, onVolver }) {
  const [estudiante, setEstudiante] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3001/api/estudiantes/${estudianteId}`)
      .then(res => res.json())
      .then(data => {
        setEstudiante(data.data);
        setCargando(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setCargando(false);
      });
  }, [estudianteId]);

  if (cargando) return <div className="detalle-container"><p>Cargando...</p></div>;
  if (!estudiante) return <div className="detalle-container"><p>No encontrado</p></div>;

  return (
    <div className="detalle-container">
      <button className="btn-volver" onClick={onVolver}>← Volver a la lista</button>
      
      <div className="detalle-header">
        <h2>👤 {estudiante.nombreCompleto}</h2>
        <span className={`estado ${estudiante.estado === 'Activo' ? 'activo' : 'inactivo'}`}>
          {estudiante.estado}
        </span>
      </div>

      <div className="detalle-grid">
        <div className="detalle-card">
          <h4>📇 Información de Contacto</h4>
          <p><strong>Email:</strong> {estudiante.email}</p>
          <p><strong>Teléfono:</strong> {estudiante.telefono || 'No registrado'}</p>
          <p><strong>Dirección:</strong> {estudiante.direccion || 'No registrada'}</p>
        </div>

        <div className="detalle-card">
          <h4>🪪 Documento de Identidad</h4>
          <p><strong>Tipo:</strong> {estudiante.tipoDocumento}</p>
          <p><strong>Número:</strong> {estudiante.numeroDocumento}</p>
          <p><strong>Registrado:</strong> {new Date(estudiante.fechaRegistro).toLocaleDateString()}</p>
        </div>
      </div>

      {estudiante.notas && (
        <div className="detalle-notas">
          <h4>📝 Notas</h4>
          <p>{estudiante.notas}</p>
        </div>
      )}

      <div className="detalle-seccion">
        <h3>📋 Solicitudes ({estudiante.solicitudes?.length || 0})</h3>
        {estudiante.solicitudes?.length > 0 ? (
          <div className="lista-relaciones">
            {estudiante.solicitudes.map(sol => (
              <div key={sol.id} className="relacion-item">
                <div className="relacion-header">
                  <span className="relacion-tipo">{sol.tipoSolicitud}</span>
                  <span className={`estado ${sol.estado === 'Aprobada' ? 'activo' : sol.estado === 'Rechazada' ? 'inactivo' : 'pendiente'}`}>
                    {sol.estado}
                  </span>
                </div>
                <p className="relacion-desc">{sol.descripcion || 'Sin descripción'}</p>
                <small>{new Date(sol.fechaCreacion).toLocaleDateString()}</small>
              </div>
            ))}
          </div>
        ) : (
          <p className="sin-datos">No hay solicitudes registradas.</p>
        )}
      </div>

      <div className="detalle-seccion">
        <h3>📎 Documentos ({estudiante.documentos?.length || 0})</h3>
        {estudiante.documentos?.length > 0 ? (
          <div className="lista-relaciones">
            {estudiante.documentos.map(doc => (
              <div key={doc.id} className="relacion-item">
                <div className="relacion-header">
                  <span className="relacion-tipo">📄 {doc.nombreArchivo}</span>
                  <small>{(doc.tamanoBytes / 1024).toFixed(1)} KB</small>
                </div>
                <p className="relacion-desc">Tipo: {doc.tipoArchivo}</p>
                <small>Subido: {new Date(doc.fechaSubida).toLocaleDateString()}</small>
              </div>
            ))}
          </div>
        ) : (
          <p className="sin-datos">No hay documentos adjuntos.</p>
        )}
      </div>
    </div>
  );
}

export default EstudianteDetalle;