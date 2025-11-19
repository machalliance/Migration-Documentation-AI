import { NextRequest, NextResponse } from 'next/server';

import { validateOrigin } from '#api';
import type { ConsciaResponseBody } from '#types';

interface ResponseError {
  error: string;
}

const MAX_PRODUCT_SLUG_LENGTH = 254;
const PRODUCT_SLUG_REGEX = /^[a-zA-Z0-9\-_]+$/;

export async function GET(
  req: NextRequest,
  context: RouteContext<'/api/product/[slug]'>,
) {
  const isLoggingEnabled = process.env.VERCEL_ENV !== 'production';

  const { slug: productSlug } = await context.params;

  // NOTE: This is _not_ thorough given the PoC
  if (!validateOrigin(req.nextUrl.origin)) {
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
    const consciaRequestBody = JSON.stringify({
      componentCodes: [process.env.CONSCIA_COMPONENT_CODE],
      context: {
        slug: productSlug,
      },
    });
    const consciaRequestUrl = `${process.env.CONSCIA_API_BASE_URL ?? ''}/experience/components/_query`;

    const consciaRequest = new NextRequest(consciaRequestUrl, {
      body: consciaRequestBody,
      headers: {
        Authorization: `Bearer ${process.env.CONSCIA_API_TOKEN ?? ''}`,
        'Content-Type': 'application/json',
        'x-customer-code': process.env.CONSCIA_CUSTOMER_CODE ?? '',
        'x-environment-code': process.env.CONSCIA_ENVIRONMENT_CODE ?? '',
      },
      method: 'POST',
    });

    if (isLoggingEnabled) {
      // eslint-disable-next-line no-console
      console.log('consciaRequest', {
        body: consciaRequestBody,
        method: 'POST',
        url: consciaRequestUrl,
      });
    }

    // TODO: Replace usage of `as ConsciaResponseBody`
    const consciaResponse = await fetch(consciaRequest);
    const consciaResponseBody = consciaResponse.ok
      ? ((await consciaResponse.json()) as ConsciaResponseBody)
      : undefined;

    if (isLoggingEnabled) {
      // eslint-disable-next-line no-console
      console.log('consciaResponseBody', consciaResponseBody);
    }

    // TODO: Replace usage of `as 'pdp-mapper'`
    const responseBody = {
      data:
        consciaResponseBody?.components[
          (process.env.CONSCIA_COMPONENT_CODE ?? '') as 'pdp-mapper'
        ] ?? null,
      errors: consciaResponseBody?.errors ?? [],
    };

    if (isLoggingEnabled) {
      // eslint-disable-next-line no-console
      console.log(
        'responseBody',
        responseBody.errors,
        responseBody.data?.response.content.body,
        responseBody.data?.response.product,
      );
    }

    return NextResponse.json(responseBody, {
      status: consciaResponse.status,
      statusText: consciaResponse.statusText,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    if (isLoggingEnabled) {
      // eslint-disable-next-line no-console
      console.log('error', error);
    }

    return NextResponse.json<ResponseError>(
      { error: `Unable to fetch product: ${message}.` },
      {
        status: 500,
      },
    );
  }
}
