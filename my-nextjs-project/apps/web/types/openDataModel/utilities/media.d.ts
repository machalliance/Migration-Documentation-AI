import type {
  Extensions,
  ExternalReferences,
  LocalizedString,
} from './miscellaneous';
/**
 * Accessibility information for media
 */
export interface Accessibility {
  alt_text?: string;
  captions_url?: string;
  decorative?: boolean;
  long_description?: string;
  transcript?: string;
}

/**
 * Audio channel configuration
 */
export type AudioChannel = '5.1' | '7.1' | 'mono' | 'stereo';

/**
 * File interface with media properties
 */
export interface File {
  audio_channels?: AudioChannel;
  bitrate_kbps?: number;
  duration_seconds?: number;
  format: string;
  frame_rate?: number;
  height?: number;
  resolution?: string;
  size_bytes?: number;
  url: string;
  width?: number;
}

/**
 * Focal point for image cropping and focus
 */
export interface FocalPoint {
  description?: string;
  x: number;
  y: number;
}

/**
 * Media asset information
 */
export interface Media {
  alt?: string;
  created_at: string;
  description?: LocalizedString;
  extensions?: Extensions;
  external_references?: ExternalReferences;
  height?: number;
  id: string;
  mime_type?: string;
  size?: number;
  status: MediaStatus;
  tags?: string[];
  title?: LocalizedString;
  type: MediaType;
  updated_at: string;
  url: string;
  width?: number;
}

export type MediaStatus =
  | 'active'
  | 'archived'
  | 'deleted'
  | 'draft'
  | 'published';

export type MediaType = '3d' | 'audio' | 'document' | 'image' | 'video';

/**
 * Media variant for different formats and sizes
 */
export interface MediaVariant {
  format: string;
  height?: number;
  label?: string;
  quality?: number;
  size_bytes?: number;
  url: string;
  variant_type: string;
  width?: number;
}
