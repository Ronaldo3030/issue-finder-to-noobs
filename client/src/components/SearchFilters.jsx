import { useEffect, useState } from 'react';
import { getFilters } from '../services/api';

export default function SearchFilters({ onSearch, loading }) {
  const [filters, setFilters] = useState({ languages: [], types: [] });
  const [language, setLanguage] = useState('');
  const [type, setType] = useState('');
  const [filtersError, setFiltersError] = useState(false);

  useEffect(() => {
    getFilters()
      .then(setFilters)
      .catch(() => setFiltersError(true));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!language && !type) return;
    onSearch({ language, type });
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      {filtersError && (
        <p className="error-inline">Não foi possível carregar os filtros. Verifique se o servidor está rodando.</p>
      )}

      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="language">Linguagem</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">Todas</option>
            {filters.languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="type">Tipo de issue</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Todos</option>
            {filters.types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading || (!language && !type)} className="search-btn">
          {loading ? 'Buscando...' : 'Buscar Issues'}
        </button>
      </div>

      {!language && !type && (
        <p className="hint">Selecione ao menos uma linguagem ou tipo de issue para buscar.</p>
      )}
    </form>
  );
}
