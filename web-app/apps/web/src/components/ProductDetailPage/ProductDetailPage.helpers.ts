type MerchandisingTag = keyof typeof MERCHANDISING_TAGS_MAP;

// TODO: Retrieve via API
const MERCHANDISING_TAGS_MAP = {
  new: 'New',
} as const;

export function resolveMerchandisingTags(
  merchandisingTags: MerchandisingTag[] = [],
) {
  return merchandisingTags.map(
    (tag: MerchandisingTag) => MERCHANDISING_TAGS_MAP[tag],
  );
}
