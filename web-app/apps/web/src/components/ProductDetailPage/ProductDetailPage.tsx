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
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';
import { use } from 'react';

import {
  Image,
  Modal,
  ProductActions,
  ProductBreadcrumbs,
  ProductCarousel,
  ProductColor,
  ProductPrice,
  ProductRating,
  ProductSize,
} from '#components';
import { CDN_BASE_URL } from '#constants';
import type {
  Product,
  ProductVariant,
  StoryblokComponentProductDetailPageStoryData,
} from '#types';

import { ProductDetails } from '../ProductDetails';
import {
  BREADCRUMBS_ANCESTORS,
  PRODUCT_IMAGES_MAP,
} from './ProductDetailPage.constants';
import {
  destructureProductContent,
  resolveMerchandisingTags,
} from './ProductDetailPage.helpers';
import { ProductSizeAnnotationOverlay } from './ProductSizeAnnotationOverlay';

interface ProductDetailPageProps {
  product: Promise<{
    productContent:
      | null
      | StoryblokComponentProductDetailPageStoryData['story'];
    productData: null | Product;
    productVariantData: null | ProductVariant;
  }>;
}

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const { productContent, productData, productVariantData } = use(product);
  const [
    isSizeGuideModalOpen,
    { close: closeSizeGuideModal, open: openSizeGuideModal },
  ] = useDisclosure(false);

  // TODO: Handle localized product name
  const resolvedProductName =
    productContent?.content?.name ?? productData?.name ?? 'Unknown Product';
  const simplifiedProductContent = productContent
    ? destructureProductContent(productContent)
    : null;
  const storyblokEditableAttributes = productContent?.content
    ? // @ts-expect-error: Index signature for type 'string' is missing in type 'StoryblokComponentProductDetailPage'
      storyblokEditable(productContent?.content)
    : {};

  // Convert product images for carousel slides
  const ProductImageSlides =
    productData?.media?.map((media, index) => {
      const localPath = media.url as keyof typeof PRODUCT_IMAGES_MAP;

      const cdnPath = PRODUCT_IMAGES_MAP[localPath];
      const cdnUrl = `${CDN_BASE_URL}${cdnPath}`;
      const fetchPriority = index === 0 ? 'high' : 'auto';

      return (
        <Image
          // @ts-expect-error: Type 'LocalizedString' is not assignable to type 'string'
          alt={media.alt || resolvedProductName}
          fetchPriority={fetchPriority}
          fit="contain"
          key={media.url}
          src={cdnUrl}
          width="auto"
        />
      );
    }) ?? [];

  const BREADCRUMBS_ITEM = {
    title: resolvedProductName,
  };

  const MERCHANDISING_TAGS = resolveMerchandisingTags(
    // @ts-expect-error: Type 'string' is not assignable to type '"new"'
    simplifiedProductContent?.merchandising_tags ?? [],
  ).join(', ');

  const SizeAnnotation = simplifiedProductContent ? (
    <ProductSize
      annotation={simplifiedProductContent.size_annotation}
      onSizeGuideClick={openSizeGuideModal}
    />
  ) : null;

  const SizeAnnotationOverlay = simplifiedProductContent ? (
    <ProductSizeAnnotationOverlay
      sizeAnnotation={simplifiedProductContent.size_annotation}
    />
  ) : null;

  const MarketingCategoryContent = simplifiedProductContent
    ? simplifiedProductContent.marketing_categories.map(
        ({ product_page_hero }) =>
          product_page_hero.map((hero) => (
            <StoryblokServerComponent blok={hero} key={hero._uid} />
          )),
      )
    : null;

  const SizeGuideModal = simplifiedProductContent?.size_guide ? (
    <Modal
      centered
      onClose={closeSizeGuideModal}
      opened={isSizeGuideModalOpen}
      size="lg"
      title={
        <Text fw={700} size="lg">
          {simplifiedProductContent.size_guide.title}
        </Text>
      }
    >
      <StoryblokServerComponent blok={simplifiedProductContent.size_guide} />
    </Modal>
  ) : null;

  return (
    <>
      <ProductBreadcrumbs
        ancestors={BREADCRUMBS_ANCESTORS}
        // @ts-expect-error: Type '{ title: LocalizedString; }' is not assignable to type '{ href?: string | undefined; title: string; }'
        item={BREADCRUMBS_ITEM}
        mb="lg"
      />

      <Grid
        {...storyblokEditableAttributes}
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
            slides={ProductImageSlides}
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
                {/* @ts-expect-error: Type 'LocalizedString' is not assignable to type 'ReactNode' */}
                <Title>{resolvedProductName}</Title>
              </Indicator>
              <ProductRating value={3.5} />
              <Text component="div" fw={500} size="lg">
                <ProductPrice price={productVariantData?.price} />
              </Text>
            </Stack>
            <ProductColor />
            {SizeAnnotation}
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

      {MarketingCategoryContent}

      {SizeGuideModal}
    </>
  );
}
