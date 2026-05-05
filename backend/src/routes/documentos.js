const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

// GET /api/documentos - Listar todos
router.get('/', async (req, res) => {
  try {
    const documentos = await prisma.documento.findMany({
      orderBy: { fechaSubida: 'desc' },
      include: { estudiante: true, solicitud: true }
    });
    res.json({ success: true, data: documentos });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/documentos - Crear registro de documento
// NOTA: La subida real de archivos (PDF, imágenes) la haremos después.
// Por ahora solo guardamos la "referencia" del archivo.
router.post('/', async (req, res) => {
  try {
    const { estudianteId, solicitudId, nombreArchivo, nombreGuardado, tipoArchivo, tamanoBytes, ruta } = req.body;
    
    const documento = await prisma.documento.create({
      data: {
        estudianteId,
        solicitudId,
        nombreArchivo,
        nombreGuardado,
        tipoArchivo,
        tamanoBytes,
        ruta
      }
    });
    
    res.status(201).json({ success: true, data: documento });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/documentos/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.documento.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Documento eliminado' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;