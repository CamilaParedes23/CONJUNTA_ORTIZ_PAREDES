
import express from 'express';
import { registrarLinea, listarLineas } from '../controllers/lineaController.js';
const router = express.Router();

router.post('/', registrarLinea);
router.get('/', listarLineas);

export default router;
