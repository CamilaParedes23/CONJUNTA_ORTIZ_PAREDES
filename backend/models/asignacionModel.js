import pool from '../db.js';

export const createAsignacion = async ({ investigador_id, linea_id, disponibilidad_id }) => {
  // Verificar si ya existe esta asignación
  const existingCheck = await pool.query(
    'SELECT * FROM investigador_linea_disponibilidad WHERE investigador_id = $1 AND linea_id = $2 AND disponibilidad_id = $3',
    [investigador_id, linea_id, disponibilidad_id]
  );
  
  if (existingCheck.rows.length > 0) {
    throw new Error('El investigador ya está asignado a esta línea y disponibilidad');
  }

  // Crear la asignación
  const result = await pool.query(
    'INSERT INTO investigador_linea_disponibilidad (investigador_id, linea_id, disponibilidad_id) VALUES ($1, $2, $3) RETURNING *',
    [investigador_id, linea_id, disponibilidad_id]
  );

  // Verificar si se puede formar un grupo (3 o más investigadores con la misma línea y disponibilidad)
  await checkAndCreateGroups(linea_id, disponibilidad_id);

  return result.rows[0];
};

const checkAndCreateGroups = async (linea_id, disponibilidad_id) => {
  // Contar cuántos investigadores hay con la misma línea y disponibilidad
  const countResult = await pool.query(
    'SELECT COUNT(*) FROM investigador_linea_disponibilidad WHERE linea_id = $1 AND disponibilidad_id = $2',
    [linea_id, disponibilidad_id]
  );

  const count = parseInt(countResult.rows[0].count);

  // Si hay 3 o más investigadores, crear un grupo si no existe
  if (count >= 3) {
    // Verificar si ya existe un grupo para esta combinación
    const existingGroup = await pool.query(
      'SELECT * FROM grupo_investigacion WHERE linea_id = $1 AND disponibilidad_id = $2',
      [linea_id, disponibilidad_id]
    );

    if (existingGroup.rows.length === 0) {
      // Crear el grupo
      const groupResult = await pool.query(
        'INSERT INTO grupo_investigacion (linea_id, disponibilidad_id) VALUES ($1, $2) RETURNING *',
        [linea_id, disponibilidad_id]
      );

      const grupo_id = groupResult.rows[0].id;

      // Agregar todos los investigadores al grupo
      await pool.query(`
        INSERT INTO grupo_miembro (grupo_id, investigador_id)
        SELECT $1, investigador_id
        FROM investigador_linea_disponibilidad
        WHERE linea_id = $2 AND disponibilidad_id = $3
      `, [grupo_id, linea_id, disponibilidad_id]);

      console.log(`Grupo creado automáticamente: ID ${grupo_id} con ${count} miembros`);
    } else {
      // Si el grupo ya existe, agregar el nuevo miembro
      const grupo_id = existingGroup.rows[0].id;
      
      // Obtener investigadores que no están en el grupo aún
      await pool.query(`
        INSERT INTO grupo_miembro (grupo_id, investigador_id)
        SELECT $1, ild.investigador_id
        FROM investigador_linea_disponibilidad ild
        LEFT JOIN grupo_miembro gm ON gm.grupo_id = $1 AND gm.investigador_id = ild.investigador_id
        WHERE ild.linea_id = $2 AND ild.disponibilidad_id = $3 AND gm.grupo_id IS NULL
      `, [grupo_id, linea_id, disponibilidad_id]);

      console.log(`Miembro agregado al grupo existente: ID ${grupo_id}`);
    }
  }
};

export const getAsignaciones = async () => {
  const result = await pool.query('SELECT * FROM investigador_linea_disponibilidad');
  return result.rows;
};
