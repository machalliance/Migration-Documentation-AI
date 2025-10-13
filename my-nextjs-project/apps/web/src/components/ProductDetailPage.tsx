'use client';

import {
  ActionIcon,
  Anchor,
  Breadcrumbs,
  Button,
  Center,
  ColorSwatch,
  Divider,
  Grid,
  Group,
  Image,
  NumberFormatter,
  Rating,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { type SbBlokData, storyblokEditable } from '@storyblok/react/rsc';
import { IconHeart } from '@tabler/icons-react';
import React, { useEffect, useState } from 'react';

import { Link } from './Link';
import { Modal } from './Modal';
import { ProductCarousel } from './ProductCarousel';
import { ProductDetails } from './ProductDetails';
import { SizeGuide } from './SizeGuide';

// TODO: Fix and reuse
interface Product {
  productName?: {
    ['en-US']: string;
  };
  productSku: string;
}

interface ProductDetailPageProps {
  blok: SbBlokData;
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

  const [product, setProduct] = useState<null | Product>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!productId) {
      setError(
        'No productId provided. Try /product/showman or hobbit-123 or mealprep',
      );
      setLoading(false);

      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch(
          'https://query-staging.conscia.io/api/experience/components/_query',
          {
            body: JSON.stringify({
              componentCodes: ['merge-book-product-data'],
              context: {
                productTypeId: '6eb9f35c-d8ed-4120-8c10-49de4900a056',
              },
            }),
            headers: {
              Authorization:
                'Bearer eyJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3NTkxNjQ2MzQsImh0dHBzOi8vY29uc2NpYS5pby9keGVuZ2luZV9hY2wiOnsibWFjaC1haS1wb2NzIjp7IkBRVUVSWSI6dHJ1ZX19LCJlbWFpbCI6Im1hY2hAY29uc2NpYS5haSJ9.82bcOUs0gcWAmSgeHmarZk6Vr2vqidGQ-YPxzQhrbVI',
              'Content-Type': 'application/json',
              'x-customer-code': 'mach-ai-pocs',
              'x-environment-code': 'sample-stitch-data-datatransformation',
            },
            method: 'POST',
          },
        );

        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await res.json();

        console.log('Fetched product data:', data);

        // Find matching product by productSku or productId
        const products =
          data.components?.['merge-book-product-data']?.response || [];

        // Try to find by SKU or by productId
        const matchedProduct = products.find(
          (p) => p.productSku === productId || p.productId === productId,
        );

        if (matchedProduct) {
          setProduct(matchedProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [productId]);

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p>{error}</p>;

  const items = [
    { href: '#', title: '[Collection]' },
    { href: '#', title: '[Subcollection]' },
    { href: '#', title: '[Product]' },
  ].map((item, index) => (
    <Link href={item.href} key={index}>
      {item.title}
    </Link>
  ));

  const SLIDES = [
    <Image src="https://placehold.co/600x600?text=Placeholder%201" />,
    <Image src="https://placehold.co/600x600?text=Placeholder%202" />,
    <Image src="https://placehold.co/600x600?text=Placeholder%203" />,
    <Image src="https://placehold.co/600x600?text=Placeholder%204" />,
  ];

  return (
    <>
      <Breadcrumbs mb="lg">{items}</Breadcrumbs>

      <Grid {...storyblokEditable(blok)}>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Stack gap="sm">
            <ProductCarousel slides={SLIDES} />
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Stack gap="lg">
            <Stack gap={5}>
              <Title>
                {product?.productName?.['en-US'] || 'No product name'}
              </Title>
              <Rating fractions={2} readOnly value={3.5} />
              <Text component="div" size="lg">
                <NumberFormatter prefix="$ " thousandSeparator value={99.99} />
              </Text>
            </Stack>
            <Stack gap={0}>
              <Text fw={700} size="sm" tt="uppercase">
                Color
              </Text>
              <Group gap="xs">
                <ColorSwatch color="#009790" component="button" />
                <ColorSwatch
                  color="rgba(234, 22, 174, 0.5)"
                  component="button"
                />
                <ColorSwatch
                  color="var(--mantine-color-orange-5)"
                  component="button"
                />
              </Group>
            </Stack>
            <Stack gap={0}>
              <Group justify="space-between">
                <Text fw={700} size="sm" tt="uppercase">
                  Size
                </Text>
                <Anchor<typeof UnstyledButton>
                  c="dimmed"
                  component={UnstyledButton}
                  onClick={openSizeGuideModal}
                  size="sm"
                >
                  Size Guide
                </Anchor>
              </Group>
              <Group gap="xs">
                <Button variant="outline">XS</Button>
                <Button variant="outline">S</Button>
                <Button variant="outline">M</Button>
                <Button variant="outline">L</Button>
                <Button variant="outline">XL</Button>
                <Button variant="outline">XXL</Button>
              </Group>
            </Stack>
            <Group gap="xs" wrap="nowrap">
              <Button fullWidth variant="filled">
                Add to Cart
              </Button>
              <ActionIcon
                aria-label="Save to Wishlist"
                size="input-sm"
                variant="outline"
              >
                <IconHeart />
              </ActionIcon>
            </Group>
            <Text c="dimmed" component={Center<'div'>} size="xs" tt="uppercase">
              Free Shipping for $50+ Orders and Free Returns
            </Text>
          </Stack>
          <Divider mt="md" />
          {product && <ProductDetails product={product} />}
        </Grid.Col>
      </Grid>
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
