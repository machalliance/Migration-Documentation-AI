import { StoryblokStory } from '@storyblok/react/rsc';
import { getStoryblokApi } from '@/lib/storyblok';

export default async function Page({ params }) {
	const { slug } = await params;

	let fullSlug = slug ? slug.join('/') : 'home';

	// Dynamic Product Slug
	let storySlug = fullSlug;
	let productId = null;

	if(fullSlug.startsWith('product/')) {
		console.log("It's a product detail page");
		storySlug = 'product'
		productId = fullSlug.split('/')[1];
	}

	let sbParams = {
		version: 'draft',
	};

	const storyblokApi = getStoryblokApi();
	let { data } = await storyblokApi.get(`cdn/stories/${storySlug}`, sbParams);

	console.log("Product ID:", productId);
	console.log("Fetched Story:", data);

	return <StoryblokStory story={data.story} customProps={{ productId }} />;
}
