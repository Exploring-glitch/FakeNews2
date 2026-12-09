const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value) {
  const email = value.trim();
  if (!email) return 'Please add your email address.';
  if (!EMAIL_PATTERN.test(email)) return 'That email looks a little off. Try name@example.com.';
  return '';
}

export function validateLogin(values) {
  const errors = {};

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (!values.password) {
    errors.password = 'Please enter your password.';
  } else if (values.password.length < 6) {
    errors.password = 'Passwords need at least 6 characters.';
  }

  return errors;
}

export function validateSignup(values) {
  const errors = {};
  const name = values.name.trim();

  if (!name) {
    errors.name = 'Tell us what to call you.';
  } else if (name.length < 2) {
    errors.name = 'That name feels a little short.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (!values.password) {
    errors.password = 'Pick a password to keep your checks safe.';
  } else if (values.password.length < 8) {
    errors.password = 'Use at least 8 characters for a safer password.';
  }

  if (!values.confirm) {
    errors.confirm = 'Please confirm your password.';
  } else if (values.confirm !== values.password) {
    errors.confirm = 'Those passwords do not match yet.';
  }

  if (!values.terms) {
    errors.terms = 'Please accept the friendly terms to continue.';
  }

  return errors;
}

export function validateResetEmail(value) {
  return validateEmail(value);
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
