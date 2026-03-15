export async function getFilters() {
  const res = await fetch('/api/filters');
  if (!res.ok) throw new Error('Falha ao carregar filtros');
  return res.json();
}

export async function searchIssues({ language, type, page = 1 }) {
  const params = new URLSearchParams();
  if (language) params.set('language', language);
  if (type) params.set('type', type);
  params.set('page', page);

  const res = await fetch(`/api/issues?${params}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Erro ao buscar issues');
  }
  return res.json();
}
