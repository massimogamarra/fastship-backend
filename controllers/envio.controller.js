const Envio = require('../models/envio.model');

// Registrar un nuevo envío
exports.crearEnvio = async (req, res) => {
  try {
    const nuevoEnvio = new Envio(req.body);
    await nuevoEnvio.save();
    res.status(201).json({ mensaje: 'Envío registrado exitosamente', data: nuevoEnvio });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar el envío', error: error.message });
  }
};

// Consultar envíos
exports.obtenerEnvios = async (req, res) => {
  try {
    const { activos } = req.query;
    let filtro = {};

    if (activos === 'true') {
      filtro.estado = { $in: ['pendiente', 'en tránsito'] };
    }

    const envios = await Envio.find(filtro);
    res.status(200).json({ total: envios.length, data: envios });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar envíos', error: error.message });
  }
};

// Buscar envío por ID o pedidoId
exports.obtenerEnvioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const envio = await Envio.findOne({
      $or: [{ pedidoId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }]
    });

    if (!envio) {
      return res.status(404).json({ mensaje: 'Envío no encontrado' });
    }

    res.status(200).json({ data: envio });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el envío', error: error.message });
  }
};

// Actualizar estado del envío
exports.actualizarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const envioActualizado = await Envio.findOneAndUpdate(
      { $or: [{ pedidoId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
      { estado },
      { new: true, runValidators: true }
    );

    if (!envioActualizado) {
      return res.status(404).json({ mensaje: 'Envío no encontrado' });
    }

    res.status(200).json({ mensaje: 'Estado actualizado correctamente', data: envioActualizado });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el estado', error: error.message });
  }
};

// Eliminar un envío
exports.eliminarEnvio = async (req, res) => {
  try {
    const { id } = req.params;
    const envioEliminado = await Envio.findOneAndDelete({
      $or: [{ pedidoId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }]
    });

    if (!envioEliminado) {
      return res.status(404).json({ mensaje: 'Envío no encontrado' });
    }

    res.status(200).json({ mensaje: 'Envío eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el envío', error: error.message });
  }
};