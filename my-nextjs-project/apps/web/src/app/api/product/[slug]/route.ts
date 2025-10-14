import { NextRequest, NextResponse } from 'next/server';

import type { Product } from '#types';

import { ALLOWED_ORIGINS } from '../../constants';

// TODO: Complete
interface ConsciaResponseBody {
  components: {
    'get-record-by-slug': {
      '@extras': Record<string, unknown>;
      response: Product;
      status: string;
    };
  };
  duration: number;
  errors: unknown[];
}

interface ResponseError {
  error: string;
}

const MAX_PRODUCT_SLUG_LENGTH = 254;
const PRODUCT_SLUG_REGEX = /^[a-zA-Z0-9\-_]+$/;

export async function GET(
  req: NextRequest,
  context: RouteContext<'/api/product/[slug]'>,
) {
  const { slug: productSlug } = await context.params;

  if (!ALLOWED_ORIGINS.includes(req.nextUrl.origin)) {
    return NextResponse.json<ResponseError>(
      { error: 'Origin not allowed.' },
      {
        status: 403,
      },
    );
  } else if (!productSlug) {
    return NextResponse.json<ResponseError>(
      { error: 'Product ID is required.' },
      {
        status: 400,
      },
    );
  } else if (productSlug.length > MAX_PRODUCT_SLUG_LENGTH) {
    return NextResponse.json<ResponseError>(
      { error: 'Invalid product ID.' },
      {
        status: 400,
      },
    );
  } else if (!PRODUCT_SLUG_REGEX.test(productSlug)) {
    return NextResponse.json<ResponseError>(
      { error: 'Invalid product ID.' },
      {
        status: 400,
      },
    );
  }

  try {
    const consciaRequest = new NextRequest(
      `${process.env.CONSCIA_API_BASE_URL ?? ''}/experience/components/_query`,
      {
        body: JSON.stringify({
          componentCodes: [process.env.CONSCIA_COMPONENT_CODE],
          context: {
            slug: productSlug,
          },
        }),
        headers: {
          Authorization: `Bearer ${process.env.CONSCIA_API_TOKEN ?? ''}`,
          'Content-Type': 'application/json',
          'x-customer-code': process.env.CONSCIA_CUSTOMER_CODE ?? '',
          'x-environment-code': process.env.CONSCIA_ENVIRONMENT_CODE ?? '',
        },
        method: 'POST',
      },
    );

    // TODO: Replace usage of `as Product`
    const consciaResponse = await fetch(consciaRequest);
    const consciaResponseBody = consciaResponse.ok
      ? ((await consciaResponse.json()) as ConsciaResponseBody)
      : null;

    const responseBody =
      consciaResponseBody?.components['get-record-by-slug'].response ?? null;

    return NextResponse.json(responseBody, {
      status: consciaResponse.status,
      statusText: consciaResponse.statusText,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json<ResponseError>(
      { error: `Unable to fetch product: ${message}.` },
      {
        status: 500,
      },
    );
  }
}
