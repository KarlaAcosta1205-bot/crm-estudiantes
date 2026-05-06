import { useState } from 'react';

function EstudianteForm({ onGuardar, onCancelar }) {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    email: '',
    telefono: '',
    tipoDocumento: 'CC',
    numeroDocumento: '',
    direccion: '',
    notas: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3001/api/estudiantes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        onGuardar(data.data);
        setFormData({
          nombreCompleto: '',
          email: '',
          telefono: '',
          tipoDocumento: 'CC',
          numeroDocumento: '',
          direccion: '',
          notas: ''
        });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h3>📝 Nuevo Estudiante</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre completo *</label>
              <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label>Teléfono</label>
              <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label>Tipo de documento</label>
              <select name="tipoDocumento" value={formData.tipoDocumento} onChange={handleChange}>
                <option value="CC">Cédula</option>
                <option value="TI">Tarjeta de Identidad</option>
                <option value="CE">Cédula Extranjería</option>
                <option value="PAS">Pasaporte</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Número de documento *</label>
              <input type="text" name="numeroDocumento" value={formData.numeroDocumento} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label>Dirección</label>
              <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} />
            </div>
          </div>
          
          <div className="form-group full">
            <label>Notas</label>
            <textarea name="notas" value={formData.notas} onChange={handleChange} rows="3"></textarea>
          </div>
          
          <div className="form-buttons">
            <button type="button" className="btn-cancelar" onClick={onCancelar}>Cancelar</button>
            <button type="submit" className="btn-guardar">💾 Guardar Estudiante</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EstudianteForm;