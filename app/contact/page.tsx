import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '@/components/shared/InfoPage';
import { CONTACT_EMAIL, mailtoHref } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact - Upepo Voices' };

export default function ContactPage() {
  return (
    <InfoPage title="Contact us" intro="We read every message.">
      <div>
        <h2>Email</h2>
        <p>
          Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We aim to reply within a week.
        </p>
      </div>
      <div>
        <h2>What to write about</h2>
        <ul>
          <li><a href={mailtoHref('Upepo Voices: podcast or tech talk guest')}>Being a guest on a podcast or tech talk</a></li>
          <li><a href={mailtoHref('Upepo Voices: partnership')}>Partnerships and sponsorship</a></li>
          <li><a href={mailtoHref('Upepo Voices: change or remove my story')}>Changing or removing a story you sent us</a></li>
          <li><a href={mailtoHref('Upepo Voices: my personal data')}>Your personal data (see the <Link href="/privacy">privacy policy</Link>)</a></li>
        </ul>
        <p>
          To share your own story, use the <Link href="/submit">story form</Link>.
        </p>
      </div>
    </InfoPage>
  );
}
