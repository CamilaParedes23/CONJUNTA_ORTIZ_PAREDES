const API = 'http://localhost:3000';

export async function fetchApi<T>(url: string, options: RequestInit = {}): Promise<T> {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      const errorText = await res.text();
      let errorMessage = errorText;
      
      try {
        const errorObj = JSON.parse(errorText);
        errorMessage = errorObj.error || errorText;
      } catch {
        // Si no es JSON válido, usar el texto tal como está
      }
      
      throw new Error(errorMessage);
    }
    return res.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error de conexión con el servidor');
  }
}

export async function getInvestigadores() {
  return fetchApi(`${API}/investigadores`);
}
export async function getLineas() {
  return fetchApi(`${API}/lineas`);
}
export async function getDisponibilidades() {
  return fetchApi(`${API}/disponibilidades`);
}
export async function getGrupos(linea?: string) {
  let url = `${API}/grupos`;
  if (linea) url += `?linea=${encodeURIComponent(linea)}`;
  return fetchApi(url);
}
export async function postInvestigador(data: any) {
  return fetchApi(`${API}/investigadores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}
export async function postLinea(data: any) {
  return fetchApi(`${API}/lineas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}
export async function postDisponibilidad(data: any) {
  return fetchApi(`${API}/disponibilidades`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}
export async function postAsignacion(data: any) {
  return fetchApi(`${API}/asignaciones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}
