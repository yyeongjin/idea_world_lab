import { redirect } from 'next/navigation';
import { getDefaultDate } from '../../src/journal.js';

export default function HomePage() {
  redirect(`/ko/${getDefaultDate('ko')}`);
}
