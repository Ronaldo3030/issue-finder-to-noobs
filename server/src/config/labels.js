const TYPE_LABELS = {
  bug: ['bug', 'fix', 'bugfix', 'defect', 'type:bug'],
  documentation: ['documentation', 'docs', 'doc', 'type:docs'],
  tests: ['test', 'tests', 'testing', 'type:test'],
  enhancement: ['enhancement', 'feature', 'improvement', 'type:feature'],
  refactor: ['refactor', 'refactoring', 'cleanup', 'tech-debt', 'code-quality'],
};

const BEGINNER_LABELS = [
  'good first issue',
  'good-first-issue',
  'help wanted',
  'help-wanted',
  'beginner',
  'beginner-friendly',
  'easy',
  'starter',
  'first-timers-only',
];

const SUPPORTED_LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'Go',
  'Rust',
  'C#',
  'PHP',
  'Ruby',
  'C++',
  'Kotlin',
  'Swift',
  'Dart',
  'Scala',
  'Shell',
];

const SUPPORTED_TYPES = [
  { value: 'bug', label: 'Bug' },
  { value: 'documentation', label: 'Documentação' },
  { value: 'tests', label: 'Testes' },
  { value: 'enhancement', label: 'Melhoria' },
  { value: 'refactor', label: 'Refatoração' },
];

module.exports = { TYPE_LABELS, BEGINNER_LABELS, SUPPORTED_LANGUAGES, SUPPORTED_TYPES };
