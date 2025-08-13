import React, { useState, useEffect } from 'react';
import { getGrupos } from '../services/api';
import type { Grupo } from '../types/types';

interface ListaGruposProps {
  shouldReload?: boolean;
}

export default function ListaGrupos({ shouldReload }: ListaGruposProps) {
  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [filtro, setFiltro] = useState('');
  const [loading, setLoading] = useState(false);

  const cargar = async (linea?: string) => {
    try {
      setLoading(true);
      const data = await getGrupos(linea);
      setGrupos(data as Grupo[]);
    } catch (error) {
      console.error('Error cargando grupos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    cargar(); 
  }, [shouldReload]);

  return (
    <div>
      <div className="filter-container">
        <div className="input-group">
          <label className="input-label">Filtrar por línea de investigación</label>
          <input type="text" placeholder="Buscar línea..." value={filtro} onChange={e => setFiltro(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => cargar(filtro)} className="btn-secondary">Filtrar</button>
          <button onClick={() => cargar()} className="btn-primary">🔄 Actualizar</button>
        </div>
      </div>
      
      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          <p>Cargando grupos...</p>
        </div>
      )}
      
      <div id="lista-grupos">
        {grupos.length === 0 && !loading ? 
          <div className="empty-state">
            <p>No hay grupos formados aún.</p>
            <small>Los grupos se crean automáticamente cuando 3 o más investigadores coinciden en línea y disponibilidad</small>
          </div> :
          grupos.map(g => (
            <div className="grupo" key={g.id}>
              <h3>{g.linea}</h3>
              <div className="grupo-info">
                <div className="grupo-detail">
                  <strong>🕒 Horario:</strong> {g.franja_horaria}
                </div>
                <div className="grupo-detail">
                  <strong>📍 Modalidad:</strong> {g.modalidad}
                </div>
                <div className="grupo-detail">
                  <strong>👥 Miembros ({g.miembros.length}):</strong>
                </div>
                <div className="members-list">
                  {g.miembros.join(', ')}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
