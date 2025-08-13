import { getGrupos } from '../models/grupoModel.js';

export const listarGrupos = async (req, res) => {
  try {
    const grupos = await getGrupos(req.query.linea);
    res.json(grupos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
