const express = require('express');
const router = express.Router();
const {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuariosController');

// Rutas del CRUD de usuarios

// GET /usuarios - Obtener todos los usuarios
router.get('/', obtenerUsuarios);

// POST /usuarios - Crear un nuevo usuario
router.post('/', crearUsuario);

// PUT /usuarios/:id - Actualizar usuario por ID
router.put('/:id', actualizarUsuario);

// DELETE /usuarios/:id - Eliminar usuario por ID
router.delete('/:id', eliminarUsuario);

module.exports = router;