const fs = require('fs');
const path = require('path');

// Ruta al archivo de datos
const dataPath = path.join(__dirname, '../../data/usuarios.json');

// Función para leer usuarios desde el archivo
const leerUsuarios = () => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error leyendo usuarios:', error);
    return { usuarios: [] };
  }
};

// Función para escribir usuarios al archivo
const escribirUsuarios = (usuarios) => {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(usuarios, null, 2));
  } catch (error) {
    console.error('Error escribiendo usuarios:', error);
  }
};

// Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
  try {
    const data = leerUsuarios();
    res.status(200).json({
      mensaje: 'Usuarios obtenidos correctamente',
      usuarios: data.usuarios
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Crear un nuevo usuario
const crearUsuario = (req, res) => {
  try {
    const { nombre, email, edad, ciudad } = req.body;
    
    // Validaciones básicas
    if (!nombre || !email || !edad || !ciudad) {
      return res.status(400).json({
        mensaje: 'Todos los campos son requeridos: nombre, email, edad, ciudad'
      });
    }

    const data = leerUsuarios();
    
    // Generar nuevo ID
    const nuevoId = data.usuarios.length > 0 
      ? Math.max(...data.usuarios.map(u => u.id)) + 1 
      : 1;

    // Crear nuevo usuario
    const nuevoUsuario = {
      id: nuevoId,
      nombre,
      email,
      edad: parseInt(edad),
      ciudad
    };

    // Agregar usuario
    data.usuarios.push(nuevoUsuario);
    escribirUsuarios(data);

    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario: nuevoUsuario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error creando usuario',
      error: error.message
    });
  }
};

// Actualizar usuario por ID
const actualizarUsuario = (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, edad, ciudad } = req.body;
    
    const data = leerUsuarios();
    const usuarioIndex = data.usuarios.findIndex(u => u.id === parseInt(id));

    if (usuarioIndex === -1) {
      return res.status(404).json({
        mensaje: `Usuario con ID ${id} no encontrado`
      });
    }

    // Actualizar datos (solo campos enviados)
    if (nombre) data.usuarios[usuarioIndex].nombre = nombre;
    if (email) data.usuarios[usuarioIndex].email = email;
    if (edad) data.usuarios[usuarioIndex].edad = parseInt(edad);
    if (ciudad) data.usuarios[usuarioIndex].ciudad = ciudad;

    escribirUsuarios(data);

    res.status(200).json({
      mensaje: `Usuario con ID ${id} actualizado correctamente`,
      usuario: data.usuarios[usuarioIndex]
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error actualizando usuario',
      error: error.message
    });
  }
};

// Eliminar usuario por ID
const eliminarUsuario = (req, res) => {
  try {
    const { id } = req.params;
    
    const data = leerUsuarios();
    const usuarioIndex = data.usuarios.findIndex(u => u.id === parseInt(id));

    if (usuarioIndex === -1) {
      return res.status(404).json({
        mensaje: `Usuario con ID ${id} no encontrado`
      });
    }

    // Eliminar usuario
    const usuarioEliminado = data.usuarios.splice(usuarioIndex, 1)[0];
    escribirUsuarios(data);

    res.status(200).json({
      mensaje: `Usuario con ID ${id} eliminado correctamente`,
      usuario: usuarioEliminado
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error eliminando usuario',
      error: error.message
    });
  }
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};