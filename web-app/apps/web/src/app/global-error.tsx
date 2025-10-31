'use client';

import {
  Button,
  mantineHtmlProps,
  MantineProvider,
  Title,
} from '@mantine/core';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { useEffect } from 'react';

import { theme } from '#theme';

export default function GlobalError({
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
    <html lang="en" {...mantineHtmlProps}>
      <body>
        <MantineProvider theme={theme}>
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
        </MantineProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
