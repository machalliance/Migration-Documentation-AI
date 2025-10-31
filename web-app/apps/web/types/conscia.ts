import type { Product } from './openDataModel';
import type { StoryblokComponentProductDetailPageData } from './storyblok';

// TODO: Complete
export interface ConsciaResponseBody {
  components: {
    'pdp-mapper': ConsciaResponseComponentData;
  };
  duration: number;
  errors: ConsciaResponseErrors;
}

export interface ConsciaResponseComponentData {
  '@extras': Record<string, unknown>;
  response: {
    content: {
      body: StoryblokComponentProductDetailPageData;
      cookies: Record<string, string>;
      headers: Record<string, string>;
    };
    product: Product;
  };
  status: string;
}

export type ConsciaResponseErrors = Record<string, string>[];
