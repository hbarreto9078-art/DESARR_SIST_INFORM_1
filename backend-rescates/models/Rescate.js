// Importamos Mongoose para definir el esquema y conectar con la colección en MongoDB
const mongoose = require('mongoose');

// Definición del esquema de la colección "Rescates" según los requerimientos de la rúbrica
const rescateSchema = new mongoose.Schema(
  {
    // Título corto o identificador descriptivo del caso de rescate
    titulo: {
      type: String,
      required: [true, 'El título del caso es obligatorio'],
      trim: true
    },
    // Descripción detallada de la situación o del animal rescatado
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true
    },
    // Categoría del animal: solo permite los valores especificados en la rúbrica
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: {
        values: ['Perro', 'Gato', 'Silvestre'],
        message: 'La categoría debe ser: Perro, Gato o Silvestre'
      }
    },
    // Nivel de urgencia del caso: solo permite Alta, Media o Baja
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: {
        values: ['Alta', 'Media', 'Baja'],
        message: 'La urgencia debe ser: Alta, Media o Baja'
      },
      default: 'Media'
    },
    // Estado actual del expediente dentro del refugio
    estado: {
      type: String,
      enum: {
        values: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
        message: 'Estado no válido. Use: Rescatado, En Tratamiento, En Adopción o Adoptado'
      },
      default: 'Rescatado'
    }
  },
  {
    // Agrega automáticamente los campos createdAt y updatedAt en cada documento
    timestamps: true
  }
);

// Exportamos el modelo "Rescate" (en MongoDB se guardará en la colección "rescates")
module.exports = mongoose.model('Rescate', rescateSchema);