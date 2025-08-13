import React, { useState, useEffect } from 'react';
import { getLineas, getDisponibilidades, postInvestigador, postLinea, postDisponibilidad, postAsignacion } from '../services/api';
import type { Linea, Disponibilidad } from '../types/types';

interface Props {
  onSuccess: () => void;
}

export default function FormularioUnificado({ onSuccess }: Props) {
  // Estados para las listas existentes
  const [lineasExistentes, setLineasExistentes] = useState<Linea[]>([]);
  const [disponibilidadesExistentes, setDisponibilidadesExistentes] = useState<Disponibilidad[]>([]);
  
  // Estados del formulario
  const [form, setForm] = useState({
    // Datos del investigador
    nombre: '',
    apellido: '',
    departamento: '',
    experiencia: '',
    
    // Línea de investigación
    usarLineaExistente: true,
    lineaExistente: '',
    nuevaLinea: '',
    nuevaArea: '',
    
    // Disponibilidad
    usarDisponibilidadExistente: true,
    disponibilidadExistente: '',
    nuevaFranjaHoraria: '',
    nuevaModalidad: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  useEffect(() => {
    cargarDatosExistentes();
  }, []);

  const cargarDatosExistentes = async () => {
    try {
      const [lineas, disponibilidades] = await Promise.all([
        getLineas(),
        getDisponibilidades()
      ]);
      setLineasExistentes(lineas as Linea[]);
      setDisponibilidadesExistentes(disponibilidades as Disponibilidad[]);
    } catch (error) {
      console.error('Error cargando datos:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm(prev => ({ ...prev, [name]: checked }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    
    setError('');
    setSuccess('');
  };

  const validarFormulario = () => {
    if (!form.nombre || !form.apellido || !form.departamento || !form.experiencia) {
      return 'Todos los campos del investigador son obligatorios';
    }

    if (form.usarLineaExistente) {
      if (!form.lineaExistente) {
        return 'Debe seleccionar una línea de investigación';
      }
    } else {
      if (!form.nuevaLinea || !form.nuevaArea) {
        return 'Debe completar los datos de la nueva línea de investigación';
      }
    }

    if (form.usarDisponibilidadExistente) {
      if (!form.disponibilidadExistente) {
        return 'Debe seleccionar una disponibilidad';
      }
    } else {
      if (!form.nuevaFranjaHoraria || !form.nuevaModalidad) {
        return 'Debe completar los datos de la nueva disponibilidad';
      }
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validarFormulario();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // 1. Crear investigador
      const investigadorData = {
        nombre: form.nombre,
        apellido: form.apellido,
        departamento: form.departamento,
        experiencia: Number(form.experiencia)
      };
      const nuevoInvestigador = await postInvestigador(investigadorData);

      // 2. Obtener o crear línea de investigación
      let lineaId;
      if (form.usarLineaExistente) {
        lineaId = Number(form.lineaExistente);
      } else {
        const nuevaLineaData = {
          nombre: form.nuevaLinea,
          area: form.nuevaArea
        };
        const nuevaLinea = await postLinea(nuevaLineaData);
        lineaId = nuevaLinea.id;
      }

      // 3. Obtener o crear disponibilidad
      let disponibilidadId;
      if (form.usarDisponibilidadExistente) {
        disponibilidadId = Number(form.disponibilidadExistente);
      } else {
        const nuevaDisponibilidadData = {
          franja_horaria: form.nuevaFranjaHoraria,
          modalidad: form.nuevaModalidad
        };
        const nuevaDisponibilidad = await postDisponibilidad(nuevaDisponibilidadData);
        disponibilidadId = nuevaDisponibilidad.id;
      }

      // 4. Crear asignación
      await postAsignacion({
        investigador_id: nuevoInvestigador.id,
        linea_id: lineaId,
        disponibilidad_id: disponibilidadId
      });

      // Limpiar formulario
      setForm({
        nombre: '',
        apellido: '',
        departamento: '',
        experiencia: '',
        usarLineaExistente: true,
        lineaExistente: '',
        nuevaLinea: '',
        nuevaArea: '',
        usarDisponibilidadExistente: true,
        disponibilidadExistente: '',
        nuevaFranjaHoraria: '',
        nuevaModalidad: ''
      });

      setSuccess('¡Investigador registrado y asignado exitosamente!');
      await cargarDatosExistentes(); // Actualizar listas
      onSuccess();

    } catch (error: any) {
      setError(error.message || 'Error al procesar el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="formulario-unificado">
      <h2 className="section-title">Registro Completo de Investigador</h2>
      <p style={{color: '#666', marginBottom: '2rem', fontStyle: 'italic'}}>
        Complete todos los datos para registrar un investigador y asignarlo automáticamente a un grupo
      </p>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit} className="unified-form">
        {/* Sección Investigador */}
        <div className="form-section">
          <h3>👤 Datos del Investigador</h3>
          <div className="form-grid">
            <div className="input-group">
              <label className="input-label">Nombre</label>
              <input 
                name="nombre" 
                value={form.nombre} 
                onChange={handleChange}
                placeholder="Ej: Carlos" 
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Apellido</label>
              <input 
                name="apellido" 
                value={form.apellido} 
                onChange={handleChange}
                placeholder="Ej: Rivera" 
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Departamento</label>
              <input 
                name="departamento" 
                value={form.departamento} 
                onChange={handleChange}
                placeholder="Ej: Informática, Biología" 
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Años de Experiencia</label>
              <input 
                name="experiencia" 
                type="number" 
                min="0"
                value={form.experiencia} 
                onChange={handleChange}
                placeholder="Ej: 8" 
                required 
              />
            </div>
          </div>
        </div>

        {/* Sección Línea de Investigación */}
        <div className="form-section">
          <h3>🔬 Línea de Investigación</h3>
          
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="usarLineaExistente"
                checked={form.usarLineaExistente}
                onChange={() => setForm(prev => ({ ...prev, usarLineaExistente: true, lineaExistente: '', nuevaLinea: '', nuevaArea: '' }))}
              />
              Seleccionar línea existente
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="usarLineaExistente"
                checked={!form.usarLineaExistente}
                onChange={() => setForm(prev => ({ ...prev, usarLineaExistente: false, lineaExistente: '', nuevaLinea: '', nuevaArea: '' }))}
              />
              Crear nueva línea
            </label>
          </div>

          {form.usarLineaExistente ? (
            <div className="input-group">
              <label className="input-label">Línea Existente</label>
              <select name="lineaExistente" value={form.lineaExistente} onChange={handleChange}>
                <option value="">Seleccionar línea</option>
                {lineasExistentes.map(linea => (
                  <option key={linea.id} value={linea.id}>
                    {linea.nombre} - {linea.area}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="form-grid">
              <div className="input-group">
                <label className="input-label">Nombre de la Línea</label>
                <input
                  name="nuevaLinea"
                  value={form.nuevaLinea}
                  onChange={handleChange}
                  placeholder="Ej: Machine Learning aplicado a Genética"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Área Interdisciplinaria</label>
                <input
                  name="nuevaArea"
                  value={form.nuevaArea}
                  onChange={handleChange}
                  placeholder="Ej: Computación-Biología"
                />
              </div>
            </div>
          )}
        </div>

        {/* Sección Disponibilidad */}
        <div className="form-section">
          <h3>🕒 Disponibilidad</h3>
          
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="usarDisponibilidadExistente"
                checked={form.usarDisponibilidadExistente}
                onChange={() => setForm(prev => ({ ...prev, usarDisponibilidadExistente: true, disponibilidadExistente: '', nuevaFranjaHoraria: '', nuevaModalidad: '' }))}
              />
              Seleccionar disponibilidad existente
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="usarDisponibilidadExistente"
                checked={!form.usarDisponibilidadExistente}
                onChange={() => setForm(prev => ({ ...prev, usarDisponibilidadExistente: false, disponibilidadExistente: '', nuevaFranjaHoraria: '', nuevaModalidad: '' }))}
              />
              Crear nueva disponibilidad
            </label>
          </div>

          {form.usarDisponibilidadExistente ? (
            <div className="input-group">
              <label className="input-label">Disponibilidad Existente</label>
              <select name="disponibilidadExistente" value={form.disponibilidadExistente} onChange={handleChange}>
                <option value="">Seleccionar disponibilidad</option>
                {disponibilidadesExistentes.map(disp => (
                  <option key={disp.id} value={disp.id}>
                    {disp.franja_horaria} - {disp.modalidad}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="form-grid">
              <div className="input-group">
                <label className="input-label">Franja Horaria</label>
                <input
                  name="nuevaFranjaHoraria"
                  value={form.nuevaFranjaHoraria}
                  onChange={handleChange}
                  placeholder="Ej: Miércoles 09:00-11:00"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Modalidad</label>
                <select name="nuevaModalidad" value={form.nuevaModalidad} onChange={handleChange}>
                  <option value="">Seleccionar modalidad</option>
                  <option value="Presencial">Presencial</option>
                  <option value="Virtual">Virtual</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <button 
          type="submit" 
          className="btn-primary unified-submit"
          disabled={loading}
        >
          {loading ? 'Registrando...' : '🚀 Registrar Investigador Completo'}
        </button>
      </form>
    </div>
  );
}
