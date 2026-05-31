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
  const convexProducts = useQuery(api.products.list, {
    category: filters?.category,
    featured: filters?.featured,
    newArrival: filters?.newArrival,
    bestSeller: filters?.bestSeller,
  }) as any;

  if (convexProducts === undefined) {
    return { data: [] as Product[], isLoading: true, isFallback: false };
  }

  // Fallback to mock data if database is empty or connection fails (running offline)
  const isDbEmpty = !convexProducts || convexProducts.length === 0;
  
  let data: Product[] = isDbEmpty ? MOCK_PRODUCTS : (convexProducts as unknown as Product[]);

  // Apply filters manually only if we fall back to mock data
  if (isDbEmpty) {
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

  return { data, isLoading: false, isFallback: isDbEmpty };
};

export const useProductBySlug = (slug: string) => {
  const convexProduct = useQuery(api.products.getBySlug, { slug });

  if (convexProduct === undefined) {
    return { data: undefined as Product | undefined, isLoading: true, isFallback: false };
  }

  if (!convexProduct) {
    // Check mock
    const mock = MOCK_PRODUCTS.find((p) => p.slug === slug);
    return { data: mock, isLoading: false, isFallback: true };
  }

  return { data: convexProduct as unknown as Product, isLoading: false, isFallback: false };
};
