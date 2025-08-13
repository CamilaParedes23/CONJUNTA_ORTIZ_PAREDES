import React, { useState, useEffect } from 'react';
import { getInvestigadores, getLineas, getDisponibilidades, postAsignacion } from '../services/api';
import type { Investigador, Linea, Disponibilidad } from '../types/types';

export default function FormAsignacion({ onSuccess }: { onSuccess: () => void }) {
  const [investigadores, setInvestigadores] = useState<Investigador[]>([]);
  const [lineas, setLineas] = useState<Linea[]>([]);
  const [disponibilidades, setDisponibilidades] = useState<Disponibilidad[]>([]);
  const [form, setForm] = useState({ investigador_id: '', linea_id: '', disponibilidad_id: '' });
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [inv, lin, dis] = await Promise.all([
          getInvestigadores(),
          getLineas(),
          getDisponibilidades()
        ]);
        setInvestigadores(inv as Investigador[]);
        setLineas(lin as Linea[]);
        setDisponibilidades(dis as Disponibilidad[]);
      } catch (error) {
        console.error('Error cargando datos:', error);
      }
    };
    cargarDatos();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Limpiar error al cambiar
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await postAsignacion({
        investigador_id: Number(form.investigador_id),
        linea_id: Number(form.linea_id),
        disponibilidad_id: Number(form.disponibilidad_id)
      });
      setForm({ investigador_id: '', linea_id: '', disponibilidad_id: '' });
      setError('');
      onSuccess();
    } catch (error: any) {
      setError(error.message || 'Error al asignar investigador');
    }
  };

  return (
    <div>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="form-row">
        <div className="input-group">
          <label className="input-label">Investigador</label>
          <select name="investigador_id" value={form.investigador_id} onChange={handleChange} required>
            <option value="">Seleccionar investigador</option>
            {investigadores.map(i => <option key={i.id} value={i.id}>{i.nombre} {i.apellido} - {i.departamento}</option>)}
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Línea de Investigación</label>
          <select name="linea_id" value={form.linea_id} onChange={handleChange} required>
            <option value="">Seleccionar línea</option>
            {lineas.map(l => <option key={l.id} value={l.id}>{l.nombre}</option>)}
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Disponibilidad</label>
          <select name="disponibilidad_id" value={form.disponibilidad_id} onChange={handleChange} required>
            <option value="">Seleccionar disponibilidad</option>
            {disponibilidades.map(d => <option key={d.id} value={d.id}>{d.franja_horaria} ({d.modalidad})</option>)}
          </select>
        </div>
        <button type="submit" className="btn-primary">Asignar a Grupo</button>
      </form>
    </div>
  );
}
