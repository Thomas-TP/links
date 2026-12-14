import OnlineCV from './OnlineCV';
import { motion } from 'motion/react';
import type { MouseEvent } from 'react';
import { getLinkUrl, type LinkItem } from '@/data/links';
import type { Locale, Translations } from '@/i18n/translations';
import { CopyIcon, DownloadIcon, ExternalLinkIcon, iconMap } from './Icons';

interface LinkNodeProps {
  link: LinkItem;
  t: Translations;
  locale: Locale;
  index: number;
  variant?: 'orbit' | 'card';
  onDownload?: (label: string) => void;
  onCopyEmail?: (email: string) => void;
}

export default function LinkNode({
  link,
  t,
  locale,
  index,
  variant = 'orbit',
  onDownload,
  onCopyEmail,
}: LinkNodeProps) {
  const Icon = iconMap[link.icon];
  const linkData = t.links[link.id as keyof typeof t.links];
  const label = linkData.label;
  const desc = linkData.desc;
  const url = getLinkUrl(link, locale);
  const openExternal = !link.isDownload && !link.openInSelf;
  const isEmail = link.id === 'email';

  const handleClick = link.isDownload && onDownload ? () => onDownload(label) : undefined;

  const handleCopyClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCopyEmail?.(url.replace('mailto:', ''));
  };

  if (variant === 'orbit') {
    return (
      <motion.a
        href={url}
        target={openExternal ? '_blank' : '_self'}
        rel={openExternal ? 'noopener noreferrer' : undefined}
        download={link.isDownload || undefined}
        onClick={handleClick}
        className="group relative flex flex-col items-center gap-2.5 cursor-pointer"
        whileHover={{ scale: 1.18 }}
        whileTap={{ scale: 0.92 }}
      >
        {/* Glow ring on hover */}
        <div className="absolute -inset-4 rounded-full bg-zinc-200 dark:bg-zinc-800 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Node circle */}
        <div className="relative p-[1.5px] rounded-2xl bg-zinc-200 dark:bg-zinc-800 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700 transition-all duration-500">
          <div className="relative p-4 rounded-2xl bg-white dark:bg-black backdrop-blur-xl">
            <Icon className="w-7 h-7 text-zinc-700 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-300" />
            {/* Shimmer overlay */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-zinc-100 dark:via-zinc-800 to-transparent animate-shimmer pointer-events-none" />
          </div>
        </div>

        {/* Label */}
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors whitespace-nowrap font-heading">
          {label}
        </span>
      </motion.a>
    );
  }

  // ─── Card variant (mobile) ───
  return (
    <motion.div
      className="group relative block"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { type: 'spring', stiffness: 100 },
        },
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <a
        href={url}
        target={openExternal ? '_blank' : '_self'}
        rel={openExternal ? 'noopener noreferrer' : undefined}
        download={link.isDownload || undefined}
        onClick={handleClick}
        className="block"
      >
        {/* Gradient border wrapper */}
        <div className="p-[1px] rounded-2xl bg-zinc-200 dark:bg-zinc-800 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700 transition-all duration-500">
          <div className="relative flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-black overflow-hidden">
            {/* Icon */}
            <div className="flex-shrink-0 p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 transition-colors duration-300">
              <Icon className="w-6 h-6 text-zinc-700 dark:text-zinc-300" />
            </div>

            {/* Text */}
            <div className={link.id === 'cv' ? 'flex-1 min-w-0 pr-16' : 'flex-1 min-w-0'}>
              <div className="font-semibold text-black dark:text-white font-heading">{label}</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 truncate font-body">
                {desc}
              </div>
            </div>

            {/* Copy button (email only) */}
            {isEmail && onCopyEmail && (
              <button
                type="button"
                onClick={handleCopyClick}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label={locale === 'fr' ? "Copier l'adresse email" : 'Copy email address'}
                title={locale === 'fr' ? "Copier l'adresse email" : 'Copy email address'}
                className="relative z-10 flex-shrink-0 p-2 -m-2 rounded-lg text-zinc-400 dark:text-zinc-500 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <CopyIcon className="w-4 h-4" />
              </button>
            )}

            {/* Arrow */}
            {link.id === 'cv' ? null : link.isDownload ? (
              <DownloadIcon className="w-5 h-5 text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors flex-shrink-0" />
            ) : (
              <ExternalLinkIcon className="w-5 h-5 text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors flex-shrink-0" />
            )}

            {/* Shimmer */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-zinc-50 dark:via-zinc-800 to-transparent animate-shimmer pointer-events-none" />
          </div>
        </div>
      </a>
      {link.id === 'cv' && <OnlineCV locale={locale} mobile />}
    </motion.div>
  );
}
