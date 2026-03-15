import { useState } from 'react';
import SearchFilters from './components/SearchFilters';
import IssueList from './components/IssueList';
import { searchIssues } from './services/api';

export default function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentSearch, setCurrentSearch] = useState(null);
  const [page, setPage] = useState(1);

  async function handleSearch(filters) {
    setLoading(true);
    setError(null);
    setResults(null);
    setPage(1);
    setCurrentSearch(filters);

    try {
      const data = await searchIssues({ ...filters, page: 1 });
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLoadMore() {
    if (!currentSearch || loading) return;
    const nextPage = page + 1;
    setLoading(true);

    try {
      const data = await searchIssues({ ...currentSearch, page: nextPage });
      setResults((prev) => ({
        ...data,
        items: [...prev.items, ...data.items],
      }));
      setPage(nextPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const activeFilters = currentSearch
    ? [currentSearch.language, currentSearch.type].filter(Boolean).join(' + ')
    : null;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Issue Finder</h1>
        <p>Encontre sua primeira contribuição open source</p>
      </header>

      <main className="app-main">
        <SearchFilters onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="error-box">
            <strong>Erro:</strong> {error}
          </div>
        )}

        {loading && results === null && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Buscando issues...</p>
          </div>
        )}

        {activeFilters && results !== null && (
          <p className="active-filters">
            Resultados para: <strong>{activeFilters}</strong>
          </p>
        )}

        {results !== null && (
          <IssueList
            items={results.items}
            totalCount={results.totalCount}
            hasMore={results.hasMore}
            onLoadMore={handleLoadMore}
            loading={loading}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          Dados fornecidos pela{' '}
          <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">
            GitHub API
          </a>
        </p>
      </footer>
    </div>
  );
}
