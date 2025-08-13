import pg from 'pg';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

// Función para inicializar las tablas
const initializeDatabase = async () => {
  try {
    console.log('Verificando e inicializando base de datos...');
    
    // SQL para crear las tablas
    const createTablesSQL = `
-- Tabla de Investigadores
CREATE TABLE IF NOT EXISTS investigador (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    departamento VARCHAR(100) NOT NULL,
    experiencia INT NOT NULL
);

-- Tabla de Líneas de Investigación
CREATE TABLE IF NOT EXISTS linea_investigacion (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    area VARCHAR(150) NOT NULL
);

-- Tabla de Disponibilidad
CREATE TABLE IF NOT EXISTS disponibilidad (
    id SERIAL PRIMARY KEY,
    franja_horaria VARCHAR(50) NOT NULL,
    modalidad VARCHAR(20) CHECK (modalidad IN ('Presencial', 'Virtual')) NOT NULL
);

-- Tabla Intermedia: Relaciona investigador, línea y disponibilidad
CREATE TABLE IF NOT EXISTS investigador_linea_disponibilidad (
    id SERIAL PRIMARY KEY,
    investigador_id INT REFERENCES investigador(id),
    linea_id INT REFERENCES linea_investigacion(id),
    disponibilidad_id INT REFERENCES disponibilidad(id)
);

-- Tabla de Grupos de Investigación
CREATE TABLE IF NOT EXISTS grupo_investigacion (
    id SERIAL PRIMARY KEY,
    linea_id INT REFERENCES linea_investigacion(id),
    disponibilidad_id INT REFERENCES disponibilidad(id)
);

-- Relación de miembros del grupo
CREATE TABLE IF NOT EXISTS grupo_miembro (
    grupo_id INT REFERENCES grupo_investigacion(id),
    investigador_id INT REFERENCES investigador(id),
    PRIMARY KEY (grupo_id, investigador_id)
);
    `;

    await pool.query(createTablesSQL);
    console.log('Base de datos inicializada correctamente');
  } catch (error) {
    console.error('Error al inicializar base de datos:', error);
  }
};

// Inicializar base de datos al cargar el módulo
initializeDatabase();

export default pool;
