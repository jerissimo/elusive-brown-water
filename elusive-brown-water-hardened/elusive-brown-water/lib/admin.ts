const DEFAULT_ADMIN_EMAILS = ['jerissimo384@gmail.com'];

export function normalizeEmail(value: string | null | undefined) {
  return String(value || '').trim().toLowerCase();
}

export function getConfiguredAdminEmails() {
  const fromEnv = process.env.ADMIN_EMAILS
    ?.split(',')
    .map((item) => normalizeEmail(item))
    .filter(Boolean);

  return (fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_ADMIN_EMAILS);
}

export function getPrimaryAdminEmail() {
  return getConfiguredAdminEmails()[0] ?? DEFAULT_ADMIN_EMAILS[0];
}

export function isConfiguredAdminEmail(email: string | null | undefined) {
  const normalized = normalizeEmail(email);
  return getConfiguredAdminEmails().includes(normalized);
}
