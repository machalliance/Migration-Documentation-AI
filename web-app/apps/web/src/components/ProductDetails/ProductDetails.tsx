import classes from './ProductDetails.module.css';

import { Accordion, List, Text, Typography } from '@mantine/core';

import type { ProductVariant, ProductWithDefaultVariant } from '#types';

// NOTE: This is _not_ safe and is for demo purposes only.
const cleanupMagentoProductDescription = (markup: string) => {
  return markup.replace(/"/g, '').replace(/\\n/g, '');
};

interface ProductDetailsProps {
  product: ProductWithDefaultVariant;
  productVariant: ProductVariant;
}

export function ProductDetails({
  product,
  productVariant,
}: ProductDetailsProps) {
  const description =
    typeof product.description === 'string'
      ? product.description
      : product.description?.en || '';
  const productDescription = cleanupMagentoProductDescription(description);

  return (
    <Accordion
      chevronIconSize={22}
      classNames={{
        content: classes.accordionContent,
        control: classes.accordionControl,
      }}
      defaultValue="DetailsAndFit"
    >
      <Accordion.Item value="DetailsAndFit">
        <Accordion.Control aria-label="Details & Fit">
          <Text fw={500} size="lg">
            Details & Fit
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          <Typography>
            {/* TODO: Sanitize and render properly. */}
            <div
              dangerouslySetInnerHTML={{
                __html:
                  productDescription + `<p>SKU: ${productVariant.sku}</p>`,
              }}
            />
          </Typography>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="FabricAndCare">
        <Accordion.Control aria-label="Fabric & Care">
          <Text fw={500} size="lg">
            Fabric & Care
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          <List>
            <List.Item>88% Recycled Polyester</List.Item>
            <List.Item>12% Elastane </List.Item>
            <List.Item>Machine Wash Cold With Like Colors Only</List.Item>
            <List.Item>Non Chlorine Bleach When Needed</List.Item>
            <List.Item>Remove Promptly</List.Item>
            <List.Item>Tumble Dry Low</List.Item>
            <List.Item>Do Not Iron</List.Item>
          </List>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="ShippingAndReturns">
        <Accordion.Control aria-label="Shipping & Returns">
          <Text fw={500} size="lg">
            Shipping & Returns
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora
          ratione eius officiis eligendi eos quam repellat earum, nesciunt
          beatae iusto doloremque aperiam ad animi! Debitis ullam animi odio
          quia ex!
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}
