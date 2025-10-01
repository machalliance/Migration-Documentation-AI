import { StoryblokStory } from '@storyblok/react/rsc';

import { getStoryblokApi } from '#lib';

export default async function Page({ params }) {
  const { slug } = await params;

  const fullSlug = slug ? slug.join('/') : 'home';

  // Dynamic Product Slug
  let storySlug = fullSlug;
  let productId = null;

  if (fullSlug.startsWith('product/')) {
    console.log("It's a product detail page");
    storySlug = 'product';
    productId = fullSlug.split('/')[1];
  }

  const sbParams = {
    version: 'draft',
  };

  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(`cdn/stories/${storySlug}`, sbParams);

  console.log('Product ID:', productId);
  console.log('Fetched Story:', data);

  return <StoryblokStory customProps={{ productId }} story={data.story} />;
}
