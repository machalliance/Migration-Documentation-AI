# ODM Content-Specific Extensions

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
  - [Schemas](#schemas)
- [Benefits](#benefits)
- [Implementation](#implementation)
- [Notes](#notes)

## Overview

The [MACH Alliance's Open Data Model](https://machalliance.org/open-data-model-initiative) (ODM) provides a standardized schema for product data, but traditional product systems (e.g. PIMs or DAMs) often don't support the rapid iteration and flexibility needed for marketing content. This portion of the project contains proposed content-specific extensions to the ODM that enable:

- **Independent Content Management**: Marketing teams can create and manage product-related content (campaigns, descriptions, imagery) in a CMS without waiting for PIM updates
- **Content Augmentation**: Enrich product data with marketing campaigns, seasonal promotions, and brand-specific content
- **Faster Time-to-Market**: Content teams can move faster and independently of upstream product systems
- **Separation of Concerns**: Product data (from PIM/DAM) and marketing content (from CMS) can be managed by different teams using their preferred tools

## Architecture

The extensions propose a pattern where:

- **Product Data** remains in the ODM-compliant system (e.g. Conscia's DX Graph in this project), containing core product information (e.g. SKU, pricing, inventory, and specifications).
- **Marketing Content** lives in a CMS (e.g. Storyblok in this project), containing:
  - "Enhanced" product content (e.g. more detailed descriptions, custom imagery, or customer-friendly names)
  - Marketing campaigns and promotions that could be associated with specific products or product categories as needed
  - Non-traditional "marketing categories" (e.g. a sub-brand or proprietary technology) that don't make sense in a PIM
  - Auxiliary content where presentation is important:
    - Size guides and product guides (which could be associated with a product category and then automatically linked in the product detail page)
    - Collaboration pages intertwining products, people, and unique content
  - Collection or category content to display alongside products
  - Reusable "creative" pieces / design patterns (e.g. hero sections or featured product carousels)
  - Configurations for "dynamic" content (e.g. which products and which product attributes to display in a product comparison)
  - One-off imagery and media (e.g. for a flash sale or social media campaign)

Further, a **Unified API** (e.g. Conscia's DX Engine in this project) _could_ aggregate both data sources, providing a single endpoint that combines product data with associated content.

### Schemas

![Diagram of Content-Specific Extensions to ODM](/docs/assets/content-specific-extensions-to-odm-diagram.png)
_Diagram of Content-Specific Extensions to ODM_

Additional versions:

- **[`content-specific-extensions-to-odm.drawio`](./content-specific-extensions-to-odm.drawio)**: Diagram source in [Draw.io](https://www.drawio.com/) format
- **[`content-specific-extensions-to-odm.pdf`](./content-specific-extensions-to-odm.pdf)**: Diagram as PDF for easy viewing and sharing
- **[`content-specific-extensions-to-odm.svg`](./content-specific-extensions-to-odm.svg)**: Diagram as SVG for web embedding and high-quality rendering

## Benefits

- **Team Autonomy**: Marketing teams can update content without involving product data teams
- **Rapid Iteration**: Content changes can be published immediately without waiting for product system deployments
- **Content Flexibility**: Rich, structured content (hero sections, grids, features) that goes beyond simple product attributes
- **Campaign Management**: Seasonal campaigns, promotions, and marketing initiatives can be managed independently
- **Multi-Channel Support**: Same content can be reused across web, mobile, and other channels

## Implementation

This proof-of-concept project demonstrates the content extension pattern through:

1. **[DX Engine Configuration](/dx-engine-config/)**: Migrates product data from Magento to ODM format in DX Graph.
2. **[Storyblok CMS Integration](/web-app/apps/web/.storyblok)**: Stores marketing content (e.g. product detail pages, collections, and "creative" components) in Storyblok.
3. **[Unified API Endpoint](/web-app/apps/web/src/app/api/product/[slug]/route.ts)**: Utilizes DX Engine to aggregate product data from DX Graph and content from Storyblok in a single request.
4. **[Web Application](/web-app/apps/web/)** Consumes the unified API to display products with their associated marketing content

## Notes

- These are **proposed extensions** to the ODM, not official ODM specifications.
- The pattern leverages ODM's `extensions` field for custom data, but primarily relies on CMS integration for content.
- The implementation demonstrates a practical approach to separating product data from marketing content while trying to adhere to the ODM principles _and_ easing integration via a unified API endpoint.
