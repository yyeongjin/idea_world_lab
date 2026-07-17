import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getDefaultDate, LANGUAGES } from '../../src/journal.js';
import { selectPreferredLanguage } from '../../src/locale.js';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const acceptLanguage = (await headers()).get('accept-language');
  const language = selectPreferredLanguage(acceptLanguage, LANGUAGES);

  redirect(`/${language}/${getDefaultDate(language)}`);
}
