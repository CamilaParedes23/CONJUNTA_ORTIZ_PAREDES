import { createInvestigador, getInvestigadores } from '../models/investigadorModel.js';

export const registrarInvestigador = async (req, res) => {
  try {
    const investigador = await createInvestigador(req.body);
    res.status(201).json(investigador);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarInvestigadores = async (req, res) => {
  try {
    const investigadores = await getInvestigadores();
    res.json(investigadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
