'use client';

import { Button, Title } from '@mantine/core';
import { useEffect } from 'react';

interface ErrorPageProps {
  error: Error & { digest?: string; message?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error('Error', error);
  }, [error]);

  return (
    <>
      <Title>Error</Title>
      <Button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => {
            reset();
          }
        }
      >
        Try again
      </Button>
    </>
  );
}
