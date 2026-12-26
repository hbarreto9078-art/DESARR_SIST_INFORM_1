// Importamos el modelo Rescate para interactuar con la colección en MongoDB
const Rescate = require('../models/Rescate');

// GET /api/rescates -> Listar todos los casos de rescate
const obtenerRescates = async (req, res) => {
  try {
    // Buscamos todos los documentos y los ordenamos del más reciente al más antiguo
    const rescates = await Rescate.find().sort({ createdAt: -1 });
    res.status(200).json(rescates);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener los rescates',
      error: error.message
    });
  }
};

// GET /api/rescates/:id -> Buscar un caso específico por su ID
const obtenerRescatePorId = async (req, res) => {
  try {
    const rescate = await Rescate.findById(req.params.id);

    // Si no existe un registro con ese ID, devolvemos error 404
    if (!rescate) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }

    res.status(200).json(rescate);
  } catch (error) {
    res.status(400).json({
      mensaje: 'ID no válido o error al buscar el rescate',
      error: error.message
    });
  }
};

// POST /api/rescates -> Registrar un nuevo animal rescatado
const crearRescate = async (req, res) => {
  try {
    // Creamos un nuevo documento con los datos enviados en el cuerpo (Body) de la petición
    const nuevoRescate = new Rescate(req.body);
    const rescateGuardado = await nuevoRescate.save();

    res.status(201).json(rescateGuardado);
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al crear el rescate',
      error: error.message
    });
  }
};

// PUT /api/rescates/:id -> Actualizar el estado o detalles de un expediente
const actualizarRescate = async (req, res) => {
  try {
    // { new: true } devuelve el documento ya actualizado; runValidators: true valida las reglas del esquema
    const rescateActualizado = await Rescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!rescateActualizado) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }

    res.status(200).json(rescateActualizado);
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al actualizar el rescate',
      error: error.message
    });
  }
};

// DELETE /api/rescates/:id -> Eliminar un registro de rescate
const eliminarRescate = async (req, res) => {
  try {
    const rescateEliminado = await Rescate.findByIdAndDelete(req.params.id);

    if (!rescateEliminado) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }

    res.status(200).json({ mensaje: 'Caso de rescate eliminado correctamente' });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al eliminar el rescate',
      error: error.message
    });
  }
};

// Exportamos todas las funciones del controlador para usarlas en el archivo de rutas
module.exports = {
  obtenerRescates,
  obtenerRescatePorId,
  crearRescate,
  actualizarRescate,
  eliminarRescate
};
 