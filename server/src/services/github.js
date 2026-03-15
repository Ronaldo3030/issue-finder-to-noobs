const { TYPE_LABELS, BEGINNER_LABELS } = require('../config/labels');

const GITHUB_API = 'https://api.github.com';

function buildQuery({ language, type }) {
  const parts = ['is:issue', 'is:open', 'is:public'];

  if (language) {
    parts.push(`language:${language.toLowerCase()}`);
  }

  // Always include at least one beginner label to keep results relevant
  parts.push(`label:"good first issue"`);

  if (type && TYPE_LABELS[type]) {
    const primaryLabel = TYPE_LABELS[type][0];
    parts.push(`label:"${primaryLabel}"`);
  }

  return parts.join(' ');
}

function formatResults(githubItems) {
  return githubItems.map((item) => ({
    repository: {
      name: item.repository_url
        ? item.repository_url.replace('https://api.github.com/repos/', '')
        : item.url.split('/issues/')[0].replace('https://github.com/', ''),
      description: item.repository?.description || null,
      url: item.repository_url
        ? item.repository_url.replace('https://api.github.com/repos/', 'https://github.com/')
        : item.url.split('/issues/')[0],
      stars: item.repository?.stargazers_count ?? null,
      language: item.repository?.language || null,
      openIssuesCount: item.repository?.open_issues_count ?? null,
    },
    issue: {
      title: item.title,
      url: item.html_url,
      labels: item.labels.map((l) => l.name),
      createdAt: item.created_at,
      updatedAt: item.updated_at,
      number: item.number,
    },
  }));
}

async function searchIssues({ language, type, page = 1 }) {
  const q = buildQuery({ language, type });
  const params = new URLSearchParams({
    q,
    sort: 'updated',
    order: 'desc',
    per_page: 20,
    page,
  });

  const headers = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'issue-finder-to-noobs',
  };

  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(`${GITHUB_API}/search/issues?${params}`, { headers });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `GitHub API error: ${response.status}`);
  }

  const data = await response.json();

  // Fetch repository details for each unique repo (in parallel, max 5)
  const repoUrls = [...new Set(data.items.map((item) => item.repository_url))].slice(0, 20);
  const repoMap = {};

  await Promise.all(
    repoUrls.map(async (repoUrl) => {
      try {
        const repoRes = await fetch(repoUrl, { headers });
        if (repoRes.ok) {
          const repoData = await repoRes.json();
          repoMap[repoUrl] = repoData;
        }
      } catch {
        // ignore individual repo fetch errors
      }
    })
  );

  // Attach repo data to items
  const enrichedItems = data.items.map((item) => ({
    ...item,
    repository: repoMap[item.repository_url] || null,
  }));

  return {
    totalCount: data.total_count,
    items: formatResults(enrichedItems),
    page,
    hasMore: page * 20 < Math.min(data.total_count, 1000),
  };
}

module.exports = { searchIssues };
