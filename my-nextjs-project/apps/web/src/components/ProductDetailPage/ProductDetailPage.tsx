'use client';

import {
  Alert,
  Box,
  Center,
  Divider,
  Grid,
  Indicator,
  LoadingOverlay,
  NumberFormatter,
  Rating,
  rgba,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { storyblokEditable } from '@storyblok/react/rsc';
import { IconAlertCircle } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import {
  Image,
  Modal,
  ProductActions,
  ProductBreadcrumbs,
  ProductCarousel,
  ProductCollectionHero,
  ProductColor,
  ProductSize,
  SizeGuide,
  StoryblokRichTextWrapper,
} from '#components';
import { CDN_BASE_URL } from '#constants';
import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  ProductWithDefaultVariant,
  StoryblokComponentProductDetailPage,
} from '#types';

import { ProductDetails } from '../ProductDetails';
import { transformResponse } from './ProductDetailPage.helpers';

// TODO: Generate from API response
const BREADCRUMBS_ANCESTORS = [
  { href: '/', title: 'Home' },
  { href: '#', title: '[Collections]' },
  { href: '#', title: '[Special Collection]' },
];
// TODO: Retrieve via API
const MERCHANDISING_TAGS_MAP = {
  new: 'New',
} as const;

// Map product image paths to CDN paths temporarily
// TODO: Update paths in API response
const PRODUCT_IMAGES_MAP = {
  '/m/j/mj06-blue_alt1_1.jpg': '/1080x1340/1d806e5bfd/mj06-blue_alt1_1.jpg',
  '/m/j/mj06-blue_back_1.jpg': '/1274x1580/f42c42edaa/mj06-blue_back_1.jpg',
  '/m/j/mj06-blue_main_1.jpg': '/1274x1580/3d395c86e7/mj06-blue_main_1.jpg',
  '/m/j/mj06-green_main_1.jpg': '/1274x1580/f3181e31f2/mj06-green_main_1.jpg',
  '/m/j/mj06-purple_main_1.jpg': '/1274x1580/36474fad3d/mj06-purple_main_1.jpg',
  '/w/s/wsh12-green_alt1_1.jpg': '/1080x1340/7f7a93eb91/wsh12-green_alt1_1.jpg',
  '/w/s/wsh12-green_back_1.jpg': '/1080x1340/cee726032f/wsh12-green_back_1.jpg',
  '/w/s/wsh12-green_main_1.jpg': '/1080x1340/1e95bb3407/wsh12-green_main_1.jpg',
} as const;

interface ProductDetailPageProps {
  customProps: {
    productId: string;
  };
}

