export const CONTACT_EMAIL = 'upepoecosystem@gmail.com';

/**
 * Voices has no backend that stores submissions yet, so forms open the visitor's own
 * email app with the message filled in. Nothing is sent until they press Send.
 */
export function mailtoHref(subject: string, fields: [string, string][] = []) {
  const body = fields
    .filter(([, v]) => v.trim() !== '')
    .map(([label, v]) => `${label}:\n${v.trim()}`)
    .join('\n\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}
