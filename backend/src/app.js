const express = require('express');
const cors = require('cors');
require('dotenv').config();

const estudiantesRoutes = require('./routes/estudiantes');
const solicitudesRoutes = require('./routes/solicitudes');
const documentosRoutes = require('./routes/documentos');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/solicitudes', solicitudesRoutes);
app.use('/api/documentos', documentosRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'CRM funcionando 🔥' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});