export const ProductDetailPage = ({ customProps }: ProductDetailPageProps) => {
  const { productId } = customProps;

  const [
    isSizeGuideModalOpen,
    { close: closeSizeGuideModal, open: openSizeGuideModal },
  ] = useDisclosure(false);

  const [productData, setProductData] =
    useState<null | ProductWithDefaultVariant>(null);
  const [productContent, setProductContent] =
    useState<null | StoryblokComponentProductDetailPage>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!productId) {
      setError('Product ID is required.');
      setLoading(false);

      return;
    }

    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/product/${productId}`, {
          method: 'GET',
        });

        if (!res.ok) {
          setError('Unable to retrieve product.');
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
              setProductContent(content?.content ?? null);
              setProductData(product);
            } else {
              setError('Unable to retrieve product.');
            }
          } else {
            setError('Unable to retrieve product.');
          }
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return <LoadingOverlay loaderProps={{ type: 'bars' }} visible={loading} />;
  }

  if (error) {
    return (
      <Alert
        color="accent"
        icon={<IconAlertCircle />}
        style={{ marginInline: 'auto', maxWidth: '50%' }}
        title="Error"
        variant="light"
      >
        {error}
      </Alert>
    );
  }

  const SLIDES =
    productData?.media?.map((media) => {
      const localPath = media.url as keyof typeof PRODUCT_IMAGES_MAP;
      const cdnPath = PRODUCT_IMAGES_MAP[localPath];
      const cdnUrl = `${CDN_BASE_URL}${cdnPath}`;

      return (
        <Image
          alt={media.alt || productData.name}
          fit="contain"
          key={media.url}
          src={cdnUrl}
          width="auto"
        />
      );
    }) ?? [];

  const MERCHANDISING_TAGS = productContent?.merchandising_tags?.length
    ? productContent?.merchandising_tags.map(
        (tag) => MERCHANDISING_TAGS_MAP[tag],
      )
    : null;

  const BREADCRUMBS_ITEM = {
    title: productData?.name || 'No product name',
  };

  const SIZE_ANNOTATION = productContent?.size_annotation ? (
    <Box
      style={{
        backgroundColor: rgba('#000000', 0.5),
        bottom: 0,
        color: '#FFFFFF',
        fontSize: 'var(--mantine-font-size-sm)',
        left: 0,
        margin: 'var(--grid-col-padding)',
        padding: 'var(--mantine-spacing-xs) var(--mantine-spacing-sm)',
        position: 'absolute',
        right: 0,
        // textAlign: 'center',
        zIndex: 'var(--z-index-overlay)',
      }}
    >
      {productContent?.size_annotation}
    </Box>
  ) : null;

  return (
    <>
      <ProductBreadcrumbs
        ancestors={BREADCRUMBS_ANCESTORS}
        item={BREADCRUMBS_ITEM}
        mb="lg"
      />

      <Grid
        {...storyblokEditable(productContent)}
        gutter="md"
        mb="lg"
        overflow="hidden"
      >
        <Grid.Col
          id="product-carousel-container"
          span={{ base: 12, md: 7 }}
          style={{ position: 'relative' }}
        >
          <ProductCarousel sizeAnnotation={SIZE_ANNOTATION} slides={SLIDES} />
        </Grid.Col>
        <Grid.Col id="product-details-container" span={{ base: 12, md: 5 }}>
          <Stack gap="lg">
            <Stack gap={5}>
              <Indicator
                color="accent"
                // inline
                label={MERCHANDISING_TAGS}
                radius="sm"
                size="md"
                styles={{
                  indicator: {
                    transform: 'none',
                  },
                }}
                tt="uppercase"
              >
                <Title>{productData?.name || 'No product name'}</Title>
              </Indicator>
              <Rating color="primary.2" fractions={2} readOnly value={3.5} />
              <Text component="div" size="lg">
                <NumberFormatter prefix="$ " thousandSeparator value={99.99} />
              </Text>
            </Stack>
            <ProductColor />
            <ProductSize
              annotation={productContent?.size_annotation}
              onSizeGuideClick={openSizeGuideModal}
            />
            <ProductActions />
            <Text c="dimmed" component={Center<'div'>} size="xs" tt="uppercase">
              Free Shipping for $50+ Orders and Free Returns
            </Text>
          </Stack>
          <Divider mt="md" />
          {productData && <ProductDetails product={productData} />}
        </Grid.Col>
      </Grid>

      {productContent?.marketing_categories &&
      productContent.marketing_categories.length ? (
        <ProductCollectionHero
          copy={
            <StoryblokRichTextWrapper
              doc={productContent?.marketing_categories[0].product_hero[0].copy}
            />
          }
          heading={
            <StoryblokRichTextWrapper
              doc={
                productContent?.marketing_categories[0].product_hero[0].heading
              }
            />
          }
          media={{
            alt:
              productContent.marketing_categories[0].product_hero[0].media
                .alt ?? '',
            src:
              productContent.marketing_categories[0].product_hero[0].media
                .filename ?? '',
          }}
        />
      ) : null}

      <Modal
        centered
        onClose={closeSizeGuideModal}
        opened={isSizeGuideModalOpen}
        size="lg"
        title={
          <Text fw={700} size="lg">
            {productContent?.size_guide[0]?.title}
          </Text>
        }
      >
        <SizeGuide />
      </Modal>
    </>
  );
};
