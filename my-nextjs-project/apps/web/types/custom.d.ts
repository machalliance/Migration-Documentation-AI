import type { Product, ProductVariant } from './openDataModel';

export interface ProductWithDefaultVariant extends Product {
  defaultVariant: ProductVariant;
}
