export interface Investigador {
  id: number;
  nombre: string;
  apellido: string;
  departamento: string;
  experiencia: number;
}

export interface Linea {
  id: number;
  nombre: string;
  area: string;
}

export interface Disponibilidad {
  id: number;
  franja_horaria: string;
  modalidad: 'Presencial' | 'Virtual';
}

export interface Asignacion {
  id: number;
  investigador_id: number;
  linea_id: number;
  disponibilidad_id: number;
}

export interface Grupo {
  id: number;
  linea: string;
  franja_horaria: string;
  modalidad: string;
  miembros: string[];
}
