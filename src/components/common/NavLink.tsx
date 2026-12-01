'use client';

import type { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface LinkState {
  isActive: boolean;
}

interface NavLinkProps extends Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'> {
  to: string;
  className?: string | ((state: LinkState) => string);
  children?: ReactNode | ((state: LinkState) => ReactNode);
}

// Drop-in replacement for react-router-dom's <NavLink> (non-"end" matching):
// active when the pathname equals `to` or is nested under it (e.g. /franchise/apply).
// Like React Router, `className` and `children` may be functions of { isActive },
// a string className gets "active" appended, and aria-current="page" is set.
export default function NavLink({ to, className, children, ...rest }: NavLinkProps) {
  const pathname = usePathname() || '/';
  const isActive = pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));
  const cls = typeof className === 'function'
    ? className({ isActive })
    : [className, isActive ? 'active' : null].filter(Boolean).join(' ');
  return (
    <Link href={to} className={cls} aria-current={isActive ? 'page' : undefined} {...rest}>
      {typeof children === 'function' ? children({ isActive }) : children}
    </Link>
  );
}
