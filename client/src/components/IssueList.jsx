import IssueCard from './IssueCard';

export default function IssueList({ items, totalCount, hasMore, onLoadMore, loading }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhuma issue encontrada para esses filtros.</p>
        <p className="hint">Tente uma linguagem diferente ou remova algum filtro.</p>
      </div>
    );
  }

  return (
    <div className="results">
      <p className="results-count">
        Mostrando <strong>{items.length}</strong> de{' '}
        <strong>{totalCount.toLocaleString('pt-BR')}</strong> issues encontradas
      </p>

      <div className="issue-list">
        {items.map((item) => (
          <IssueCard key={item.issue.url} item={item} />
        ))}
      </div>

      {hasMore && (
        <div className="load-more">
          <button onClick={onLoadMore} disabled={loading} className="btn-load-more">
            {loading ? 'Carregando...' : 'Carregar mais'}
          </button>
        </div>
      )}
    </div>
  );
}
