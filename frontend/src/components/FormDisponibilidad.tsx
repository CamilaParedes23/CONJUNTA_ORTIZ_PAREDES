import React, { useState, useEffect } from 'react';
import { getDisponibilidades, postDisponibilidad } from '../services/api';
import type { Disponibilidad } from '../types/types';

export default function FormDisponibilidad({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ franja_horaria: '', modalidad: '' });
  const [disponibilidades, setDisponibilidades] = useState<Disponibilidad[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    cargarDisponibilidades();
  }, []);

  const cargarDisponibilidades = async () => {
    try {
      const data = await getDisponibilidades();
      setDisponibilidades(data as Disponibilidad[]);
    } catch (error) {
      console.error('Error cargando disponibilidades:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Limpiar error al cambiar
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await postDisponibilidad(form);
      setForm({ franja_horaria: '', modalidad: '' });
      setError('');
      onSuccess();
      cargarDisponibilidades(); // Recargar la tabla
    } catch (error: any) {
      setError(error.message || 'Error al registrar disponibilidad');
    }
  };

  return (
    <div className="section-container">
      <div className="form-section">
        <h3>Registrar Nueva Disponibilidad</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="form-row">
          <div className="input-group">
            <label className="input-label">Franja Horaria</label>
            <input name="franja_horaria" placeholder="Ej: Miércoles 09:00-11:00" value={form.franja_horaria} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label className="input-label">Modalidad</label>
            <select name="modalidad" value={form.modalidad} onChange={handleChange} required>
              <option value="">Seleccionar modalidad</option>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Registrar Disponibilidad</button>
        </form>
      </div>

      <div className="table-section">
        <h3>Disponibilidades Existentes</h3>
        {disponibilidades.length > 0 ? (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Franja Horaria</th>
                  <th>Modalidad</th>
                </tr>
              </thead>
              <tbody>
                {disponibilidades.map(disponibilidad => (
                  <tr key={disponibilidad.id}>
                    <td>{disponibilidad.id}</td>
                    <td>{disponibilidad.franja_horaria}</td>
                    <td>
                      <span className={`badge badge-${disponibilidad.modalidad.toLowerCase()}`}>
                        {disponibilidad.modalidad}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No hay disponibilidades registradas.</p>
        )}
      </div>
    </div>
  );
}
