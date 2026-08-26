// Signup form.

import { isRequired, isEmail, minLength, matches, runRules } from './validators.js';

const rules = {
  email: [
    { test: isRequired, message: 'Email is required' },
    { test: isEmail, message: 'Enter a valid email address' },
  ],
  password: [
    { test: isRequired, message: 'Password is required' },
    { test: minLength(8), message: 'Password must be at least 8 characters' },
  ],
  confirmPassword: [
    { test: isRequired, message: 'Please confirm your password' },
    { test: matches('password'), message: 'Passwords do not match' },
  ],
  terms: [{ test: isRequired, message: 'You must accept the terms' }],
};

export function validate(values) {
  return runRules(values, rules);
}

export function onSubmit(values) {
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true };
}
