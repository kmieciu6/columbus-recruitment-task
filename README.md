# Columbus Recruitment Task

A product listing page built with Next.js, TypeScript and CSS Modules.

The application fetches product data from a protected REST API, displays a list of products, handles product promotions, and includes a simple cart badge updated after a fake add-to-cart request.

## Features

- Product listing fetched asynchronously from REST API
- Header with logo and cart icon
- Product cards with:
    - image
    - title
    - description
    - brand name
    - price
    - promotion information
    - discounted price
    - add-to-cart button
- Fake add-to-cart request with loading state
- Cart badge updated after adding products
- TypeScript types generated from JSON Schema
- Fallback state for missing or unavailable product images
- Environment variables used for API configuration

## Tech Stack

- Next.js
- React
- TypeScript
- CSS Modules
- json-schema-to-typescript

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/kmieciu6/columbus-recruitment-task.git

cd columbus-recruitment-task
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
PRODUCTS_API_URL=
PRODUCTS_API_KEY=
```

Example:

```env
PRODUCTS_API_URL=https://example.com/products
PRODUCTS_API_KEY=your-api-key
```

The API key is used only on the server side and is not exposed as a public `NEXT_PUBLIC_*` variable.

### 4. Generate TypeScript types

The API data model is described in the JSON Schema file. Types can be regenerated with:

```bash
npm run generate:types
```

This generates TypeScript definitions used across the project.

### 5. Run the development server

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

### 6. Build the project

```bash
npm run build
```

## API Data Fetching

Product data is fetched in a server-side function:

```ts
getProductsPageData()
```

The API URL and API key are read from environment variables:

```env
PRODUCTS_API_URL
PRODUCTS_API_KEY
```

The request includes the required `x-api-key` header.

## Cart Logic

The cart state is handled with React Context.

When the user clicks the `Add to cart` button:

1. The button enters a loading state.
2. A fake request is triggered.
3. The cart state is updated.
4. The cart badge in the header is increased.

Only the number of items is displayed, as required by the assignment.

## Image Handling

Product images are rendered through a small wrapper component.

If the image URL is missing or the image fails to load, a fallback placeholder is displayed instead of breaking the UI.

## Notes

During implementation, the API response was verified against the provided JSON Schema. The image source field in the actual API response uses `url`, so the local schema/types were aligned with the real response before using them in the application.

## Available Scripts

```bash
npm run dev
```

Runs the development server.

```bash
npm run build
```

Builds the application for production.

```bash
npm run start
```

Starts the production server.

```bash
npm run generate:types
```

Generates TypeScript types from the JSON Schema.