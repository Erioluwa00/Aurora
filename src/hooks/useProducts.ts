import { useState, useEffect } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { MOCK_PRODUCTS } from "../store/mockData";
import type { Product } from "../store/mockData";

export const useProductsList = (filters?: {
  category?: string;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}) => {
  const convexUrl = import.meta.env.VITE_CONVEX_URL;
  const [useFallback, setUseFallback] = useState(!convexUrl);

  useEffect(() => {
    if (!convexUrl) return;

    // Set a 1.5-second timeout to fall back to mock data if the Convex server is unreachable
    const timer = setTimeout(() => {
      setUseFallback(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [convexUrl]);

  // Always pass the valid query reference to prevent null lookup crashes in useQuery
  const convexProducts = useQuery(api.products.list, {
    category: filters?.category,
    featured: filters?.featured,
    newArrival: filters?.newArrival,
    bestSeller: filters?.bestSeller,
  }) as any;

  // Show loading spinner only while waiting for Convex before timeout
  if (convexProducts === undefined && !useFallback) {
    return { data: [] as Product[], isLoading: true, isFallback: false };
  }

  const isDbEmpty = !convexProducts || convexProducts.length === 0;
  const activeFallback = useFallback || isDbEmpty;
  
  let data: Product[] = activeFallback ? MOCK_PRODUCTS : (convexProducts as unknown as Product[]);

  // Apply filters manually when utilizing fallback data
  if (activeFallback) {
    if (filters?.category) {
      data = data.filter((p) => p.category === filters.category);
    }
    if (filters?.featured !== undefined) {
      data = data.filter((p) => p.featured === filters.featured);
    }
    if (filters?.newArrival !== undefined) {
      data = data.filter((p) => p.newArrival === filters.newArrival);
    }
    if (filters?.bestSeller !== undefined) {
      data = data.filter((p) => p.bestSeller === filters.bestSeller);
    }
  }

  return { data, isLoading: false, isFallback: activeFallback };
};

export const useProductBySlug = (slug: string) => {
  const convexUrl = import.meta.env.VITE_CONVEX_URL;
  const [useFallback, setUseFallback] = useState(!convexUrl);

  useEffect(() => {
    if (!convexUrl) return;

    const timer = setTimeout(() => {
      setUseFallback(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [convexUrl]);

  // Always pass the valid query reference to prevent null lookup crashes in useQuery
  const convexProduct = useQuery(api.products.getBySlug, { slug: slug || "" }) as any;

  if (convexProduct === undefined && !useFallback) {
    return { data: undefined as Product | undefined, isLoading: true, isFallback: false };
  }

  const activeFallback = useFallback || !convexProduct;

  if (activeFallback) {
    const mock = MOCK_PRODUCTS.find((p) => p.slug === slug);
    return { data: mock, isLoading: false, isFallback: true };
  }

  return { data: convexProduct as unknown as Product, isLoading: false, isFallback: false };
};
