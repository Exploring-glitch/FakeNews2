const passwordChecks = [
  { key: 'length', label: '8+ characters', test: (value) => value.length >= 8 },
  { key: 'number', label: 'A number', test: (value) => /\d/.test(value) },
  { key: 'upper', label: 'An uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { key: 'symbol', label: 'A symbol', test: (value) => /[^A-Za-z0-9]/.test(value) },
];

const levels = [
  { label: 'Start typing a password', color: '#ded6e8' },
  { label: 'Easy to guess', color: '#ff9ec2' },
  { label: 'Getting there', color: '#ffd28f' },
  { label: 'Pretty strong', color: '#8fd3ff' },
  { label: 'Truth-guard strong', color: '#7fd6b5' },
];

export function scorePassword(value) {
  const passed = value ? passwordChecks.filter((check) => check.test(value)).length : 0;
  const level = levels[passed];

  return {
    score: passed,
    total: passwordChecks.length,
    label: level.label,
    color: level.color,
    checks: passwordChecks.map((check) => ({
      key: check.key,
      label: check.label,
      met: value ? check.test(value) : false,
    })),
  };
}
