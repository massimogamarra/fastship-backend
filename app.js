const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const envioRoutes = require('./routes/envio.route');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🟢 Conectado exitosamente a MongoDB Atlas (fastship)'))
  .catch(err => console.error('🔴 Error al conectar a MongoDB:', err.message));

app.use('/api/envios', envioRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});