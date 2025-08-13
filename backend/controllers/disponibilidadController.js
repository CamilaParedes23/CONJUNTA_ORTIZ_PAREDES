import { createDisponibilidad, getDisponibilidades } from '../models/disponibilidadModel.js';

export const registrarDisponibilidad = async (req, res) => {
  try {
    const disponibilidad = await createDisponibilidad(req.body);
    res.status(201).json(disponibilidad);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarDisponibilidades = async (req, res) => {
  try {
    const disponibilidades = await getDisponibilidades();
    res.json(disponibilidades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
