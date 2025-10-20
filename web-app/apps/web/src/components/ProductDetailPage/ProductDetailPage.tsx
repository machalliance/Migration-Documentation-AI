'use client';

import classes from './ProductDetailPage.module.css';

import {
  Center,
  Divider,
  Grid,
  Indicator,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { storyblokEditable } from '@storyblok/react/rsc';
import { use } from 'react';

import {
  Image,
  Modal,
  ProductActions,
  ProductBreadcrumbs,
  ProductCarousel,
  ProductCollectionHero,
  ProductColor,
  ProductPrice,
  ProductRating,
  ProductSize,
  SizeGuide,
  StoryblokRichTextWrapper,
} from '#components';
import { CDN_BASE_URL } from '#constants';
import type {
  ProductVariant,
  ProductWithDefaultVariant,
  StoryblokComponentProductDetailPage,
} from '#types';

import { ProductDetails } from '../ProductDetails';
import {
  BREADCRUMBS_ANCESTORS,
  PRODUCT_IMAGES_MAP,
} from './ProductDetailPage.constants';
import { resolveMerchandisingTags } from './ProductDetailPage.helpers';
import { ProductSizeAnnotationOverlay } from './ProductSizeAnnotationOverlay';

interface ProductDetailPageProps {
  product: Promise<{
    productContent: null | StoryblokComponentProductDetailPage;
    productData: null | ProductWithDefaultVariant;
    productVariantData: null | ProductVariant;
  }>;
}

export const ProductDetailPage = ({ product }: ProductDetailPageProps) => {
  const { productContent, productData, productVariantData } = use(product);

  const [
    isSizeGuideModalOpen,
    { close: closeSizeGuideModal, open: openSizeGuideModal },
  ] = useDisclosure(false);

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

  const BREADCRUMBS_ITEM = {
    title: productData?.name || 'No product name',
  };

  const MERCHANDISING_TAGS = resolveMerchandisingTags(
    productContent?.merchandising_tags,
  ).join(', ');

  const SizeAnnotationOverlay = (
    <ProductSizeAnnotationOverlay
      sizeAnnotation={productContent?.size_annotation}
    />
  );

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
          className={classes.productCarouselContainer}
          id="product-carousel-container"
          span={{ base: 12, md: 7 }}
        >
          <ProductCarousel
            sizeAnnotation={SizeAnnotationOverlay}
            slides={SLIDES}
          />
        </Grid.Col>
        <Grid.Col id="product-details-container" span={{ base: 12, md: 5 }}>
          <Stack gap="lg">
            <Stack gap={5}>
              {/* TODO: Support multiple tags */}
              <Indicator
                className={classes.productMerchandisingTag}
                color="accent"
                label={MERCHANDISING_TAGS}
                radius="sm"
                size="md"
              >
                <Title>{productData?.name || 'No product name'}</Title>
              </Indicator>
              <ProductRating value={3.5} />
              <Text component="div" fw={500} size="lg">
                <ProductPrice
                  price={
                    productVariantData?.price ?? {
                      amount: 0,
                      currency: 'USD',
                      precision: 2,
                      symbol: '$',
                    }
                  }
                />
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
          {productData && productVariantData && (
            <ProductDetails
              product={productData}
              productVariant={productVariantData}
            />
          )}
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
