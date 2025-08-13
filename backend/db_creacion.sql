-- Script para crear la base de datos y las tablas del sistema de formación de grupos de investigación colaborativa

-- 1. Crear la base de datos (ejecutar esto primero en psql o PgAdmin)
CREATE DATABASE investigacion_colaborativa;

-- 2. Conectarse a la base de datos creada antes de ejecutar el resto de scripts
-- \c investigacion_colaborativa

-- 3. Crear las tablas principales

-- Tabla de Investigadores
CREATE TABLE investigador (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    departamento VARCHAR(100) NOT NULL,
    experiencia INT NOT NULL
);

-- Tabla de Líneas de Investigación
CREATE TABLE linea_investigacion (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    area VARCHAR(150) NOT NULL
);

-- Tabla de Disponibilidad
CREATE TABLE disponibilidad (
    id SERIAL PRIMARY KEY,
    franja_horaria VARCHAR(50) NOT NULL,
    modalidad VARCHAR(20) CHECK (modalidad IN ('Presencial', 'Virtual')) NOT NULL
);

-- Tabla Intermedia: Relaciona investigador, línea y disponibilidad
CREATE TABLE investigador_linea_disponibilidad (
    id SERIAL PRIMARY KEY,
    investigador_id INT REFERENCES investigador(id),
    linea_id INT REFERENCES linea_investigacion(id),
    disponibilidad_id INT REFERENCES disponibilidad(id)
);

-- Tabla de Grupos de Investigación
CREATE TABLE grupo_investigacion (
    id SERIAL PRIMARY KEY,
    linea_id INT REFERENCES linea_investigacion(id),
    disponibilidad_id INT REFERENCES disponibilidad(id)
);

-- Relación de miembros del grupo
CREATE TABLE grupo_miembro (
    grupo_id INT REFERENCES grupo_investigacion(id),
    investigador_id INT REFERENCES investigador(id),
    PRIMARY KEY (grupo_id, investigador_id)
);

INSERT INTO grupo_miembro (grupo_id, investigador_id)
SELECT
  gi.id,
  ild.investigador_id
FROM grupo_investigacion gi
JOIN investigador_linea_disponibilidad ild
  ON gi.linea_id = ild.linea_id AND gi.disponibilidad_id = ild.disponibilidad_id
LEFT JOIN grupo_miembro gm
  ON gm.grupo_id = gi.id AND gm.investigador_id = ild.investigador_id
WHERE gm.grupo_id IS NULL;
