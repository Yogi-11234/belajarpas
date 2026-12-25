const EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[A-Za-z]{2,}$/;

export function normalizeName(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function isValidEmail(value) {
  const cleaned = normalizeEmail(value);
  return cleaned.length > 0 && EMAIL_REGEX.test(cleaned);
}

/**
 * Memvalidasi input nama dan email pengguna setelah di-trim.
 *
 * @param {{ name: string, email: string }} formValues
 * @returns {{
 *   isValid: boolean,
 *   errors: { name?: string, email?: string },
 *   cleanedUser: { name: string, email: string }
 * }}
 */
export function validateUserForm({ name, email }) {
  const cleanedName = normalizeName(name);
  const cleanedEmail = normalizeEmail(email);
  const errors = {};

  if (!cleanedName) {
    errors.name = 'Nama wajib diisi dan tidak boleh hanya spasi.';
  }

  if (!cleanedEmail) {
    errors.email = 'Email wajib diisi.';
  } else if (!EMAIL_REGEX.test(cleanedEmail)) {
    errors.email = 'Format email belum benar. Contoh: kamu@email.com';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleanedUser: {
      name: cleanedName,
      email: cleanedEmail,
    },
  };
}