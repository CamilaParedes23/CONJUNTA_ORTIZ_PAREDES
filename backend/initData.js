import pool from './db.js';

const initializeData = async () => {
  try {
    console.log('Insertando datos iniciales...');
    
    // Verificar si ya existen datos
    const checkLines = await pool.query('SELECT COUNT(*) FROM linea_investigacion');
    const checkDisponibilidad = await pool.query('SELECT COUNT(*) FROM disponibilidad');
    
    if (parseInt(checkLines.rows[0].count) === 0) {
      // Insertar líneas de investigación
      await pool.query(`
        INSERT INTO linea_investigacion (nombre, area) VALUES
        ('Inteligencia Artificial', 'Tecnología'),
        ('Machine Learning', 'Tecnología'),
        ('Biotecnología', 'Ciencias'),
        ('Energías Renovables', 'Ingeniería'),
        ('Psicología Social', 'Ciencias Sociales'),
        ('Desarrollo Sostenible', 'Medio Ambiente')
      `);
      console.log('Líneas de investigación insertadas');
    }

    if (parseInt(checkDisponibilidad.rows[0].count) === 0) {
      // Insertar disponibilidades
      await pool.query(`
        INSERT INTO disponibilidad (franja_horaria, modalidad) VALUES
        ('Mañana (8:00-12:00)', 'Presencial'),
        ('Tarde (14:00-18:00)', 'Presencial'),
        ('Noche (18:00-22:00)', 'Virtual'),
        ('Mañana (8:00-12:00)', 'Virtual'),
        ('Tarde (14:00-18:00)', 'Virtual')
      `);
      console.log('Disponibilidades insertadas');
    }

    console.log('Datos iniciales verificados/insertados correctamente');
    process.exit(0);
  } catch (error) {
    console.error('Error al insertar datos iniciales:', error);
    process.exit(1);
  }
};

initializeData();
