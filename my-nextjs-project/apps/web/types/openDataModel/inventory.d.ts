/**
 * Inventory information
 */
export interface Inventory {
  allow_backorder: boolean;
  location?: string;
  quantity?: number;
  reserved_quantity?: number;
  track_quantity: boolean;
  updated_at?: string;
}
