'use client';
import { storyblokEditable } from '@storyblok/react/rsc';
import React, { useEffect, useState } from 'react';

export const ProductDetailPage = ({ blok, customProps }) => {
  const { productId } = customProps || {};

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!productId) {
      setError(
        'No productId provided. Try /product/showman or hobbit-123 or mealprep',
      );
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch(
          'https://query-staging.conscia.io/api/experience/components/_query',
          {
            body: JSON.stringify({
              componentCodes: ['merge-book-product-data'],
              context: {
                productTypeId: '6eb9f35c-d8ed-4120-8c10-49de4900a056',
              },
            }),
            headers: {
              Authorization:
                'Bearer eyJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3NTkxNjQ2MzQsImh0dHBzOi8vY29uc2NpYS5pby9keGVuZ2luZV9hY2wiOnsibWFjaC1haS1wb2NzIjp7IkBRVUVSWSI6dHJ1ZX19LCJlbWFpbCI6Im1hY2hAY29uc2NpYS5haSJ9.82bcOUs0gcWAmSgeHmarZk6Vr2vqidGQ-YPxzQhrbVI',
              'Content-Type': 'application/json',
              'x-customer-code': 'mach-ai-pocs',
              'x-environment-code': 'sample-stitch-data-datatransformation',
            },
            method: 'POST',
          },
        );

        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await res.json();

        console.log('Fetched product data:', data);

        // Find matching product by productSku or productId
        const products =
          data.components?.['merge-book-product-data']?.response || [];

        // Try to find by SKU or by productId
        const matchedProduct = products.find(
          (p) => p.productSku === productId || p.productId === productId,
        );

        if (matchedProduct) {
          setProduct(matchedProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [productId]);

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div {...storyblokEditable(blok)}>
      <h1>{product.productName?.['en-US'] || 'No product name'}</h1>
      <p>
        {product.productDescription?.['en-US'] || 'No description available'}
      </p>
      <p>SKU: {product.productSku}</p>
      {/* Add more product fields as needed */}
    </div>
  );
};
