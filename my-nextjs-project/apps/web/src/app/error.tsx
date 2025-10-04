'use client';

import { Button, Title } from '@mantine/core';
import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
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
