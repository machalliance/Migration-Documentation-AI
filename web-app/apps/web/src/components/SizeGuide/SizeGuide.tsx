import { Table } from '@mantine/core';

import type { StoryblokComponentSizeGuide } from '#types';

const elements = [
  {
    lg: '41-43',
    md: '39-41',
    name: 'Chest',
    sm: '35-39',
    xl: '43-46',
    xs: '33-35',
  },
  {
    lg: '40-44',
    md: '38-40',
    name: 'Hip',
    sm: '36-38',
    xl: '44-46',
    xs: '34-36',
  },
  {
    lg: '33-38',
    md: '32-33',
    name: 'Waist',
    sm: '28-31',
    xl: '38-41',
    xs: '27-28',
  },
];

type SizeGuideProps = StoryblokComponentSizeGuide;

export function SizeGuide({ chart, copy, footer }: SizeGuideProps) {
  const rows = elements.map((element) => (
    <Table.Tr key={element.name}>
      <Table.Td>{element.name}</Table.Td>
      <Table.Td>{element.xs}</Table.Td>
      <Table.Td>{element.sm}</Table.Td>
      <Table.Td>{element.md}</Table.Td>
      <Table.Td>{element.lg}</Table.Td>
      <Table.Td>{element.xl}</Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      {copy}
      <Table verticalSpacing="md">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>&nbsp;</Table.Th>
            <Table.Th>XS</Table.Th>
            <Table.Th>S</Table.Th>
            <Table.Th>M</Table.Th>
            <Table.Th>L</Table.Th>
            <Table.Th>XL</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
      {chart}
      {footer}
    </>
  );
}
