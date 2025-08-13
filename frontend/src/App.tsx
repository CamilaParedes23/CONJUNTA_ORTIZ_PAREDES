
import React from 'react';
import './App.css';
import FormularioUnificado from './components/FormularioUnificado';
import ListaGrupos from './components/ListaGrupos';

export default function App() {
  const [reload, setReload] = React.useState(false);
  const recargar = () => setReload(r => !r);

  return (
    <div className="app-container">
      <h1>Sistema de Formación de Grupos de Investigación Colaborativa</h1>
      <div className="main-content">
        <div className="section-card">
          <FormularioUnificado onSuccess={recargar} />
        </div>
        <div className="section-card">
          <h2 className="section-title" style={{marginBottom: '0'}}>Grupos de Investigación Formados</h2>
          <p style={{color: '#666', marginBottom: '2rem', fontStyle: 'italic'}}>
            Grupos interdisciplinarios creados automáticamente por el sistema
          </p>
          <ListaGrupos shouldReload={reload} />
        </div>
      </div>
    </div>
  );
}
