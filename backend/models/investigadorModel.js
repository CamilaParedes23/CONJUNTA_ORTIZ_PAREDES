import pool from '../db.js';

export const createInvestigador = async ({ nombre, apellido, departamento, experiencia }) => {
  const result = await pool.query(
    'INSERT INTO investigador (nombre, apellido, departamento, experiencia) VALUES ($1, $2, $3, $4) RETURNING *',
    [nombre, apellido, departamento, experiencia]
  );
  return result.rows[0];
};

export const getInvestigadores = async () => {
  const result = await pool.query('SELECT * FROM investigador');
  return result.rows;
};
