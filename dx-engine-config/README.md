# DX Engine Configuration

This directory contains the configuration and sample data for the AI-powered e-commerce data migration proof-of-concept, demonstrating how to migrate data from Magento to the MACH Alliance's Open Data Model (ODM) using [Conscia's DX Engine](https://www.conscia.ai/dx-engine) and [Anthropic's Claude](https://claude.com/product/overview) LLM.

## Overview

The `config.json` file is a complete DX Engine configuration that orchestrates the migration process. It includes:

- **Connections**: API connections to source systems (Magento), destination systems (DX Graph), and supporting services (Storyblok CMS, Claude LLM)
- **Components**: Reusable data transformation components, including:
  - AI-powered config generator that uses Claude to automatically generate mapping configurations
  - Object mappers that transform Magento product data to ODM format
  - API connectors for fetching and storing data
- **Context Fields**: Variables used throughout the migration workflow
- **Component Templates**: Reusable component patterns for common migration tasks
- **Secrets**: Encrypted credentials for API authentication (note: these are example values)

## Key Components

### AI-Powered Config Generator (`config-generator`)

This component demonstrates the core innovation of the project: using an LLM to automatically generate DX Engine mapping configurations. It takes input and output schemas and produces valid Object Mapper component configs that transform Magento data to ODM format.

### Magento to ODM Mapper (`magento-odm-mapper`)

A manually created mapper that transforms Magento product data into ODM-compliant product entities, including:

- Product metadata (name, description, SKU, pricing)
- Product variants
- Categories and relationships
- Media assets
- SEO metadata
- Related products

### Data Flow

1. **Source**: Magento REST API (`magento` connection)
2. **Transformation**: AI-generated or manually configured mappers
3. **Destination**: DX Graph (`dx-graph-universal` connection) storing data in ODM format

## Sample Data Files

This directory also contains sample Magento data in both JSON and JSONL formats:

- `magento_products.json` / `magento_products.jsonl`: Sample product data from a Magento store
- `magento_product_categories.json` / `magento_product_categories.jsonl`: Product category hierarchies
- `magento_product_categories-nested.json`: Nested category structure
- `magento_product_types.json` / `magento_product_types.jsonl`: Product type definitions
- `magento_product_link_types.json` / `magento_product_link_types.jsonl`: Product relationship types (related, upsell, crosssell)

These files serve as:

- Reference data for understanding Magento's data structure
- Test data for developing and validating mapping configurations
- Training data for the AI config generator

## Usage

This configuration can be imported into Conscia DX Engine to:

1. Set up connections to Magento, DX Graph, and other services
2. Deploy AI-powered migration workflows
3. Transform and migrate product data from Magento to ODM format
4. Integrate with Storyblok CMS for content augmentation

## Related Project Components

- **ODM Content Extensions** (`../odm-content-extensions/`): Proposed extensions to ODM for marketing/content use cases
- **Web App** (`../web-app/`): Example Next.js application that consumes migrated data via DX Engine API
- **Storyblok Plugin** (`../storyblok-plugin/`): CMS plugin for managing product-related content

## Notes

- The secrets in `config.json` are example/encrypted values and should be replaced with actual credentials in production
- The configuration uses staging endpoints for DX Engine and DX Graph
- The AI config generator component includes a comprehensive system prompt that guides Claude in generating valid DX Engine configurations
