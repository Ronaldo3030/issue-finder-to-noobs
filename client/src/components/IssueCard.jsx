function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.873 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
    </svg>
  );
}

export default function IssueCard({ item }) {
  const { repository, issue } = item;

  return (
    <div className="issue-card">
      <div className="card-repo">
        <div className="repo-header">
          <a href={repository.url} target="_blank" rel="noopener noreferrer" className="repo-name">
            {repository.name}
          </a>
          <div className="repo-meta">
            {repository.language && (
              <span className="repo-language">{repository.language}</span>
            )}
            {repository.stars != null && (
              <span className="repo-stars">
                <StarIcon />
                {repository.stars.toLocaleString('pt-BR')}
              </span>
            )}
          </div>
        </div>
        {repository.description && (
          <p className="repo-description">{repository.description}</p>
        )}
      </div>

      <div className="card-issue">
        <a href={issue.url} target="_blank" rel="noopener noreferrer" className="issue-title">
          {issue.title}
        </a>
        <div className="issue-footer">
          <div className="issue-labels">
            {issue.labels.map((label) => (
              <span key={label} className="label-badge">
                {label}
              </span>
            ))}
          </div>
          <span className="issue-date">
            Atualizada em {formatDate(issue.updatedAt)}
          </span>
        </div>
      </div>

      <div className="card-actions">
        <a href={issue.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Ver Issue
        </a>
        <a href={repository.url} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Ver Repositório
        </a>
      </div>
    </div>
  );
}
