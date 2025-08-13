import { createAsignacion, getAsignaciones } from '../models/asignacionModel.js';
import { agruparInvestigadores } from '../models/grupoModel.js';

export const registrarAsignacion = async (req, res) => {
  try {
    const asignacion = await createAsignacion(req.body);
    await agruparInvestigadores(req.body.linea_id, req.body.disponibilidad_id);
    res.status(201).json(asignacion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarAsignaciones = async (req, res) => {
  try {
    const asignaciones = await getAsignaciones();
    res.json(asignaciones);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
