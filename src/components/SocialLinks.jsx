import { FACEBOOK_URL, INSTAGRAM_URL } from '../data';

export const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.04 2C6.51 2 2 6.5 2 12.02c0 1.98.58 3.91 1.68 5.56L2.5 22l4.55-1.18a10.02 10.02 0 004.99 1.32h.01c5.52 0 10.02-4.5 10.02-10.02A9.97 9.97 0 0012.04 2zm5.82 14.23c-.25.7-1.44 1.34-2 1.42-.51.07-1.16.1-1.87-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.08 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
  </svg>
);

export const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13.5 21v-7.8h2.62l.39-3.04H13.5V8.22c0-.88.24-1.48 1.5-1.48h1.6V4.02c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.26H7.75v3.04h2.61V21h3.14z" />
  </svg>
);

/** Reusable Instagram & Facebook link buttons matching the obsidian + electric-lime theme. */
export default function SocialLinks({ compact = false, className = '' }) {
  const items = [
    { name: 'Instagram', href: INSTAGRAM_URL, Icon: InstagramIcon },
    { name: 'Facebook', href: FACEBOOK_URL, Icon: FacebookIcon },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow A Reevive Fitness Studio on ${name}`}
          className={`inline-flex items-center justify-center gap-2 rounded-xl bg-obsidian-800 hover:bg-acid text-white hover:text-obsidian-950 border border-hairline hover:border-acid transition-all active:scale-95 ${
            compact ? 'px-3.5 py-2 text-xs font-bold uppercase tracking-wider' : 'px-4 py-2.5 text-xs font-semibold uppercase tracking-wider'
          }`}
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}
