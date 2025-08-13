import pool from '../db.js';

export const createDisponibilidad = async ({ franja_horaria, modalidad }) => {
  // Verificar si ya existe la combinación de franja horaria y modalidad
  const existingCheck = await pool.query(
    'SELECT * FROM disponibilidad WHERE franja_horaria = $1 AND modalidad = $2',
    [franja_horaria, modalidad]
  );
  
  if (existingCheck.rows.length > 0) {
    throw new Error('Ya existe una disponibilidad con esa franja horaria y modalidad');
  }

  const result = await pool.query(
    'INSERT INTO disponibilidad (franja_horaria, modalidad) VALUES ($1, $2) RETURNING *',
    [franja_horaria, modalidad]
  );
  return result.rows[0];
};

export const getDisponibilidades = async () => {
  const result = await pool.query('SELECT * FROM disponibilidad ORDER BY id');
  return result.rows;
};
