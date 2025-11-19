import { getStoryblokApi, PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS } from '#lib';
import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  StoryblokComponentProductDetailPageStoryResponse,
} from '#types';

type TransformProductOptions = {
  data: ConsciaResponseComponentData | null;
  errors: ConsciaResponseErrors;
};

export async function fetchProduct(productId: string) {
  const storyblokApi = getStoryblokApi();

  const url = new URL(
    `/api/product/${productId}`,
    process.env.NEXT_PUBLIC_URL ??
      `https://${process.env.NEXT_PUBLIC_VERCEL_URL ?? ''}`,
  );

  try {
    let contentWithResolvedReferences: null | StoryblokComponentProductDetailPageStoryResponse =
      null;
    const res = await fetch(url, {
      headers: {
        'x-vercel-protection-bypass':
          process.env.VERCEL_AUTOMATION_BYPASS_SECRET ?? '',
      },
      method: 'GET',
    });

    if (!res.ok) {
      throw new Error('Unable to retrieve product: response failed.');
    } else {
      // TODO: Replace usage of `as`
      const responseBody = (await res.json()) as {
        data: ConsciaResponseComponentData | null;
        errors: ConsciaResponseErrors;
      };

      if (process.env.VERCEL_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.log('Product Details:', responseBody);
      }

      if (responseBody.errors.length) {
        throw new Error(
          'Unable to retrieve product: response included errors.',
        );
      }

      if (responseBody.data) {
        const {
          content: contentWithoutResolvedReferences,
          product,
          productDefaultVariant,
        } = transformResponse({
          data: responseBody.data,
          errors: responseBody.errors,
        });

        // Resolve content references in-place by faking a call to the Storyblok API.
        // A custom `fetch` wrapper is used to intercept the request and return the
        // content directly from the Conscia API response. The `get` method then
        // continues to resolve the references using internal Storyblok methods.
        //
        // See `fetchWithStoryInterceptor` for implementation details.
        // TODO: Removed hardcoded `version`
        if (contentWithoutResolvedReferences !== null) {
          contentWithResolvedReferences = await storyblokApi.get(
            `cdn/stories/product/${productId}`,
            {
              resolve_links: 'story',
              resolve_relations:
                PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS.join(','),
              version: 'draft',
            },
            { body: JSON.stringify(contentWithoutResolvedReferences) },
          );
        }

        if (product) {
          return {
            productContent: contentWithResolvedReferences?.data.story ?? null,
            productData: product,
            productVariantData: productDefaultVariant,
          };
        } else {
          throw new Error(
            'Unable to retrieve product: response included no product data.',
          );
        }
      } else {
        throw new Error('Unable to retrieve product: response body was empty.');
      }
    }
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown error.');
  }
}

/**
 * Given a response from the Conscia DX Engine API, determine whether it includes
 * product data and/or content. If either is "empty", return `null` for the respective
 * value. If product data is present, also return the product's default variant.
 */
export function transformResponse({ data: rawData }: TransformProductOptions) {
  if (!rawData?.response) {
    throw new Error('No response data found.');
  }

  // TODO: Handle errors

  const {
    content: { body: responseContentBody },
    product: responseProduct,
  } = rawData.response;

  const isEmptyContent = Object.keys(responseContentBody ?? {}).length === 0;
  const isEmptyProduct = Object.keys(responseProduct ?? {}).length === 0;

  const { content, product } = {
    content: isEmptyContent ? null : responseContentBody,
    product: isEmptyProduct ? null : responseProduct,
  };

  const productDefaultVariant =
    product?.variants.find(
      (variant) => variant.id === product.default_variant_id,
    ) ?? null;

  return {
    content,
    product,
    productDefaultVariant,
  };
}
