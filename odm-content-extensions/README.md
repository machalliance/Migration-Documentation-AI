# ODM Content Extensions

This directory contains proposed content-specific extensions to the [MACH Alliance's Open Data Model](https://machalliance.org/open-data-model-initiative) (ODM) that support marketing, branding, and content initiatives that live outside the product software ecosystem (e.g., PIMs and DAMs) and instead reside in a Content Management System (CMS).

## Overview

The ODM provides a standardized schema for product data, but traditional product systems (PIMs, DAMs) often don't support the rapid iteration and flexibility needed for marketing content. These proposed extensions enable:

- **Independent Content Management**: Marketing teams can create and manage product-related content (campaigns, descriptions, imagery) in a CMS without waiting for PIM updates
- **Content Augmentation**: Enrich product data with marketing campaigns, seasonal promotions, and brand-specific content
- **Faster Time-to-Market**: Content teams can move faster and independently of upstream product systems
- **Separation of Concerns**: Product data (from PIM/DAM) and marketing content (from CMS) can be managed by different teams using their preferred tools

## Architecture

The extensions propose a pattern where:

1. **Product Data** remains in the ODM-compliant system (e.g., DX Graph), containing core product information (SKU, pricing, inventory, specifications)
2. **Marketing Content** lives in a CMS (e.g., Storyblok), containing:
   - Enhanced product descriptions
   - Marketing campaigns and promotions
   - Brand-specific imagery and media
   - Size guides and product guides
   - Collection pages and category content
   - Hero sections and feature highlights
3. **Unified API** aggregates both data sources, providing a single endpoint that combines product data with associated content

## Files

This directory contains visual documentation of the proposed extensions:

- **`content-specific-extensions-to-odm.drawio`**: Source diagram file (draw.io format) showing the extension architecture
- **`content-specific-extensions-to-odm.pdf`**: PDF version of the diagram for easy viewing and sharing
- **`content-specific-extensions-to-odm.svg`**: SVG version for web embedding and high-quality rendering

These diagrams illustrate:

- How content extensions relate to the core ODM schema
- The relationship between product data and marketing content
- Integration patterns for combining CMS content with product data
- The proposed data flow from source systems to unified API

## Implementation in This Project

This proof-of-concept demonstrates the content extension pattern through:

1. **DX Engine Configuration** (`../dx-engine-config/`): Migrates product data from Magento to ODM format in DX Graph
2. **Storyblok CMS Integration**: Stores marketing content (product detail pages, collections, campaigns) in Storyblok
3. **Unified API Endpoint** (`../web-app/apps/web/src/app/api/product/[slug]/route.ts`): Aggregates product data from DX Graph and content from Storyblok in a single request
4. **Web Application** (`../web-app/`): Consumes the unified API to display products with their associated marketing content

## Benefits

- **Team Autonomy**: Marketing teams can update content without involving product data teams
- **Rapid Iteration**: Content changes can be published immediately without waiting for product system deployments
- **Content Flexibility**: Rich, structured content (hero sections, grids, features) that goes beyond simple product attributes
- **Campaign Management**: Seasonal campaigns, promotions, and marketing initiatives can be managed independently
- **Multi-Channel Support**: Same content can be reused across web, mobile, and other channels

## Related Project Components

- **DX Engine Config** (`../dx-engine-config/`): Configuration for migrating product data to ODM format
- **Web App** (`../web-app/`): Example implementation consuming the unified product + content API
- **Storyblok Plugin** (`../storyblok-plugin/`): CMS plugin for managing product-related content in Storyblok

## Notes

- These are **proposed extensions** to the ODM, not official ODM specifications
- The pattern leverages ODM's `extensions` field for custom data, but primarily relies on CMS integration for content
- The implementation demonstrates a practical approach to separating product data from marketing content while maintaining a unified API surface
