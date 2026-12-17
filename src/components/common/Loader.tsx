'use client';

import { Loader2 } from 'lucide-react';

interface GlobalLoaderProps {
  message?: string;
}

export function GlobalLoader({ message }: GlobalLoaderProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <Loader2 className="h-8 w-8 animate-spin text-brand md:h-10 md:w-10" />
      {message && (
        <p className="mt-4 animate-pulse text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex h-[calc(100vh-72px)] w-full flex-col items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-brand md:h-10 md:w-10" />
      <p className="mt-3 animate-pulse text-sm text-muted-foreground">
        Loading...
      </p>
    </div>
  );
}
