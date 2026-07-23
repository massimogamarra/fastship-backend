const mongoose = require('mongoose');

const envioSchema = new mongoose.Schema({
  pedidoId: {
    type: String,
    required: [true, 'El ID del pedido es obligatorio'],
    unique: true,
    trim: true
  },
  remitente: {
    type: String,
    required: [true, 'El remitente es obligatorio'],
    trim: true
  },
  destinatario: {
    type: String,
    required: [true, 'El destinatario es obligatorio'],
    trim: true
  },
  direccionEntrega: {
    type: String,
    required: [true, 'La dirección de entrega es obligatoria'],
    trim: true
  },
  estado: {
    type: String,
    enum: {
      values: ['pendiente', 'en tránsito', 'entregado'],
      message: 'Estado no válido: debe ser pendiente, en tránsito o entregado'
    },
    default: 'pendiente'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Envio', envioSchema, 'envios');