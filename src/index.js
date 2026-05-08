require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);

// Database Connection 
const MONGODB_URI = 'mongodb://127.0.0.1:27017/Mascota';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('--- CONEXIÓN LOCAL EXITOSA ---');
    console.log('Base de datos: Mascota');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
      console.log('Listo para recibir datos del emulador');
    });
  })
  .catch(err => {
    console.error('Error fatal:', err.message);
  });