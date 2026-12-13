import { CONTACT_EMAIL } from '@/lib/site';

export const POLICY_UPDATED = '13 December 2026';

/** Layout for the About, Contact, Privacy and publication release pages. */
export default function InfoPage({
  title,
  intro,
  draft = false,
  children,
}: {
  title: string;
  intro: string;
  draft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">{title}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">{intro}</p>
        </div>
        {draft && (
          <div className="mb-8 p-4 rounded-lg border-2 border-black dark:border-white bg-amber-50 dark:bg-amber-950/30 text-sm text-gray-800 dark:text-gray-200">
            <strong>Draft.</strong> This is a plain-language draft that will be reviewed by a lawyer as part of one privacy
            policy and set of terms for the whole Upepo ecosystem. Last updated {POLICY_UPDATED}. Questions:{' '}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </div>
        )}
        <div className="card p-8 space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed [&_h2]:text-2xl [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-gray-900 dark:[&_h2]:text-white [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_ul]:mb-3 [&_a]:underline">
          {children}
        </div>
      </div>
    </div>
  );
}
