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
  type ISbStory,
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';
import { filter, map } from 'lodash-es';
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
    productContent:
      | ISbStory<StoryblokComponentProductDetailPage>['data']
      | null;
    productData: null | Product;
    productVariantData: null | ProductVariant;
  }>;
}

export const ProductDetailPage = ({ product }: ProductDetailPageProps) => {
  const { productContent, productData, productVariantData } = use(product);
  const [
    isSizeGuideModalOpen,
    { close: closeSizeGuideModal, open: openSizeGuideModal },
  ] = useDisclosure(false);

  const simplifiedProductContent = {
    collaborations: map(
      filter(
        productContent?.story.content.collaborations,
        (collaboration) => typeof collaboration !== 'string',
      ),
      (collaboration) => collaboration.content,
    ),
    collection_hero: map(
      filter(
        productContent?.story.content.collection_hero,
        (hero) => typeof hero !== 'string',
      ),
      (hero) => hero,
    ),
    marketing_categories: map(
      filter(
        productContent?.story.content.marketing_categories ?? [],
        (category) => typeof category !== 'string',
      ),
      (category) => category.content,
    ),
    merchandising_tags: productContent?.story.content.merchandising_tags,
    size_annotation: productContent?.story.content.size_annotation,
    size_guide:
      typeof productContent?.story.content.size_guide !== 'string'
        ? productContent?.story.content.size_guide.content
        : undefined,
  };

  // Convert product images for carousel slides
  const SLIDES =
    productData?.media?.map((media, index) => {
      const localPath = media.url as keyof typeof PRODUCT_IMAGES_MAP;

      const cdnPath = PRODUCT_IMAGES_MAP[localPath];
      const cdnUrl = `${CDN_BASE_URL}${cdnPath}`;
      const fetchPriority = index === 0 ? 'high' : 'auto';

      return (
        <Image
          alt={media.alt || productData.name}
          fetchPriority={fetchPriority}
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
    simplifiedProductContent.merchandising_tags,
  ).join(', ');

  const SizeAnnotationOverlay = (
    <ProductSizeAnnotationOverlay
      sizeAnnotation={simplifiedProductContent.size_annotation}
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
        {...storyblokEditable(productContent?.story.content)}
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
              annotation={simplifiedProductContent.size_annotation}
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

      {simplifiedProductContent.marketing_categories.map(
        ({ product_page_hero }) =>
          product_page_hero.map((hero) => (
            <StoryblokServerComponent blok={hero} key={hero._uid} />
          )),
      )}

      {simplifiedProductContent.size_guide ? (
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
          <StoryblokServerComponent
            blok={simplifiedProductContent.size_guide}
          />
        </Modal>
      ) : null}
    </>
  );
};
