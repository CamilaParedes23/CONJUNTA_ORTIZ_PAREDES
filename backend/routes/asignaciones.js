
import express from 'express';
import { registrarAsignacion, listarAsignaciones } from '../controllers/asignacionController.js';
const router = express.Router();

router.post('/', registrarAsignacion);
router.get('/', listarAsignaciones);

export default router;
