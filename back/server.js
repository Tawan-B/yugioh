const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cardRoutes = require('./src/routers/card-router');
const userRoutes = require('./src/routers/user-router');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/usuarios', userRoutes);
app.use('/api/cartas', cardRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ message: "Servidor de Yu-Gi-Oh! rodando com sucesso!" });
});

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/yugioh_db';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB com sucesso!');
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erro ao conectar ao MongoDB:', error.message);
  });