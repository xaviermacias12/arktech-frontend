export type ProductStatus = 'activo' | 'inactivo';
export type UserRole = 'admin' | 'vendedor';

export interface Product {
  id: string;
  nombre: string;
  sku: string;
  categoria: string;
  precioCompra: number;
  precioVenta: number;
  stock: number;
  stockMinimo: number;
  estado: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export type ProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'estado'> & {
  estado?: ProductStatus;
};

export interface ApiResponse<T> {
  data: T | null;
  status: number;
  message: string;
}

export interface CategoryStat {
  categoria: string;
  productos: number;
  stock: number;
  valor: number;
}

export interface LowStockItem {
  id: string;
  nombre: string;
  sku: string;
  stock: number;
  stockMinimo: number;
}

export interface SalePoint {
  fecha: string;
  ingresos: number;
  utilidad: number;
  ventas: number;
}

export interface DashboardStats {
  totalProductos: number;
  productosDisponibles: number;
  productosStockBajo: number;
  productosInactivos: number;
  valorInventario: number;
  utilidadBrutaPotencial: number;
  ventasRealizadas: number;
  ingresosTotales: number;
  utilidadBruta: number;
  porCategoria: CategoryStat[];
  stockBajo: LowStockItem[];
  ventasPorDia: SalePoint[];
}

export interface SaleItem {
  productoId: string;
  nombre: string;
  sku: string;
  cantidad: number;
  precioUnitario: number;
  precioCompra: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  fecha: string;
  usuario: string;
  rol: UserRole;
  items: SaleItem[];
  total: number;
  utilidad: number;
}

export interface SaleInputItem {
  productoId: string;
  cantidad: number;
}

export interface SaleInput {
  items: SaleInputItem[];
}

export interface DemoUser {
  id: string;
  nombre: string;
  email: string;
  passwordHash: string;
  rol: UserRole;
}

export interface Session {
  userId: string;
  nombre: string;
  email: string;
  rol: UserRole;
  loginAt: string;
}