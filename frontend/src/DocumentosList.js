import { useState, useEffect } from 'react';

function DocumentosList() {
  const [documentos, setDocumentos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/documentos')
      .then(res => res.json())
      .then(data => {
        setDocumentos(data.data);
        setCargando(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando documentos...</p>;

  return (
    <div className="estudiantes-container">
      <h2>📎 Documentos</h2>
      <table className="tabla-estudiantes">
        <thead>
          <tr>
            <th>Archivo</th>
            <th>Estudiante</th>
            <th>Tipo</th>
            <th>Tamaño</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {documentos.map(doc => (
            <tr key={doc.id}>
              <td>{doc.nombreArchivo}</td>
              <td>{doc.estudiante?.nombreCompleto || 'N/A'}</td>
              <td>{doc.tipoArchivo}</td>
              <td>{(doc.tamanoBytes / 1024).toFixed(1)} KB</td>
              <td>{new Date(doc.fechaSubida).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {documentos.length === 0 && <p className="sin-datos">No hay documentos.</p>}
    </div>
  );
}

export default DocumentosList;