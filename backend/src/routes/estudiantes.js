const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

// GET /api/estudiantes - Listar todos
router.get('/', async (req, res) => {
  try {
    const estudiantes = await prisma.estudiante.findMany({
      orderBy: { fechaRegistro: 'desc' }
    });
    res.json({ success: true, data: estudiantes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/estudiantes/:id - Ver uno
router.get('/:id', async (req, res) => {
  try {
    const estudiante = await prisma.estudiante.findUnique({
      where: { id: req.params.id },
      include: { solicitudes: true, documentos: true }
    });
    if (!estudiante) return res.status(404).json({ success: false, error: 'No encontrado' });
    res.json({ success: true, data: estudiante });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/estudiantes - Crear
router.post('/', async (req, res) => {
  try {
    const { nombreCompleto, email, telefono, tipoDocumento, numeroDocumento, fechaNacimiento, direccion, notas } = req.body;
    
    const estudiante = await prisma.estudiante.create({
      data: {
        nombreCompleto,
        email,
        telefono,
        tipoDocumento,
        numeroDocumento,
        fechaNacimiento: fechaNacimiento ? new Date(fechaNacimiento) : null,
        direccion,
        notas
      }
    });
    
    res.status(201).json({ success: true, data: estudiante });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/estudiantes/:id - Actualizar
router.put('/:id', async (req, res) => {
  try {
    const estudiante = await prisma.estudiante.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json({ success: true, data: estudiante });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/estudiantes/:id - Eliminar lógico
router.delete('/:id', async (req, res) => {
  try {
    await prisma.estudiante.update({
      where: { id: req.params.id },
      data: { estado: 'Inactivo' }
    });
    res.json({ success: true, message: 'Estudiante desactivado' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;