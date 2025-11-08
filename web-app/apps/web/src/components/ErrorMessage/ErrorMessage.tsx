'use client';

import { Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

interface ErrorMessageProps {
  error: Error & {
    digest?: string;
    environmentName?: string;
    message?: string;
  };
}

export function ErrorMessage({ error }: ErrorMessageProps) {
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
