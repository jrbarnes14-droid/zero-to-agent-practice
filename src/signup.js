// Signup form.

export function validate(values) {
  const errors = {};
  const email = String(values.email || '').trim();
  if (!email) {
    errors.email = 'Email is required';
  } else if (!email.includes('@')) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.password) {
    errors.password = 'Password is required';
  }
  return errors;
}

export function onSubmit(values) {
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true };
}
