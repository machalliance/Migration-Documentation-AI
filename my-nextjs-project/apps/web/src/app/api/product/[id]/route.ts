import { NextRequest, NextResponse } from 'next/server';

import { ALLOWED_ORIGINS } from '../../constants';

interface ResponseError {
  error: string;
}

const MAX_PRODUCT_ID_LENGTH = 254;
const PRODUCT_ID_REGEX = /^[a-zA-Z0-9]+$/;

export async function GET(
  req: NextRequest,
  context: RouteContext<'/api/product/[id]'>,
) {
  const { id: productId } = await context.params;

  if (!ALLOWED_ORIGINS.includes(req.nextUrl.origin)) {
    return NextResponse.json<ResponseError>(
      { error: 'Origin not allowed.' },
      {
        status: 403,
      },
    );
  } else if (!productId) {
    return NextResponse.json<ResponseError>(
      { error: 'Product ID is required.' },
      {
        status: 400,
      },
    );
  } else if (productId.length > MAX_PRODUCT_ID_LENGTH) {
    return NextResponse.json<ResponseError>(
      { error: 'Invalid product ID.' },
      {
        status: 400,
      },
    );
  } else if (!PRODUCT_ID_REGEX.test(productId)) {
    return NextResponse.json<ResponseError>(
      { error: 'Invalid product ID.' },
      {
        status: 400,
      },
    );
  }

  // TODO: Replace hardcoded "product ID"
  try {
    const consciaRequest = new NextRequest(
      `${process.env.CONSCIA_API_BASE_URL ?? ''}/experience/components/_query`,
      {
        body: JSON.stringify({
          componentCodes: [process.env.CONSCIA_COMPONENT_CODE],
          context: {
            productTypeId: '6eb9f35c-d8ed-4120-8c10-49de4900a056',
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

    const consciaResponse = await fetch(consciaRequest);

    return new NextResponse(consciaResponse.body, {
      headers: {
        'content-type': 'application/json',
      },
      status: consciaResponse.status,
      statusText: consciaResponse.statusText,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json<ResponseError>(
      { error: `Failed to fetch product: ${message}.` },
      {
        status: 500,
      },
    );
  }
}
