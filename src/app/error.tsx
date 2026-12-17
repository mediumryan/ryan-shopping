'use client';

import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h2 className="text-lg font-bold italic text-destructive">
        예기치 않은 오류가 발생했습니다!
      </h2>
      <Button variant="outline" className="mt-8" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
