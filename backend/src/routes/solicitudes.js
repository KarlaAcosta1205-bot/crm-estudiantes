const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

// GET /api/solicitudes - Listar todas
router.get('/', async (req, res) => {
  try {
    const solicitudes = await prisma.solicitud.findMany({
      orderBy: { fechaCreacion: 'desc' },
      include: { estudiante: true } // trae los datos del estudiante también
    });
    res.json({ success: true, data: solicitudes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/solicitudes/:id - Ver una
router.get('/:id', async (req, res) => {
  try {
    const solicitud = await prisma.solicitud.findUnique({
      where: { id: req.params.id },
      include: { estudiante: true, documentos: true }
    });
    if (!solicitud) return res.status(404).json({ success: false, error: 'No encontrada' });
    res.json({ success: true, data: solicitud });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/solicitudes - Crear (necesita el ID del estudiante)
router.post('/', async (req, res) => {
  try {
    const { estudianteId, tipoSolicitud, descripcion } = req.body;
    
    const solicitud = await prisma.solicitud.create({
      data: {
        estudianteId,
        tipoSolicitud,
        descripcion
      }
    });
    
    res.status(201).json({ success: true, data: solicitud });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/solicitudes/:id - Cambiar estado o descripción
router.put('/:id', async (req, res) => {
  try {
    const solicitud = await prisma.solicitud.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json({ success: true, data: solicitud });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/solicitudes/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.solicitud.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Solicitud eliminada' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;