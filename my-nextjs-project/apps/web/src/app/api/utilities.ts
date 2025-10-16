import { ALLOWED_ORIGINS, PREVIEW_ENVIRONMENT_ORIGIN_BASE } from './constants';

export function validateOrigin(origin: string): boolean {
  return (
    ALLOWED_ORIGINS.includes(origin) ||
    origin.endsWith(PREVIEW_ENVIRONMENT_ORIGIN_BASE)
  );
}
