import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '@/components/shared/InfoPage';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = { title: 'Publication release - Upepo Voices' };

export default function ReleasePage() {
  return (
    <InfoPage
      title="Publication release"
      intro="What you agree to when you send us your story, photo or video."
      draft
    >
      <div>
        <h2>It&apos;s your story</h2>
        <ul>
          <li>You confirm the story is your own, is true to the best of your knowledge, and that you have the right to share it.</li>
          <li>You confirm that any photo or video you send is of you (or that everyone in it agreed to it being published).</li>
          <li>You keep ownership of your story, photo and video. You can publish them anywhere else too.</li>
        </ul>
      </div>
      <div>
        <h2>What you let us do</h2>
        <ul>
          <li>Publish your story on Upepo Voices and share it on Upepo&apos;s social media and newsletter, with your name and role.</li>
          <li>Make light edits for length, clarity and spelling. We won&apos;t change what you mean, and we&apos;ll check bigger changes with you first.</li>
          <li>Use your photo, and your video if you send a link, alongside your story.</li>
        </ul>
        <p>This permission is free (no payment either way) and doesn&apos;t let us sell your story or use it in adverts.</p>
      </div>
      <div>
        <h2>Changing your mind</h2>
        <p>
          You can ask us to correct your story or take it down at any time by emailing{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We&apos;ll do it within 14 days. Copies already shared by
          others on social media may stay online.
        </p>
      </div>
      <div>
        <h2>We may not publish everything</h2>
        <p>
          We read every submission but may decide not to publish one, for example if it&apos;s off-topic or names people without
          their agreement. If we don&apos;t publish it, we delete it (see the <Link href="/privacy">privacy policy</Link>).
        </p>
      </div>
    </InfoPage>
  );
}
