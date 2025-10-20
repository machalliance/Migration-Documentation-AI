'use client';

import { Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error }: ErrorPageProps) {
  return (
    <Alert
      color="accent"
      icon={<IconAlertCircle />}
      style={{ marginInline: 'auto', maxWidth: '50%' }}
      title="Error"
      variant="light"
    >
      {error.message}
      {error.digest && <div>{error.digest}</div>}
    </Alert>
  );
}
