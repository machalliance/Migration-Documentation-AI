'use client';

import type { PropsWithChildren } from 'react';

import { getStoryblokApi } from '#lib';

type StoryblokProviderProps = PropsWithChildren;

export function StoryblokProvider({ children }: StoryblokProviderProps) {
  getStoryblokApi();

  return children;
}
