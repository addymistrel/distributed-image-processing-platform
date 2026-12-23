// Enforces Conventional Commits: <type>(<scope>): <subject>
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'header-max-length': [2, 'always', 100],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore', 'build', 'ci', 'perf'],
    ],
    'scope-enum': [
      2,
      'always',
      [
        'setup',
        'shared',
        'image-api',
        'image-worker',
        'stats-api',
        'web',
        'infra',
        'k8s',
        'monitoring',
        'load-test',
        'deps',
        'docs',
      ],
    ],
    'subject-case': [2, 'always', 'lower-case'],
  },
};
