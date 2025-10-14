/**
 * Money representation with currency
 */
export interface Money {
  amount: number;
  currency: string;
  name?: string;
  precision?: number;
  symbol?: string;
}
