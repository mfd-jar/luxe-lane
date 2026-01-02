import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
}

export interface OrderTimeline {
  id: string;
  order_id: string;
  status: string;
  completed: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: string;
  total: number;
  shipping: Record<string, unknown> | null;
  tracking: string | null;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
  order_timeline?: OrderTimeline[];
}

export function useOrders() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['orders', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items(*),
          order_timeline(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Order[];
    },
    enabled: !!user,
  });
}

export function useOrder(id: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items(*),
          order_timeline(*)
        `)
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      return data as Order | null;
    },
    enabled: !!user && !!id,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const { session } = useAuth();

  return useMutation({
    mutationFn: async (orderData: {
      items: Array<{ product_id: string; quantity: number; price: number }>;
      shipping: {
        name: string;
        address: string;
        city: string;
        country: string;
        method: string;
      };
    }) => {
      const { data, error } = await supabase.functions.invoke('create-order', {
        body: orderData,
      });

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
