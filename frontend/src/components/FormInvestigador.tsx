import React, { useState, useEffect } from 'react';
import { getInvestigadores, postInvestigador } from '../services/api';
import type { Investigador } from '../types/types';

export default function FormInvestigador({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ nombre: '', apellido: '', departamento: '', experiencia: '' });
  const [investigadores, setInvestigadores] = useState<Investigador[]>([]);

  useEffect(() => {
    cargarInvestigadores();
  }, []);

  const cargarInvestigadores = async () => {
    try {
      const data = await getInvestigadores();
      setInvestigadores(data as Investigador[]);
    } catch (error) {
      console.error('Error cargando investigadores:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await postInvestigador({ ...form, experiencia: Number(form.experiencia) });
    setForm({ nombre: '', apellido: '', departamento: '', experiencia: '' });
    onSuccess();
    cargarInvestigadores(); // Recargar la tabla
  };

  return (
    <div className="section-container">
      <div className="form-section">
        <h3>Registrar Nuevo Investigador</h3>
        <form onSubmit={handleSubmit} className="form-row">
          <div className="input-group">
            <label className="input-label">Nombre</label>
            <input name="nombre" placeholder="Ej: Carlos" value={form.nombre} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label className="input-label">Apellido</label>
            <input name="apellido" placeholder="Ej: Rivera" value={form.apellido} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label className="input-label">Departamento</label>
            <input name="departamento" placeholder="Ej: Informática, Biología" value={form.departamento} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label className="input-label">Años de Experiencia</label>
            <input name="experiencia" type="number" min="0" placeholder="Ej: 8" value={form.experiencia} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-primary">Registrar Investigador</button>
        </form>
      </div>

      <div className="table-section">
        <h3>Investigadores Registrados</h3>
        {investigadores.length > 0 ? (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre Completo</th>
                  <th>Departamento</th>
                  <th>Experiencia</th>
                </tr>
              </thead>
              <tbody>
                {investigadores.map(investigador => (
                  <tr key={investigador.id}>
                    <td>{investigador.id}</td>
                    <td>{investigador.nombre} {investigador.apellido}</td>
                    <td>{investigador.departamento}</td>
                    <td>
                      <span className="experience-badge">
                        {investigador.experiencia} {investigador.experiencia === 1 ? 'año' : 'años'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No hay investigadores registrados.</p>
        )}
      </div>
    </div>
  );
}
