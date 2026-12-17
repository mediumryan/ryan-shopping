'use client';

import Link from 'next/link';

export default function HeaderSign() {
  return (
    <div className="flex items-center gap-4">
      <Link
        href="/sign-in"
        className="text-xs transition-colors duration-300 hover:text-foreground md:text-sm"
      >
        Sign in
      </Link>
    </div>
  );
}
