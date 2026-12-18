import { ApiResponse, Sale, SaleInput, Session, SaleItem } from '@/types/product';
import { Product } from '@/types/product';

const PRODUCTS_KEY = 'arktech_products';
const SALES_KEY = 'arktech_sales';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

function readProducts(): Product[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(PRODUCTS_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as Product[]; } catch { return []; }
}
function writeProducts(products: Product[]) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}
function readSales(): Sale[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(SALES_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as Sale[]; } catch { return []; }
}
function writeSales(sales: Sale[]) {
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
}

export const saleService = {
  async list(): Promise<ApiResponse<Sale[]>> {
    await delay();
    const sales = readSales().sort((a, b) => b.fecha.localeCompare(a.fecha));
    return { data: sales, status: 200, message: 'OK' };
  },

  async getById(id: string): Promise<ApiResponse<Sale>> {
    await delay();
    const sale = readSales().find((s) => s.id === id);
    if (!sale) return { data: null, status: 404, message: 'Venta no encontrada' };
    return { data: sale, status: 200, message: 'OK' };
  },

  async create(input: SaleInput, session: Session): Promise<ApiResponse<Sale>> {
    await delay();
    if (!input.items?.length) {
      return { data: null, status: 400, message: 'La venta debe incluir al menos un producto' };
    }
    const products = readProducts();

    // Validar todo antes de escribir (atomicidad simulada)
    const prepared: SaleItem[] = [];
    const stockDelta = new Map<string, number>();

    for (const item of input.items) {
      if (item.cantidad <= 0) {
        return { data: null, status: 400, message: 'La cantidad debe ser mayor a 0' };
      }
      const p = products.find((x) => x.id === item.productoId);
      if (!p) return { data: null, status: 404, message: `Producto no encontrado` };
      if (p.estado !== 'activo') {
        return { data: null, status: 400, message: `El producto "${p.nombre}" está inactivo` };
      }
      const already = stockDelta.get(p.id) ?? 0;
      if (p.stock - already < item.cantidad) {
        return { data: null, status: 409, message: `Stock insuficiente para "${p.nombre}" (disponible: ${p.stock - already})` };
      }
      stockDelta.set(p.id, already + item.cantidad);
      prepared.push({
        productoId: p.id,
        nombre: p.nombre,
        sku: p.sku,
        cantidad: item.cantidad,
        precioUnitario: p.precioVenta,
        precioCompra: p.precioCompra,
        subtotal: p.precioVenta * item.cantidad,
      });
    }

    // Aplicar descuento de stock y guardar venta
    for (const [id, qty] of stockDelta.entries()) {
      const p = products.find((x) => x.id === id)!;
      p.stock -= qty;
      p.updatedAt = new Date().toISOString();
    }
    writeProducts(products);

    const total = prepared.reduce((s, i) => s + i.subtotal, 0);
    const utilidad = prepared.reduce((s, i) => s + (i.precioUnitario - i.precioCompra) * i.cantidad, 0);

    const sale: Sale = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      fecha: new Date().toISOString(),
      usuario: session.nombre,
      rol: session.rol,
      items: prepared,
      total,
      utilidad,
    };

    const sales = readSales();
    sales.push(sale);
    writeSales(sales);

    return { data: sale, status: 201, message: 'Venta registrada' };
  },
};