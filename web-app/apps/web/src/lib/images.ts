// EXAMPLE: /f/287348870586574/1274x1580/
const ASSSET_SIZE_REGEX = /\/f\/\d+\/(\d+)x(\d+)\//i;

export const BREAKPOINTS = {
  lg: 1200,
  md: 992,
  sm: 768,
  xl: 1400,
  xs: 576,
};

export function parseStoryblokAssetSizeFromPath(src: string) {
  const match = src.match(ASSSET_SIZE_REGEX);
  let result = null;

  if (match && match[1] !== undefined && match[2] !== undefined) {
    result = {
      height: Number.parseInt(match[2]),
      width: Number.parseInt(match[1]),
    };
  }

  return result;
}
