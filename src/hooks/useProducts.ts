import { useState, useEffect } from "react";
import { MOCK_PRODUCTS } from "../store/mockData";
import type { Product } from "../store/mockData";

// Load products from localStorage or default to MOCK_PRODUCTS
export const getLocalProducts = (): Product[] => {
  const stored = localStorage.getItem("aurora-products-catalog");
  if (!stored) {
    localStorage.setItem("aurora-products-catalog", JSON.stringify(MOCK_PRODUCTS));
    return MOCK_PRODUCTS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return MOCK_PRODUCTS;
  }
};

// Save products to localStorage
export const saveLocalProducts = (products: Product[]) => {
  localStorage.setItem("aurora-products-catalog", JSON.stringify(products));
  // Dispatch a custom event to notify other components/hooks of changes
  window.dispatchEvent(new Event("aurora-products-changed"));
};

export const useProductsList = (filters?: {
  category?: string;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}) => {
  const [products, setProducts] = useState<Product[]>(getLocalProducts());

  useEffect(() => {
    const handleProductsChange = () => {
      setProducts(getLocalProducts());
    };
    window.addEventListener("aurora-products-changed", handleProductsChange);
    return () => {
      window.removeEventListener("aurora-products-changed", handleProductsChange);
    };
  }, []);

  let filteredData = products;

  // Apply filters manually
  if (filters?.category && filters.category !== "all") {
    filteredData = filteredData.filter((p) => p.category === filters.category);
  }
  if (filters?.featured !== undefined) {
    filteredData = filteredData.filter((p) => p.featured === filters.featured);
  }
  if (filters?.newArrival !== undefined) {
    filteredData = filteredData.filter((p) => p.newArrival === filters.newArrival);
  }
  if (filters?.bestSeller !== undefined) {
    filteredData = filteredData.filter((p) => p.bestSeller === filters.bestSeller);
  }

  return { data: filteredData, isLoading: false, isFallback: true };
};

export const useProductBySlug = (slug: string) => {
  const [products, setProducts] = useState<Product[]>(getLocalProducts());

  useEffect(() => {
    const handleProductsChange = () => {
      setProducts(getLocalProducts());
    };
    window.addEventListener("aurora-products-changed", handleProductsChange);
    return () => {
      window.removeEventListener("aurora-products-changed", handleProductsChange);
    };
  }, []);

  const product = products.find((p) => p.slug === slug);
  return { data: product, isLoading: false, isFallback: true };
};
