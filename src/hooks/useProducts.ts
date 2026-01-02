import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Product {
  id: string;
  seller_id: string | null;
  category_id: string | null;
  title: string;
  description: string | null;
  price: number;
  original_price: number | null;
  images: string[];
  stock: number;
  rating: number;
  review_count: number;
  featured: boolean;
  tags: string[];
  sold: number;
  created_at: string;
  updated_at: string;
}

export function useProducts(options?: {
  featured?: boolean;
  categoryId?: string;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ['products', options],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*');

      if (options?.featured) {
        query = query.eq('featured', true);
      }

      if (options?.categoryId) {
        query = query.eq('category_id', options.categoryId);
      }

      if (options?.search) {
        query = query.ilike('title', `%${options.search}%`);
      }

      if (options?.limit) {
        query = query.limit(options.limit);
      }

      query = query.order('created_at', { ascending: false });

      const { data, error } = await query;

      if (error) throw error;
      return data as Product[];
    },
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      return data as Product | null;
    },
    enabled: !!id,
  });
}
