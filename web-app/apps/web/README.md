# Example E-Commerce Web Application

This is a Next.js-based e-commerce web application demonstrating a MACH architecture "recipe" by integrating [Storyblok CMS](https://www.storyblok.com) with [Conscia DX Engine](https://www.conscia.ai/dx-engine) for unified product data and content management.

## Table of Contents

- [Overview](#overview)
- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
- [Architecture](#architecture)
  - [Project Structure](#project-structure)
  - [Page Routing](#page-routing)
  - [Product Data and Content Flow](#product-data-and-content-flow)
  - [Non-Product Content Flow](#non-product-content-flow)
  - [Features](#features)
  - [Screenshots](#screenshots)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)
- [Support](#support)

## Overview

This application is part of a proof-of-concept project for the [MACH X 2025 conference](https://machalliance.org/events/mach-x-2025-london) that showcases:

- **Unified Product Data**: Integration with Conscia DX Engine and DX Graph to fetch product data in the [MACH Alliance Open Data Model](https://machalliance.org/open-data-model-initiative) (ODM) format
- **Content Management**: Storyblok CMS integration for marketing content, product descriptions, and page content
- **Single API Pattern**: An API endpoint (`/api/product/[slug]`) that utilizes DX Engine to aggregate product data from Conscia and content from Storyblok in a single request
- **Dynamic Routing**: Support for pages, product detail pages, and collection pages with dynamic slug-based routing

## Built With

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.9.2
- **UI Library**: Mantine 8.3.7
- **CMS**: Storyblok, including [custom plugin](/storyblok-plugin/apps/field-plugins/picker-starter)
- **Analytics**: Vercel Analytics & Speed Insights
- **Styling**: CSS Modules with PostCSS

## Getting Started

### Prerequisites

- Node.js (version compatible with [Next.js 16](https://nextjs.org/docs/app/getting-started/installation#system-requirements))
- npm, yarn, or pnpm
- [Storyblok account](https://app.storyblok.com/#/signup) and space
- [Conscia DX Engine](https://www.conscia.ai/) access (for product data)

### Installation

1. Install dependencies:

    ```sh
    npm install
    ```

2. Create a `.env.local` file with the following variables, using [`.env.template`](./.env.template) as a starting point:

    | Variable | Description | Default |
    | --- | --- | --- |
    | `ANALYZE` | Set to `true` to enable Next.js bundle analysis on build. | `false` |
    | `CONSCIA_API_BASE_URL` | Base URL for Conscia API. | — |
    | `CONSCIA_API_TOKEN` | Authentication token for Conscia API. | — |
    | `CONSCIA_COMPONENT_CODE` | Component code. | — |
    | `CONSCIA_CUSTOMER_CODE` | Customer code. | — |
    | `CONSCIA_ENVIRONMENT_CODE` | Environment code. | — |
    | `NEXT_PUBLIC_URL` | URL of the application during local development. | <https://localhost:3000> |
    | `NEXT_PUBLIC_VERCEL_URL` | URL of the application when deployed on Vercel. | — |
    | `NEXT_PUBLIC_STORYBLOK_API_BASE_URL` | Storyblok API base URL, if custom. | <https://api.storyblok.com> |
    | `NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN` | Storyblok API token.<br /><br />(Found in Storyblok **Settings > Access Tokens**.) | — |
    | `STORYBLOK_IS_PREVIEW` | Whether to enable the [Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor). | false |
    | `VERCEL_AUTOMATION_BYPASS_SECRET` | Secret for bypassing [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection) when deployed on Vercel. | — |

3. Configure live preview using the [Storyblok Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor):

    1. Navigate to **Settings > Visual Editor** in the Storyblok space.
    2. Set the default environment to `https://localhost:3000/`.
    3. Save.
    4. Open any story (e.g. the "home" story).
    5. Click **Config**.
    6. Type `/` (or the appropriate path for the story) in the **Real Path**.
    7. Set the local `STORYBLOK_IS_PREVIEW` environment variable to `true`.

### Usage

#### Running Locally

Run the Next.js development server:

```sh
npm run dev
```

The application will be available at **`https`**`://localhost:3000`. (It may be necessary to accept the self-signed certificate.)

> [!WARNING]
> HTTPS is required to connect the Storyblok Visual Editor for live preview. The development server runs with `--experimental-https` flag enabled.

#### Generating Storyblok Content Types

The application uses Storyblok components for content management. Component types are generated for the Storyblok space with:

```sh
npm run cms:pull
npm run cms:generate
```

This generates TypeScript types in the [`.storyblok/types/`](./.storyblok/types/) directory based on the Storyblok component definitions.

> [!NOTE]
> These same types are made accessible alongside other custom types in [`types/`](./types/index.d.ts) and the `#types` [subpath import](https://nodejs.org/api/packages.html#subpath-imports).

#### Building for Production

```sh
npm run build
npm start
```

#### Available Scripts

- `npm run build` - Build the application for production
- `npm run cms:generate` - Generate TypeScript types from Storyblok components
- `npm run cms:pull` - Pull Storyblok component definitions
- `npm run dev` - Start development server with HTTPS
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm start` - Start production server

## Architecture

In general, this is a fairly "typical" Next.js App Router web application.

### Project Structure

```txt
src/
├── app/                   # Next.js App Router pages
│   ├── api/
│   │   └── product/       # Product API endpoint
│   ├── collection/        # CLPs and CDPs route
│   ├── product/           # PLPs and PDPs route
│   ├── [[...slug]]/       # Catchall route
│   └── layout.tsx
├── components/            # React / Mantine components
│   ├── CollectionPage/    # CLP layout
│   ├── Footer/
│   ├── Header/
│   ├── ProductDetailPage/ # PDP layout
│   └── ...                # Other components
├── lib/                   # Utility functions
│   └── images.ts          # Image optimization
│   ├── products.ts        # Product fetching logic
│   ├── storyblok.tsx      # Storyblok API configuration
└── types/
    └── openDataModel/     # ODM type definitions
```

### Page Routing

The application support the following page routes:

- **`/collection/[[...slug]]`**: Collection/category listing and detail pages
- **`/product/[[...slug]]`**: Product listing and detail pages
- **`[[...slug]]`**: Catchall for all other pages

All routes retrieve content from Storyblok. The collection and catchall routes retrieve content directly from the Storyblok Delivery API based on the given slug (e.g. "/home" or "/collection/men"), while the product route retrieves both product data _and_ content from the Conscia DX Engine API based on the given slug (e.g. "/product/jupiter-all-weather-trainer").

> [!NOTE]
> The collection and product "listing" pages (i.e. "/collection" and "/product") are not yet implemented.

### Product Data and Content Flow

1. User navigates to a product page (e.g. "/product/jupiter-all-weather-trainer").
2. The [product page component](./src/app/product/[[...slug]]/page.tsx) calls `fetchProduct` with the product slug (e.g. "jupiter-all-weather-trainer") and provides an _unresolved_ promise to the `ProductDetailPage` component.
    1. [`fetchProduct`](./src/lib/products.ts#L13) makes a request to the app's `/api/product/[slug]` endpoint, which:
        - Validates the request (NOTE: This is _not_ thorough given the PoC)
        - Calls the Conscia DX Engine API to fetch product data (stored in ODM format) from DX Graph and product content from Storyblok
        - Receives the combined response from DX Engine
    2. `fetchProduct`then "makes" a call to the Storyblok Delivery API using a custom `fetch` wrapper specified in the [initialization of the Storyblok JS client](./src/lib/storyblok.tsx#L8).
        - [`fetchWithStoryInterceptor`](./src/lib/storyblok.helpers.tsx#L31) looks for `GET` requests that include "cdn/stories/product/" in the URL and, instead of sending to the Storyblok Delivery API, returns the story previously received from DX Engine.

            NOTE: Currently, this is necessary to resolve the "references" from the primary story (i.e. the product content) to any related stories (e.g. marketing components). Otherwise the application would need to resolve the references on its own as Storyblok doesn't currently provide a way to do so independently of an API call.

        - The Storyblok JS client processes the story, and its references, resulting in content ready for rendering.
    3. `fetchProduct` returns the transformed content, product data, and product default variant data.
3. The [`ProductDetailPage` component](./src/components/ProductDetailPage/ProductDetailPage.tsx):
    1. waits for the `fetchProduct` promise it received as a prop to resolve
    2. merges any product content that should override product data fields (e.g. `name`)
    3. renders the product data **and** any content defined within Storyblok, including:
        - product-specific content (e.g. a "merchandising tag" like "New")
        - content (e.g. a split hero banner) associated with a "marketing category" (e.g. "Lighter Than Air") that is associated with the product

> [!TIP]
> The `/api/product/[slug]` endpoint could be replaced with the same logic occuring in a Server Component. This would eliminate the network request that the app makes to its API endpoint.

### Non-Product Content Flow

1. User navigates to a page (e.g. "/" or "/collection/men").
2. The [catchall page component](./src/app/[[...slug]]/page.tsx) or [collection page component](./src/app/collection/[[...slug]]/page.tsx) passes the slug (e.g. "/collection/men") to the `Story` component.
3. [`Story` component](./src/components/Story/Story.tsx), retrieves the content via the Storyblok JS client and then utilizes Storyblok's React components to render it.

> [!NOTE]
> The React components are intentionally [decoupled from the Storyblok implementation](./src/lib/storyblok.components.tsx).

### Features

- Dynamic page routing with Next.js and Storyblok
- Product Detail pages with unified data from Conscia and Storyblok
- Collection/category Pages
- Responsive design using the Mantine component library
- Next.js-based image optimization coupled with [Storyblok's Image Service](https://www.storyblok.com/docs/api/image-service)
- TypeScript support, including generated Storyblok types
- Error boundaries and loading states
- Vercel Analytics and Speed Insights integration

### Screenshots

| Product Detail Page  | Product Detail Page With Storyblok Content |
|---|---|
| ![Screenshot of Product Detail Page](/docs/assets/webapp-product-detail-wo-integrated-content.png) | ![Screenshot of Product Detail Page Augmented With Storyblok Content](/docs/assets/webapp-product-detail.png) |

![Screenshot of Product Detail Page With Annotations](/docs/assets/webapp-product-detail-w-annotations.png)
_Annotated Product Detail Page Augmented **With** Storyblok Content_

## Deployment

The application is configured for deployment on Vercel (see [`vercel.json`](./vercel.json)), but could be deployed on Netlify with some modifications.

Ensure all environment variables are set in the deployment platform's environment settings.

## Troubleshooting

[TK]

## Resources

- [Conscia DX Engine](https://www.conscia.ai/dx-engine)
- [Conscia DX Graph](https://www.conscia.ai/dx-graph)
- [MACH Alliance Open Data Model](https://github.com/machalliance/standards/tree/main)
- [Mantine Documentation](https://mantine.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [Storyblok Documentation](https://www.storyblok.com/docs)

## Support

For issues or questions related to this project, please refer to the main project [README](/README.md) or contact the project maintainers.
