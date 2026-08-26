// Login form.

import { isRequired, isEmail, runRules } from './validators.js';

const rules = {
  email: [
    { test: isRequired, message: 'Email is required' },
    { test: isEmail, message: 'Enter a valid email address' },
  ],
  password: [{ test: isRequired, message: 'Password is required' }],
};

export function validate(values) {
  return runRules(values, rules);
}

export function onSubmit(values) {
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true };
}
