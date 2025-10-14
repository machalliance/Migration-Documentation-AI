/**
 * Extensions object for custom data
 */
export interface Extensions {
  [key: string]: unknown;
}

/**
 * External system references
 */
export interface ExternalReferences {
  [key: string]: string;
}

/**
 * Localized string - can be a simple string or an object with locale keys
 */
export type LocalizedString = Record<string, string> | string;
