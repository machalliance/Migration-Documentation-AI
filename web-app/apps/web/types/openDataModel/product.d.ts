import type { Inventory } from './inventory';
import type { SEO } from './seo';
import type {
  Dimensions,
  Extensions,
  ExternalReferences,
  LocalizedString,
  Media,
  Money,
  Rating,
  Weight,
} from './utilities';

/**
 * Barcodes object with various barcode standards
 */
export interface Barcodes {
  [key: string]: string;
}

/**
 * Dimensions information
 */
export interface Dimensions {
  height: number;
  length: number;
  unit: DimensionUnit;
  width: number;
}

/**
 * Helper type for dimension units
 */
export type DimensionUnit = 'cm' | 'ft' | 'in' | 'm';

/**
 * Helper type for fulfillment types
 */
export type FulfillmentType = 'digital' | 'physical' | 'service';

/**
 * Main Product interface
 */
export interface Product {
  brand?: string;

  // Categorization
  categories?: string[];
  // Timestamps
  created_at: string;

  default_variant_id?: string;

  description?: LocalizedString;
  // Extensibility
  extensions?: Extensions;

  // External system references
  external_references?: ExternalReferences;
  // Fulfillment and tax
  fulfillment_type: FulfillmentType;

  // Core identification
  id: string;
  media?: Media[];

  // Display information (localizable)
  name: LocalizedString;
  // Variant configuration
  options?: ProductOption[];

  // Media assets
  primary_image?: Media;
  rating?: Rating;
  // Relationships
  related_products?: string[];

  // SEO and ratings
  seo?: SEO;
  // URL and branding
  slug: string;

  status: ProductStatus;
  tags?: string[];

  tax_category?: string;
  // Classification and status
  type?: string;

  updated_at: string;

  variants: ProductVariant[];
}

/**
 * Product option definition
 */
export interface ProductOption {
  id: string;
  name: LocalizedString;
  position?: number;
  values: LocalizedString[];
}

/**
 * Product option value (for variants)
 */
export interface ProductOptionValue {
  option_id: string;
  value: string;
}

/**
 * Helper type for product status
 */
export type ProductStatus = 'active' | 'archived' | 'draft';

/**
 * Product variant
 */
export interface ProductVariant {
  attributes?: Record<string, unknown>;
  // Identification and tracking
  barcodes?: Barcodes;
  compare_at_price?: Money;

  cost?: Money;
  // Timestamps
  created_at?: string;

  dimensions?: Dimensions;

  // Core identification
  id: string;
  inventory?: Inventory;
  // Media and attributes
  media?: Media[];

  // Variant options
  option_values: ProductOptionValue[];
  position?: number;

  // Pricing
  price: Money;
  product_id?: string; // Only for separate entities approach

  shipping_required?: boolean;
  sku: string;

  // Status and ordering
  status?: 'active' | 'discontinued';
  // Tax and shipping
  tax_category?: string;

  updated_at?: string;
  // Physical attributes
  weight?: Weight;
}

/**
 * Rating information
 */
export interface Rating {
  average: number; // 0-5
  count: number;
}

/**
 * Helper type for variant status
 */
export type VariantStatus = 'active' | 'discontinued';

/**
 * Weight information
 */
export interface Weight {
  unit: WeightUnit;
  value: number;
}

/**
 * Helper type for weight units
 */
export type WeightUnit = 'g' | 'kg' | 'lb' | 'oz';
