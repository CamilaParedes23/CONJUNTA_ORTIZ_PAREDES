import pool from '../db.js';

export const createLinea = async ({ nombre, area }) => {
  // Verificar si ya existe una línea con el mismo nombre
  const existingCheck = await pool.query(
    'SELECT * FROM linea_investigacion WHERE LOWER(nombre) = LOWER($1)',
    [nombre]
  );
  
  if (existingCheck.rows.length > 0) {
    throw new Error('Ya existe una línea de investigación con ese nombre');
  }

  const result = await pool.query(
    'INSERT INTO linea_investigacion (nombre, area) VALUES ($1, $2) RETURNING *',
    [nombre, area]
  );
  return result.rows[0];
};

export const getLineas = async () => {
  const result = await pool.query('SELECT * FROM linea_investigacion ORDER BY id');
  return result.rows;
};
