import { LoadingOverlay } from '@mantine/core';
import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, ProductDetailPage } from '#components';
import { getStoryblokApi, transformResponse } from '#lib';
import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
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
    const res = await fetch(url, {
      method: 'GET',
    });

    if (!res.ok) {
      throw new Error('Unable to retrieve product.');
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

      if (responseBody.data) {
        const { content, product, productDefaultVariant } = transformResponse({
          data: responseBody.data,
          errors: responseBody.errors,
        });

        // Resolve content references in-place
        // @ts-expect-error: Property 'resolveStoryRelationsFromApiResponse' does not exist on type 'Storyblok'
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        await storyblokApi.resolveStoryRelationsFromApiResponse({
          data: content,
        });

        // TODO: Fix too many "empty" checks here and in `transformResponse`; handle in 1 place
        if (product) {
          return {
            productContent: content ?? null,
            productData: product,
            productVariantData: productDefaultVariant,
          };
        } else {
          throw new Error('Unable to retrieve product.');
        }
      } else {
        throw new Error('Unable to retrieve product.');
      }
    }
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown error');
  }
}
