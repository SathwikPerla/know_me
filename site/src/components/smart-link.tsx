import Link from 'next/link';
import type { ReactNode } from 'react';

// Internal routes use next/link; external URLs, mailto: and files (.pdf) use a plain <a>.
export const isExternalHref = (href: string) =>
  /^(https?:|mailto:)/.test(href) || /\.(pdf|png|jpe?g|webp)$/i.test(href);

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

export function SmartLink({ href, className, children, onClick, ariaLabel }: SmartLinkProps) {
  if (isExternalHref(href)) {
    const newTab = !href.startsWith('mailto:');
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
