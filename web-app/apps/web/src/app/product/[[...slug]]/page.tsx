import { LoadingOverlay } from '@mantine/core';
import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, ProductDetailPage } from '#components';
import {
  getStoryblokApi,
  PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS,
  transformResponse,
} from '#lib';
import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  StoryblokComponentProductDetailPageStoryResponse,
} from '#types';

export default async function ProductPage({
  params,
}: PageProps<'/product/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const productId = slugParts.join('/');

  // TODO: Handle landing page
  if (!productId) {
    throw new Error('Product ID is required.');
  }

  const productPromise = fetchProduct(productId);

  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense
        fallback={<LoadingOverlay loaderProps={{ type: 'bars' }} visible />}
      >
        <ProductDetailPage product={productPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}

async function fetchProduct(productId: string) {
  const storyblokApi = getStoryblokApi();

  // TODO: Replace API route given move to server-side
  const url = new URL(
    `/api/product/${productId}`,
    process.env.NEXT_PUBLIC_URL ??
      `https://${process.env.NEXT_PUBLIC_VERCEL_URL ?? ''}`,
  );

  try {
    let contentWithResolvedReferences: null | StoryblokComponentProductDetailPageStoryResponse =
      null;
    const res = await fetch(url, {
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
