'use client';

/**
 * The bottom tab bar. Phase 1 shows Home, Trips and Money. Stock and Chat are
 * added here when their feature switches are turned on.
 */
import { House, Route, Wallet, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Tab {
  href: string;
  label: string;
  Icon: LucideIcon;
}

const TABS: readonly Tab[] = [
  { href: '/home', label: 'Home', Icon: House },
  { href: '/trips', label: 'Trips', Icon: Route },
  { href: '/money', label: 'Money', Icon: Wallet },
];

export function BottomTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto flex max-w-[390px] gap-1 p-1">
        {TABS.map(({ href, label, Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-touch flex-col items-center justify-center gap-0.5 rounded-button text-caption font-semibold ${
                  active ? 'bg-ivory text-primary' : 'text-muted'
                }`}
              >
                <Icon aria-hidden="true" size={24} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
