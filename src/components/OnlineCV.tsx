import { getOnlineCV } from '@/data/links';
import type { Locale } from '@/i18n/translations';

export default function OnlineCV({ locale, mobile = false }: { locale: Locale; mobile?: boolean }) {
  const label = locale === 'fr' ? 'Lire mon CV en ligne' : 'Read my resume online';
  return (
    <a
      href={getOnlineCV(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={'Web · ' + label}
      title={label}
      className={`absolute z-10 inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 shadow-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${mobile ? 'right-4 top-1/2 -translate-y-1/2 h-10 px-3 text-sm' : '-top-2 -right-3 h-8 px-2.5 text-xs'}`}
    >
      Web
    </a>
  );
}
