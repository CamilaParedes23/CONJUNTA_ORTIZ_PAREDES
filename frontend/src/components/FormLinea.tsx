import React, { useState, useEffect } from 'react';
import { getLineas, postLinea } from '../services/api';
import type { Linea } from '../types/types';

export default function FormLinea({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ nombre: '', area: '' });
  const [lineas, setLineas] = useState<Linea[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    cargarLineas();
  }, []);

  const cargarLineas = async () => {
    try {
      const data = await getLineas();
      setLineas(data as Linea[]);
    } catch (error) {
      console.error('Error cargando líneas:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Limpiar error al cambiar
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await postLinea(form);
      setForm({ nombre: '', area: '' });
      setError('');
      onSuccess();
      cargarLineas(); // Recargar la tabla
    } catch (error: any) {
      setError(error.message || 'Error al registrar línea de investigación');
    }
  };

  return (
    <div className="section-container">
      <div className="form-section">
        <h3>Registrar Nueva Línea de Investigación</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="form-row">
          <div className="input-group">
            <label className="input-label">Nombre de la Línea</label>
            <input name="nombre" placeholder="Ej: Machine Learning aplicado a Genética" value={form.nombre} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label className="input-label">Área Interdisciplinaria</label>
            <input name="area" placeholder="Ej: Computación-Biología" value={form.area} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-primary">Registrar Línea</button>
        </form>
      </div>

      <div className="table-section">
        <h3>Líneas de Investigación Disponibles</h3>
        {lineas.length > 0 ? (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre de la Línea</th>
                  <th>Área Interdisciplinaria</th>
                </tr>
              </thead>
              <tbody>
                {lineas.map(linea => (
                  <tr key={linea.id}>
                    <td>{linea.id}</td>
                    <td>{linea.nombre}</td>
                    <td>{linea.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No hay líneas de investigación registradas.</p>
        )}
      </div>
    </div>
  );
}
