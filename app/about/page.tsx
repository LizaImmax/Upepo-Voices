import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '@/components/shared/InfoPage';

export const metadata: Metadata = {
  title: 'About - Upepo Voices',
  description: 'Upepo Voices is the storytelling home of the Upepo ecosystem.',
};

export default function AboutPage() {
  return (
    <InfoPage title="About Upepo Voices" intro="Where cloud builders and dreamers share their journeys.">
      <div>
        <h2>What we are</h2>
        <p>
          Upepo Voices is the storytelling part of the Upepo ecosystem. We publish real stories, podcasts and tech talks from
          people building careers and products in technology, especially across Africa: how they started, what went wrong, and
          what they learned.
        </p>
      </div>
      <div>
        <h2>Why it matters</h2>
        <p>
          Most tech stories people hear come from far away. Hearing from someone with a similar background who made it through
          the same obstacles makes the path feel possible. Every story we publish is meant to be practical and honest, so the
          next person can learn from it.
        </p>
      </div>
      <div>
        <h2>Where we are now</h2>
        <p>
          Voices is just getting started, so the story, podcast and tech talk pages are still filling up. The first stories will
          come from the community, and yours could be one of them.
        </p>
      </div>
      <div>
        <h2>Part of the Upepo ecosystem</h2>
        <p>
          Voices sits alongside Upepo Labs (hands-on cloud labs), Upepo Kiota (incubation), Upepo Teams, Upepo Network and the
          other Upepo components. Stories often come from people who learned, built or launched something there.
        </p>
      </div>
      <div>
        <h2>Get involved</h2>
        <ul>
          <li><Link href="/submit">Share your story</Link></li>
          <li><Link href="/contact">Contact us</Link> about podcasts, talks or partnerships</li>
        </ul>
      </div>
    </InfoPage>
  );
}
