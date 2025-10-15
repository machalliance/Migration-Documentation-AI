'use client';

import {
  Alert,
  Center,
  Divider,
  Grid,
  LoadingOverlay,
  NumberFormatter,
  Rating,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { storyblokEditable } from '@storyblok/react/rsc';
import { IconAlertCircle } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { CDN_BASE_URL } from '#constants';
import type {
  Product,
  ProductWithDefaultVariant,
  StoryblokComponentProductDetailPage,
} from '#types';

import { Image } from './Image';
import { Modal } from './Modal';
import { ProductActions } from './ProductActions/ProductActions';
import { ProductBreadcrumbs } from './ProductBreadcrumbs';
import { ProductCarousel } from './ProductCarousel';
import { ProductCollectionHero } from './ProductCollectionHero';
import { ProductColor } from './ProductColor/ProductColor';
import { ProductDetails } from './ProductDetails';
import { ProductSize } from './ProductSize/ProductSize';
import { SizeGuide } from './SizeGuide';
import { StoryblokRichTextWrapper } from './StoryblokRichTextWrapper';

// TODO: Generate from API response
const BREADCRUMBS_ANCESTORS = [
  { href: '/', title: 'Home' },
  { href: '#', title: '[Collections]' },
  { href: '#', title: '[Special Collection]' },
];

// Map product image paths to CDN paths temporarily
// TODO: Update paths in API response
const PRODUCT_IMAGES_MAP = {
  '/w/s/wsh12-green_alt1_1.jpg': '/1080x1340/7f7a93eb91/wsh12-green_alt1_1.jpg',
  '/w/s/wsh12-green_back_1.jpg': '/1080x1340/cee726032f/wsh12-green_back_1.jpg',
  '/w/s/wsh12-green_main_1.jpg': '/1080x1340/1e95bb3407/wsh12-green_main_1.jpg',
};

interface ProductDetailPageProps {
  blok: StoryblokComponentProductDetailPage;
  customProps: {
    productId: string;
  };
}

export const ProductDetailPage = ({
  blok,
  customProps,
}: ProductDetailPageProps) => {
  const { productId } = customProps;

  const [
    isSizeGuideModalOpen,
    { close: closeSizeGuideModal, open: openSizeGuideModal },
  ] = useDisclosure(false);

  const [product, setProduct] = useState<null | ProductWithDefaultVariant>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!productId) {
      setError('Product ID is required.');
      setLoading(false);

      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch(`/api/product/${productId}`, {
          method: 'GET',
        });

        if (!res.ok) {
          setError('Unable to retrieve product.');
        } else {
          const data = (await res.json()) as null | Product;

          // eslint-disable-next-line no-console
          console.log('Product Data:', data);

          if (data) {
            const transformedProduct = {
              ...data,
              defaultVariant:
                data.variants.find(
                  (variant) => variant.id === data.default_variant_id,
                ) ?? ({} as ProductWithDefaultVariant['defaultVariant']),
            };

            setProduct(transformedProduct);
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

    fetchProducts();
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
    product?.media?.map((media) => {
      const localPath = media.url as keyof typeof PRODUCT_IMAGES_MAP;
      const cdnPath = PRODUCT_IMAGES_MAP[localPath];
      const cdnUrl = `${CDN_BASE_URL}${cdnPath}`;

      return (
        <Image
          alt={media.alt || product.name}
          fit="contain"
          key={media.url}
          src={cdnUrl}
          width="auto"
        />
      );
    }) ?? [];

  const BREADCRUMBS_ITEM = {
    title: product?.name || 'No product name',
  };

  return (
    <>
      <ProductBreadcrumbs
        ancestors={BREADCRUMBS_ANCESTORS}
        item={BREADCRUMBS_ITEM}
        mb="lg"
      />

      {/* @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData' */}
      <Grid {...storyblokEditable(blok)} mb="lg">
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Stack gap="sm">
            <ProductCarousel slides={SLIDES} />
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Stack gap="lg">
            <Stack gap={5}>
              <Title>{product?.name || 'No product name'}</Title>
              <Rating color="primary.2" fractions={2} readOnly value={3.5} />
              <Text component="div" size="lg">
                <NumberFormatter prefix="$ " thousandSeparator value={99.99} />
              </Text>
            </Stack>
            <ProductColor />
            <ProductSize onSizeGuideClick={openSizeGuideModal} />
            <ProductActions />
            <Text c="dimmed" component={Center<'div'>} size="xs" tt="uppercase">
              Free Shipping for $50+ Orders and Free Returns
            </Text>
          </Stack>
          <Divider mt="md" />
          {product && <ProductDetails product={product} />}
        </Grid.Col>
      </Grid>

      <ProductCollectionHero
        copy={<StoryblokRichTextWrapper doc={blok.collection_hero[0]?.copy} />}
        heading={
          <StoryblokRichTextWrapper doc={blok.collection_hero[0]?.heading} />
        }
        media={{
          alt: blok.collection_hero[0]?.media.alt ?? '',
          src: blok.collection_hero[0]?.media.filename ?? '',
        }}
      />

      <Modal
        centered
        onClose={closeSizeGuideModal}
        opened={isSizeGuideModalOpen}
        size="lg"
        title={
          <Text fw={700} size="lg">
            Size Guide
          </Text>
        }
      >
        <SizeGuide />
      </Modal>
    </>
  );
};
