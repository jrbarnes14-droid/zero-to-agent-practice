// Login form — the existing pattern in this codebase.
// Validation lives in one validate() function, returns a field->message map.

export function validate(values) {
  const errors = {};
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!values.email.includes('@')) {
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
