import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../services/product.service";
import { Product, ProductCategory } from "../types/product";

export const PRODUCTS_QUERY_KEY = ["products"];

export function useProducts() {
  return useQuery<Product[], Error>({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: ProductService.getProducts,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}

export function useProductsByCategory(category: ProductCategory) {
  const productsQuery = useProducts();

  const filteredProducts = useMemo(() => {
    return (productsQuery.data || []).filter(
      (product) => product.category === category,
    );
  }, [productsQuery.data, category]);

  return {
    ...productsQuery,
    data: filteredProducts,
  };
}
