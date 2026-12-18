'use client';
import { useCallback, useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import { Product, ProductInput } from '@/types/product';
import { toast } from 'sonner';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const res = await productService.list();
    setProducts(res.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const create = async (input: ProductInput) => {
    const res = await productService.create(input);
    if (res.status === 201) {
      toast.success(res.message);
      await refresh();
      return true;
    }
    toast.error(res.message);
    return false;
  };

  const update = async (id: string, input: ProductInput) => {
    const res = await productService.update(id, input);
    if (res.status === 200) {
      toast.success(res.message);
      await refresh();
      return true;
    }
    toast.error(res.message);
    return false;
  };

  const remove = async (id: string) => {
    const res = await productService.remove(id);
    if (res.status === 200) {
      toast.success(res.message);
      await refresh();
      return true;
    }
    toast.error(res.message);
    return false;
  };

  return { products, loading, refresh, create, update, remove };
}