import { headers } from 'next/headers';
import { LANGUAGES } from './journal.js';
import { selectPreferredLanguage } from './locale.js';

export async function getRequestLanguage() {
  const acceptLanguage = (await headers()).get('accept-language');
  return selectPreferredLanguage(acceptLanguage, LANGUAGES);
}
