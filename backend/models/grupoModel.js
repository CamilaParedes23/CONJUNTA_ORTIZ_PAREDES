import pool from '../db.js';

export const getGrupos = async (linea) => {
  let query = `SELECT g.id, l.nombre as linea, d.franja_horaria, d.modalidad,
    ARRAY_AGG(i.nombre || ' ' || i.apellido) as miembros
    FROM grupo_investigacion g
    JOIN linea_investigacion l ON g.linea_id = l.id
    JOIN disponibilidad d ON g.disponibilidad_id = d.id
    JOIN grupo_miembro gm ON g.id = gm.grupo_id
    JOIN investigador i ON gm.investigador_id = i.id`;
  let params = [];
  if (linea) {
    query += ' WHERE l.nombre ILIKE $1';
    params.push(`%${linea}%`);
  }
  query += ' GROUP BY g.id, l.nombre, d.franja_horaria, d.modalidad';
  const result = await pool.query(query, params);
  return result.rows;
};

export const agruparInvestigadores = async (linea_id, disponibilidad_id) => {
  const { rows } = await pool.query(
    'SELECT investigador_id FROM investigador_linea_disponibilidad WHERE linea_id = $1 AND disponibilidad_id = $2',
    [linea_id, disponibilidad_id]
  );
  if (rows.length >= 3) {
    const grupo = await pool.query(
      'SELECT id FROM grupo_investigacion WHERE linea_id = $1 AND disponibilidad_id = $2',
      [linea_id, disponibilidad_id]
    );
    let grupo_id;
    if (grupo.rows.length === 0) {
      const nuevo = await pool.query(
        'INSERT INTO grupo_investigacion (linea_id, disponibilidad_id) VALUES ($1, $2) RETURNING id',
        [linea_id, disponibilidad_id]
      );
      grupo_id = nuevo.rows[0].id;
    } else {
      grupo_id = grupo.rows[0].id;
    }
    for (const r of rows) {
      await pool.query(
        'INSERT INTO grupo_miembro (grupo_id, investigador_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [grupo_id, r.investigador_id]
      );
    }
  }
};
