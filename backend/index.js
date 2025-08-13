

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import investigadoresRouter from './routes/investigadores.js';
import lineasRouter from './routes/lineas.js';
import disponibilidadesRouter from './routes/disponibilidades.js';
import asignacionesRouter from './routes/asignaciones.js';
import gruposRouter from './routes/grupos.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/investigadores', investigadoresRouter);
app.use('/lineas', lineasRouter);
app.use('/disponibilidades', disponibilidadesRouter);
app.use('/asignaciones', asignacionesRouter);
app.use('/grupos', gruposRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en puerto ${PORT}`);
});
