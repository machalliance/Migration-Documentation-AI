# Example E-Commerce Web Application

This is a Next.js-based e-commerce web application demonstrating a MACH architecture "recipe" by integrating [Storyblok CMS](https://www.storyblok.com) with [Conscia DX Engine](https://www.conscia.ai/dx-engine) for unified product data and content management.

## Table of Contents

- [Overview](#overview)
  - [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Setup](#installation--setup)
  - [Building for Production](#building-for-production)
  - [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
  - [Page Routing](#page-routing)
  - [Product Data Flow](#product-data-flow)
  - [Content Management](#content-management)
- [Features](#features)
- [Configuration](#configuration)
  - [Storyblok Components](#storyblok-components)
  - [Custom Image Loader](#custom-image-loader)
- [Deployment](#deployment)
- [Resources](#resources)
- [Support](#support)

## Overview

This application is part of a proof-of-concept project for the [MACH X 2025 conference](https://machalliance.org/events/mach-x-2025-london) that showcases:

- **Unified Product Data**: Integration with Conscia DX Engine/Graph to fetch product data in the [MACH Alliance Open Data Model](https://machalliance.org/open-data-model-initiative) (ODM) format
- **Content Management**: Storyblok CMS integration for marketing content, product descriptions, and page content
- **Single API Pattern**: A unified API endpoint (`/api/product/[slug]`) that aggregates product data from Conscia and content from Storyblok in a single request
- **Dynamic Routing**: Support for pages, product detail pages, and collection pages with dynamic slug-based routing

### Screenshots

![Screenshot of Product Detail Page](/docs/assets/webapp-product-detail.png)
_Screenshot of a Product Detail Page_

![Screenshot of Collection Page](/docs/assets/webapp-collection.png)
_Screenshot of a Collection Page_

## Tech Stack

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

### Installation & Setup

1. Install dependencies:

    ```sh
    npm install
    ```

2. Create a `.env.local` file with the following variables, using [`.env.template`](./.env.template) as a starting point:

   #### Conscia

    - `CONSCIA_API_BASE_URL` - Base URL for Conscia API.
    - `CONSCIA_API_TOKEN` - Authentication token for Conscia API.
    - `CONSCIA_COMPONENT_CODE` - Component code.
    - `CONSCIA_CUSTOMER_CODE` - Customer code.
    - `CONSCIA_ENVIRONMENT_CODE` - Environment code

   #### App & Vercel

    - `ANALYZE` - Set to `true` to enable Next.js bundle analysis on build. Optional.
    - `NEXT_PUBLIC_URL` - URL of the application during local development.
    - `NEXT_PUBLIC_VERCEL_URL` - URL of the application when deployed on Vercel.
    - `VERCEL_AUTOMATION_BYPASS_SECRET` - Secret for bypassing [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection) when deployed on Vercel.

   #### Storyblok

    - `NEXT_PUBLIC_STORYBLOK_API_BASE_URL` - Storyblok API base URL, if custom.
    - `NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN` - Storyblok API token. (Found in Storyblok **Settings > Access Tokens**.)

3. Configure live preview using the [Storyblok Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor):

    1. Navigate to **Settings > Visual Editor** in the Storyblok space.
    2. Set the default environment to `https://localhost:3000/`.
    3. Save.
    4. Open any story (e.g. the "home" story).
    5. Click **Config**.
    6. Type `/` in the **Real path** (or the appropriate path for your story).

4. Run the development server:

    ```sh
    npm run dev
    ```

    The application will be available at `**https**://localhost:3000`. (It may be necessary to accept the self-signed certificate.)

    > [!IMPORTANT]
    > HTTPS is required to connect the Storyblok Visual Editor for live preview. The development server runs with `--experimental-https` flag enabled.

### Building for Production

```sh
npm run build
npm start
```

### Available Scripts

- `npm run build` - Build the application for production
- `npm run cms:generate` - Generate TypeScript types from Storyblok components
- `npm run cms:pull` - Pull Storyblok component definitions
- `npm run dev` - Start development server with HTTPS
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm start` - Start production server

## Project Structure

```text
src/
├── app/                   # Next.js App Router pages
│   ├── api/               # API routes
│   │   └── product/       # Product API endpoint
│   ├── collection/        # Collection landing and detail pages
│   ├── product/           # Product landing and detail pages
│   ├── [[...slug]]/       # Dynamic page routing (Storyblok pages)
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── Footer/            # Site footer
│   ├── Header/            # Site header and navigation
│   ├── ProductDetailPage/ # Product detail page component
│   └── ...                # Other components
├── lib/                   # Utility functions
│   ├── storyblok.tsx      # Storyblok API configuration
│   ├── products.ts        # Product fetching logic
│   └── images.ts          # Image optimization
└── types/                 # TypeScript type definitions
    └── openDataModel/     # ODM type definitions
```

## How It Works

### Page Routing

The application uses Next.js App Router with dynamic routing:

- **`[[...slug]]`** - Catches all routes and renders Storyblok pages dynamically
- **`/collection/[[...slug]]`** - Collection/category pages
- **`/product/[[...slug]]`** - Product detail pages that fetch product data from Conscia and content from Storyblok

NOTE: The collection and product "landing pages" (i.e. "/collection" and "/product") are not implemented.

### Product Data Flow

1. User navigates to a product page (e.g., `/product/example-product-slug`)
2. The page component calls `fetchProduct(productId)`
3. `fetchProduct` makes a request to `/api/product/[slug]`
4. The API route:
   - Validates the request
   - Calls Conscia API to fetch product data in ODM format
   - Returns product data and associated Storyblok content references
5. The frontend resolves Storyblok content references using the Storyblok API
6. Product data and content are combined and rendered

### Content Management

- **Storyblok** is used for:
  - Page content (hero sections, grids, features, etc.)
  - Product marketing content (descriptions, images, campaigns)
  - Navigation and site structure
- Content is fetched using the Storyblok Delivery API
- The Visual Editor allows content editors to preview changes in real-time

## Features

- ✅ Dynamic page routing with Storyblok
- ✅ Product detail pages with unified data from Conscia and Storyblok
- ✅ Collection/category pages
- ✅ Responsive design with Mantine UI components
- ✅ Image optimization with custom loader
- ✅ TypeScript support with generated Storyblok types
- ✅ Error boundaries and loading states
- ✅ SEO-friendly metadata
- ✅ Vercel Analytics and Speed Insights integration

## Configuration

### Storyblok Components

The application uses Storyblok components for content management. Component types are generated from your Storyblok space:

```sh
npm run cms:pull
npm run cms:generate
```

This generates TypeScript types in the [`.storyblok/types/`](./.storyblok/types/) directory based on your Storyblok component definitions.

> [!NOTE]
> These same types are made accessible alongside other custom types in [`types/`](./types/index.d.ts) and the `#types` [subpath import](https://nodejs.org/api/packages.html#subpath-imports).

### Custom Image Loader

The application uses a [custom image loader](./src/lib/images.ts) that supports:

- Local images from [`assets/images/`](./public/assets/images)
- Storyblok CDN images from `a.storyblok.com`

## Deployment

The application is configured for deployment on Vercel (see [`vercel.json`](./vercel.json)), but could be deployed on Netlify with some modifications.

Ensure all environment variables are set in the deployment platform's environment settings.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Storyblok Documentation](https://www.storyblok.com/docs)
- [Mantine Documentation](https://mantine.dev)
- [MACH Alliance Open Data Model](https://github.com/machalliance/standards/tree/main)
- [Conscia DX Engine](https://www.conscia.ai/dx-engine)

## Support

For issues or questions related to this project, please refer to the main project README or contact the project maintainers.
