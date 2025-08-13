
import express from 'express';
import { registrarInvestigador, listarInvestigadores } from '../controllers/investigadorController.js';
const router = express.Router();

router.post('/', registrarInvestigador);
router.get('/', listarInvestigadores);

export default router;
