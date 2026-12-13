import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '@/components/shared/InfoPage';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy Policy - Upepo Voices' };

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy" intro="What we collect, why, and the choices you have." draft>
      <div>
        <h2>Who we are</h2>
        <p>
          Upepo Voices is part of the Upepo ecosystem. The Upepo ecosystem team is responsible for the personal data described
          here. Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
      <div>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Stories you send.</strong> The story form opens your own email app. We receive what you send: your name, email,
            role, company, your story, social links, a video link and any photo you attach.
          </li>
          <li><strong>Newsletter requests.</strong> Your email address, if you ask to subscribe.</li>
          <li><strong>Other emails</strong> you send us.</li>
          <li>
            <strong>Basic server logs.</strong> Our host, Vercel, keeps short-lived technical logs (such as IP address and browser
            type) to run and protect the site.
          </li>
          <li>
            <strong>Your browser.</strong> The site remembers in your browser (local storage) whether you closed or answered the
            newsletter pop-up, so it doesn&apos;t keep showing it. It doesn&apos;t use cookies or advertising trackers.
          </li>
        </ul>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To review your story, talk to you about it and, if you agreed to the <Link href="/release">publication release</Link>, publish it.</li>
          <li>To send you Voices updates, if you asked for them.</li>
          <li>To reply to your messages.</li>
        </ul>
        <p>We don&apos;t sell your data or share it with anyone for marketing.</p>
      </div>
      <div>
        <h2>What becomes public</h2>
        <p>
          Only stories you agreed to publish: the story, your name and role, and the photo or video you sent. Your email address
          and any other contact details are never published.
        </p>
      </div>
      <div>
        <h2>Who processes it for us</h2>
        <ul>
          <li>Google (Gmail), which hosts our inbox.</li>
          <li>Vercel, which hosts this website.</li>
          <li>Sanity, which will store published stories once the content system is switched on.</li>
        </ul>
        <p>These services may store data outside Kenya.</p>
      </div>
      <div>
        <h2>How long we keep it</h2>
        <ul>
          <li>Published stories stay up until you ask us to take them down.</li>
          <li>Stories we don&apos;t publish, and their photos, are deleted within 6 months of being sent.</li>
          <li>Newsletter addresses are kept until you unsubscribe.</li>
        </ul>
      </div>
      <div>
        <h2>Your rights</h2>
        <p>
          Under Kenya&apos;s Data Protection Act 2019 you can ask to see the data we hold about you, correct it, delete it, or stop
          us using it. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll respond within 14 days. You can
          also complain to the Office of the Data Protection Commissioner (odpc.go.ke).
        </p>
      </div>
    </InfoPage>
  );
}
