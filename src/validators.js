// Generic validation helpers.

export const isRequired = (v) => v !== undefined && v !== null && String(v).trim() !== '';
export const isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v || ''));
export const minLength = (n) => (v) => String(v || '').length >= n;
export const matches = (other) => (v, all) => v === all[other];

export function runRules(values, rules) {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const { test, message } of fieldRules) {
      if (!test(values[field], values)) { errors[field] = message; break; }
    }
  }
  return errors;
}
