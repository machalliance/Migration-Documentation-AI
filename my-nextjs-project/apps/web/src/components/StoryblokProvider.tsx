'use client';

import { getStoryblokApi } from '#lib';

export function StoryblokProvider({ children }) {
  getStoryblokApi();
  return children;
}
