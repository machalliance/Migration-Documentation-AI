import { Flex, Text } from '@mantine/core';
import { type IconProps, IconTopologyStarRing } from '@tabler/icons-react';

import { Link } from '#components';

import { COMPANY_NAME } from './constants';

export function Logo(props: IconProps) {
  return (
    <div>
      <Link c="inherit" href="/" underline="never">
        <Flex align="center" gap={'var(--mantine-spacing-xs)'}>
          <IconTopologyStarRing {...props} />
          <Text fw="bold" inline>
            {COMPANY_NAME}
          </Text>
        </Flex>
      </Link>
    </div>
  );
}
