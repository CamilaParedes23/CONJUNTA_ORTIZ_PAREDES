
import express from 'express';
import { registrarDisponibilidad, listarDisponibilidades } from '../controllers/disponibilidadController.js';
const router = express.Router();

router.post('/', registrarDisponibilidad);
router.get('/', listarDisponibilidades);

export default router;
