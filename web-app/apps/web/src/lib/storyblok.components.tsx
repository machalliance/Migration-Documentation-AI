import {
  type SbReactComponentsMap,
  storyblokEditable,
} from '@storyblok/react/rsc';

import {
  CollectionPage,
  Feature,
  FullHero,
  Grid,
  LinkButton,
  Page,
  SizeGuide,
  SplitHero,
} from '#components';
import type {
  StoryblokComponentCollectionPage,
  StoryblokComponentFeature,
  StoryblokComponentFullHero,
  StoryblokComponentGrid,
  StoryblokComponentLinkButton,
  StoryblokComponentPage,
  StoryblokComponentSizeGuide,
  StoryblokComponentSplitHero,
  ToSbBlokData,
} from '#types';

import {
  renderStoryblokBloks,
  renderStoryblokRichTextFields,
} from './storyblok.helpers';

export const STORYBLOK_COMPONENTS_MAP: SbReactComponentsMap = {
  'collection-page': ({
    blok,
  }: {
    blok: ToSbBlokData<StoryblokComponentCollectionPage>;
  }) => {
    const intro = renderStoryblokBloks<
      StoryblokComponentCollectionPage['intro'][number]
    >({
      bloks: blok.intro,
    });

    return (
      <CollectionPage
        {...storyblokEditable(blok)}
        intro={intro}
        title={blok.title}
      />
    );
  },
  feature: ({ blok }: { blok: ToSbBlokData<StoryblokComponentFeature> }) => {
    const media = {
      alt: blok.media?.alt ?? '',
      src: blok.media?.filename ?? '',
    };

    return (
      <Feature {...storyblokEditable(blok)} media={media} name={blok.name} />
    );
  },
  fullHero: ({ blok }: { blok: ToSbBlokData<StoryblokComponentFullHero> }) => {
    const background = {
      alt: blok.background?.alt ?? '',
      src: blok.background?.filename ?? '',
    };
    const callToAction = blok.callToAction
      ? renderStoryblokBloks<StoryblokComponentLinkButton>({
          // @ts-expect-error: Type 'StoryblokComponentLinkButton' is not assignable to type 'SbBlokData'
          bloks: blok.callToAction,
        })
      : null;
    const { copy, heading } =
      renderStoryblokRichTextFields<StoryblokComponentFullHero>({
        blok,
        fieldNames: ['copy', 'heading'],
        typographyProps: {
          color: 'var(--mantine-color-white)',
        },
      });

    return (
      <FullHero
        {...storyblokEditable(blok)}
        background={background}
        callToAction={callToAction}
        copy={copy}
        heading={heading}
      />
    );
  },
  grid: ({ blok }: { blok: ToSbBlokData<StoryblokComponentGrid> }) => {
    return <Grid {...storyblokEditable(blok)} items={blok.items} />;
  },
  linkButton: ({
    blok: { href, label, ...otherProps },
  }: {
    blok: ToSbBlokData<StoryblokComponentLinkButton>;
  }) => (
    <LinkButton {...otherProps} href={href}>
      {label}
    </LinkButton>
  ),
  page: ({ blok }: { blok: ToSbBlokData<StoryblokComponentPage> }) => {
    const body = renderStoryblokBloks<StoryblokComponentPage['body'][number]>({
      bloks: blok.body,
    });

    return <Page {...storyblokEditable(blok)} body={body} title={blok.title} />;
  },
  'product-detail-page': () => null,
  size_guide: ({
    blok,
  }: {
    blok: ToSbBlokData<StoryblokComponentSizeGuide>;
  }) => {
    const { chart, copy, footer } =
      renderStoryblokRichTextFields<StoryblokComponentSizeGuide>({
        blok,
        fieldNames: ['chart', 'copy', 'footer'],
      });

    return (
      <SizeGuide
        {...storyblokEditable(blok)}
        chart={chart}
        copy={copy}
        footer={footer}
      />
    );
  },
  splitHero: ({
    blok,
  }: {
    blok: ToSbBlokData<StoryblokComponentSplitHero>;
  }) => {
    const { copy, heading } =
      renderStoryblokRichTextFields<StoryblokComponentSplitHero>({
        blok,
        fieldNames: ['copy', 'heading'],
      });
    const media = {
      alt: blok.media?.alt ?? '',
      src: blok.media?.filename ?? '',
    };

    return (
      <SplitHero
        {...storyblokEditable(blok)}
        copy={copy}
        heading={heading}
        media={media}
      />
    );
  },
  teaser: () => null,
};
