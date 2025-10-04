import classes from './ProductDetails.module.css';

import { Accordion, List, Text } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';

interface ProductDetailsProps {
  product: {
    productDescription?: {
      ['en-US']: string;
    };
    productSku: string;
  };
}

export function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <Accordion
      chevron={<IconPlus />}
      classNames={{
        content: classes.accordionContent,
        control: classes.accordionControl,
      }}
      defaultValue="DetailsAndFit"
      transitionDuration={0}
    >
      <Accordion.Item value="DetailsAndFit">
        <Accordion.Control aria-label="Details & Fit">
          <Text fw={500} size="lg" tt="uppercase">
            Details & Fit
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          <p>
            {product.productDescription?.['en-US'] ||
              'No description available'}
          </p>
          <List>
            <List.Item>Clone or download repository from GitHub</List.Item>
            <List.Item>Install dependencies with yarn</List.Item>
            <List.Item>
              To start development server run npm start command
            </List.Item>
            <List.Item>
              Run tests to make sure your changes do not break the build
            </List.Item>
            <List.Item>Submit a pull request once you are done</List.Item>
          </List>
          <p>SKU: {product.productSku}</p>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="FabricAndCare">
        <Accordion.Control aria-label="Fabric & Care">
          <Text fw={500} size="lg" tt="uppercase">
            Fabric & Care
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora
          ratione eius officiis eligendi eos quam repellat earum, nesciunt
          beatae iusto doloremque aperiam ad animi! Debitis ullam animi odio
          quia ex!
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="ShippingAndReturns">
        <Accordion.Control aria-label="Shipping & Returns">
          <Text fw={500} size="lg" tt="uppercase">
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
