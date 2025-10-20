import { LoadingOverlay } from '@mantine/core';
import { Suspense } from 'react';

import { ProductDetailPage } from '#components';
import { transformResponse } from '#lib';
import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
} from '#types';

export default async function ProductPage({
  params,
}: PageProps<'/product/[...slug]'>) {
  const { slug: slugParts = [] } = await params;

  const productId = slugParts.join('/');

  if (!productId) {
    throw new Error('Product ID is required.');
  }

  const product = fetchProduct(productId);

  return (
    <Suspense fallback={<Loading />}>
      <ProductDetailPage product={product} />
    </Suspense>
  );
}

async function fetchProduct(productId: string) {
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
        console.log('Product Details:', responseBody);
      }

      if (responseBody.data) {
        const { content, product } = transformResponse({
          data: responseBody.data,
          errors: responseBody.errors,
        });

        if (product) {
          return {
            productContent: content?.content ?? null,
            productData: product,
            productVariantData: product.defaultVariant,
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

function Loading() {
  return <LoadingOverlay loaderProps={{ type: 'bars' }} visible />;
}
