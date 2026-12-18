import { Product, ProductInput } from '@/types/product';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateProduct(
  input: ProductInput,
  existing: Product[],
  currentId?: string
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.nombre?.trim()) errors.nombre = 'El nombre es obligatorio';
  if (!input.sku?.trim()) errors.sku = 'El SKU es obligatorio';
  if (!input.categoria?.trim()) errors.categoria = 'La categoría es obligatoria';

  if (input.precioCompra < 0) errors.precioCompra = 'El precio de compra no puede ser negativo';
  if (input.precioVenta < 0) errors.precioVenta = 'El precio de venta no puede ser negativo';
  if (input.stock < 0) errors.stock = 'El stock no puede ser negativo';
  if (input.stockMinimo < 0) errors.stockMinimo = 'El stock mínimo no puede ser negativo';

  if (input.precioVenta < input.precioCompra) {
    errors.precioVenta = 'El precio de venta no puede ser menor al de compra';
  }

  const skuDuplicado = existing.some(
    (p) => p.sku.toLowerCase() === input.sku.trim().toLowerCase() && p.id !== currentId
  );
  if (skuDuplicado) errors.sku = 'Ya existe un producto con ese SKU';

  return { valid: Object.keys(errors).length === 0, errors };
}