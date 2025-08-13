import { createLinea, getLineas } from '../models/lineaModel.js';

export const registrarLinea = async (req, res) => {
  try {
    const linea = await createLinea(req.body);
    res.status(201).json(linea);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarLineas = async (req, res) => {
  try {
    const lineas = await getLineas();
    res.json(lineas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
