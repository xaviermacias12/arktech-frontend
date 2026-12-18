import {
  Product,
  ProductInput,
  ApiResponse,
  DashboardStats,
  CategoryStat,
  SalePoint,
} from "@/types/product";
import { validateProduct } from "@/lib/validations";

const STORAGE_KEY = "arktech_products";
const SALES_KEY = "arktech_sales";

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

function readProducts(): Product[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return seedProducts();
  try {
    return JSON.parse(raw) as Product[];
  } catch {
    return [];
  }
}

function writeProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function seedProducts(): Product[] {
  const now = new Date().toISOString();
  const seed: Product[] = [
    {
      id: "p1",
      nombre: "Laptop Dell Inspiron 15",
      sku: "LAP-001",
      categoria: "Portátiles",
      precioCompra: 450,
      precioVenta: 649,
      stock: 12,
      stockMinimo: 4,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p2",
      nombre: 'MacBook Air M2 13"',
      sku: "LAP-002",
      categoria: "Portátiles",
      precioCompra: 850,
      precioVenta: 1199,
      stock: 5,
      stockMinimo: 3,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p3",
      nombre: "Lenovo IdeaPad 3",
      sku: "LAP-003",
      categoria: "Portátiles",
      precioCompra: 320,
      precioVenta: 479,
      stock: 2,
      stockMinimo: 5,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p4",
      nombre: "ASUS ROG Strix G16",
      sku: "LAP-004",
      categoria: "Portátiles",
      precioCompra: 1100,
      precioVenta: 1599,
      stock: 7,
      stockMinimo: 3,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p5",
      nombre: 'Monitor LG 24" Full HD',
      sku: "MON-001",
      categoria: "Monitores",
      precioCompra: 120,
      precioVenta: 189,
      stock: 15,
      stockMinimo: 5,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p6",
      nombre: 'Monitor Samsung 27" 4K',
      sku: "MON-002",
      categoria: "Monitores",
      precioCompra: 280,
      precioVenta: 419,
      stock: 4,
      stockMinimo: 4,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p7",
      nombre: 'Monitor Gamer 144Hz 27"',
      sku: "MON-003",
      categoria: "Monitores",
      precioCompra: 210,
      precioVenta: 329,
      stock: 0,
      stockMinimo: 3,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p8",
      nombre: "Teclado mecánico RGB",
      sku: "PER-001",
      categoria: "Periféricos",
      precioCompra: 45,
      precioVenta: 89,
      stock: 25,
      stockMinimo: 10,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p9",
      nombre: "Mouse inalámbrico Logitech",
      sku: "PER-002",
      categoria: "Periféricos",
      precioCompra: 18,
      precioVenta: 35,
      stock: 3,
      stockMinimo: 8,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p10",
      nombre: "Diadema HyperX Cloud II",
      sku: "PER-003",
      categoria: "Periféricos",
      precioCompra: 55,
      precioVenta: 99,
      stock: 10,
      stockMinimo: 5,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p11",
      nombre: "Webcam Logitech C920",
      sku: "PER-004",
      categoria: "Periféricos",
      precioCompra: 40,
      precioVenta: 79,
      stock: 6,
      stockMinimo: 4,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p12",
      nombre: "SSD NVMe 1TB Kingston",
      sku: "COM-001",
      categoria: "Componentes",
      precioCompra: 65,
      precioVenta: 109,
      stock: 30,
      stockMinimo: 10,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p13",
      nombre: "RAM DDR4 16GB Corsair",
      sku: "COM-002",
      categoria: "Componentes",
      precioCompra: 55,
      precioVenta: 95,
      stock: 8,
      stockMinimo: 10,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p14",
      nombre: "Tarjeta gráfica RTX 4060",
      sku: "COM-003",
      categoria: "Componentes",
      precioCompra: 320,
      precioVenta: 449,
      stock: 1,
      stockMinimo: 2,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p15",
      nombre: "Hub USB-C 7 puertos",
      sku: "ACC-001",
      categoria: "Accesorios",
      precioCompra: 22,
      precioVenta: 45,
      stock: 20,
      stockMinimo: 5,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p16",
      nombre: "Base refrigerante para portátil",
      sku: "ACC-002",
      categoria: "Accesorios",
      precioCompra: 12,
      precioVenta: 29,
      stock: 14,
      stockMinimo: 6,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p17",
      nombre: 'Maletín antishock 15.6"',
      sku: "ACC-003",
      categoria: "Accesorios",
      precioCompra: 18,
      precioVenta: 39,
      stock: 0,
      stockMinimo: 5,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p18",
      nombre: "Router TP-Link AX3000",
      sku: "RED-001",
      categoria: "Redes",
      precioCompra: 75,
      precioVenta: 129,
      stock: 9,
      stockMinimo: 3,
      estado: "activo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p19",
      nombre: "Impresora HP DeskJet (descontinuada)",
      sku: "IMP-001",
      categoria: "Impresión",
      precioCompra: 60,
      precioVenta: 99,
      stock: 4,
      stockMinimo: 2,
      estado: "inactivo",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "p20",
      nombre: "Escáner Canon LIDE (descontinuado)",
      sku: "ESC-001",
      categoria: "Impresión",
      precioCompra: 45,
      precioVenta: 79,
      stock: 2,
      stockMinimo: 2,
      estado: "inactivo",
      createdAt: now,
      updatedAt: now,
    },
  ];
  writeProducts(seed);
  return seed;
}

function seedSales() {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(SALES_KEY)) return;

  const day = (n: number) =>
    new Date(Date.now() - 1000 * 60 * 60 * 24 * n).toISOString();

  const mk = (
    id: string,
    fecha: string,
    usuario: string,
    rol: "admin" | "vendedor" | "cliente",
    items: {
      productoId: string;
      nombre: string;
      sku: string;
      cantidad: number;
      precioUnitario: number;
      precioCompra: number;
    }[],
  ) => {
    const prepared = items.map((i) => ({
      ...i,
      subtotal: i.precioUnitario * i.cantidad,
    }));
    const total = prepared.reduce((s, i) => s + i.subtotal, 0);
    const utilidad = prepared.reduce(
      (s, i) => s + (i.precioUnitario - i.precioCompra) * i.cantidad,
      0,
    );
    return { id, fecha, usuario, rol, items: prepared, total, utilidad };
  };

  const sales = [
    mk("s1", day(0), "Admin ArkTech", "admin", [
      {
        productoId: "p1",
        nombre: "Laptop Dell Inspiron 15",
        sku: "LAP-001",
        cantidad: 1,
        precioUnitario: 649,
        precioCompra: 450,
      },
    ]),
    mk("s2", day(0), "Vendedor Demo", "vendedor", [
      {
        productoId: "p8",
        nombre: "Teclado mecánico RGB",
        sku: "PER-001",
        cantidad: 2,
        precioUnitario: 89,
        precioCompra: 45,
      },
    ]),
    mk("s3", day(1), "Admin ArkTech", "admin", [
      {
        productoId: "p5",
        nombre: 'Monitor LG 24" Full HD',
        sku: "MON-001",
        cantidad: 2,
        precioUnitario: 189,
        precioCompra: 120,
      },
    ]),
    mk("s4", day(2), "Vendedor Demo", "vendedor", [
      {
        productoId: "p12",
        nombre: "SSD NVMe 1TB Kingston",
        sku: "COM-001",
        cantidad: 3,
        precioUnitario: 109,
        precioCompra: 65,
      },
    ]),
    mk("s5", day(2), "Admin ArkTech", "admin", [
      {
        productoId: "p10",
        nombre: "Diadema HyperX Cloud II",
        sku: "PER-003",
        cantidad: 1,
        precioUnitario: 99,
        precioCompra: 55,
      },
    ]),
    mk("s6", day(3), "Vendedor Demo", "vendedor", [
      {
        productoId: "p15",
        nombre: "Hub USB-C 7 puertos",
        sku: "ACC-001",
        cantidad: 2,
        precioUnitario: 45,
        precioCompra: 22,
      },
    ]),
    mk("s7", day(4), "Admin ArkTech", "admin", [
      {
        productoId: "p2",
        nombre: 'MacBook Air M2 13"',
        sku: "LAP-002",
        cantidad: 1,
        precioUnitario: 1199,
        precioCompra: 850,
      },
    ]),
    mk("s8", day(5), "Vendedor Demo", "vendedor", [
      {
        productoId: "p13",
        nombre: "RAM DDR4 16GB Corsair",
        sku: "COM-002",
        cantidad: 2,
        precioUnitario: 95,
        precioCompra: 55,
      },
    ]),
    mk("s9", day(6), "Admin ArkTech", "admin", [
      {
        productoId: "p6",
        nombre: 'Monitor Samsung 27" 4K',
        sku: "MON-002",
        cantidad: 1,
        precioUnitario: 419,
        precioCompra: 280,
      },
    ]),
  ];
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
}

export const productService = {
  async list(): Promise<ApiResponse<Product[]>> {
    await delay();
    seedSales();
    return { data: readProducts(), status: 200, message: "OK" };
  },

  async getById(id: string): Promise<ApiResponse<Product>> {
    await delay();
    const product = readProducts().find((p) => p.id === id);
    if (!product)
      return { data: null, status: 404, message: "Producto no encontrado" };
    return { data: product, status: 200, message: "OK" };
  },

  async create(input: ProductInput): Promise<ApiResponse<Product>> {
    await delay();
    const products = readProducts();
    const validation = validateProduct(input, products);
    if (!validation.valid) {
      return {
        data: null,
        status: 400,
        message: Object.values(validation.errors).join(", "),
      };
    }
    const now = new Date().toISOString();
    const newProduct: Product = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      estado: input.estado ?? "activo",
      createdAt: now,
      updatedAt: now,
    };
    writeProducts([...products, newProduct]);
    return { data: newProduct, status: 201, message: "Producto creado" };
  },

  async update(id: string, input: ProductInput): Promise<ApiResponse<Product>> {
    await delay();
    const products = readProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1)
      return { data: null, status: 404, message: "Producto no encontrado" };

    const validation = validateProduct(input, products, id);
    if (!validation.valid) {
      return {
        data: null,
        status: 400,
        message: Object.values(validation.errors).join(", "),
      };
    }

    const updated: Product = {
      ...products[idx],
      ...input,
      updatedAt: new Date().toISOString(),
    };
    products[idx] = updated;
    writeProducts(products);
    return { data: updated, status: 200, message: "Producto actualizado" };
  },

  async remove(id: string): Promise<ApiResponse<Product>> {
    await delay();
    const products = readProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1)
      return { data: null, status: 404, message: "Producto no encontrado" };

    const updated: Product = {
      ...products[idx],
      estado: "inactivo",
      updatedAt: new Date().toISOString(),
    };
    products[idx] = updated;
    writeProducts(products);
    return { data: updated, status: 200, message: "Producto desactivado" };
  },

  async dashboard(): Promise<ApiResponse<DashboardStats>> {
    await delay();
    seedSales();
    const all = readProducts();
    const active = all.filter((p) => p.estado === "activo");
    const inactivos = all.length - active.length;
    const sales: any[] = JSON.parse(localStorage.getItem(SALES_KEY) || "[]");

    const categoryMap = new Map<string, CategoryStat>();
    for (const p of active) {
      const prev = categoryMap.get(p.categoria) ?? {
        categoria: p.categoria,
        productos: 0,
        stock: 0,
        valor: 0,
      };
      prev.productos += 1;
      prev.stock += p.stock;
      prev.valor += p.precioCompra * p.stock;
      categoryMap.set(p.categoria, prev);
    }
    const porCategoria = Array.from(categoryMap.values()).sort(
      (a, b) => b.valor - a.valor,
    );

    const stockBajo = active
      .filter((p) => p.stock <= p.stockMinimo)
      .map((p) => ({
        id: p.id,
        nombre: p.nombre,
        sku: p.sku,
        stock: p.stock,
        stockMinimo: p.stockMinimo,
      }))
      .sort((a, b) => a.stock - b.stock);

    const dailyMap = new Map<string, SalePoint>();
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      dailyMap.set(key, { fecha: key, ingresos: 0, utilidad: 0, ventas: 0 });
    }
    for (const s of sales) {
      const key = new Date(s.fecha).toISOString().slice(0, 10);
      const point = dailyMap.get(key);
      if (point) {
        point.ingresos += s.total || 0;
        point.utilidad += s.utilidad || 0;
        point.ventas += 1;
      }
    }
    const ventasPorDia = Array.from(dailyMap.values());

    const stats: DashboardStats = {
      totalProductos: active.length,
      productosDisponibles: active.filter((p) => p.stock > 0).length,
      productosStockBajo: stockBajo.length,
      productosInactivos: inactivos,
      valorInventario: active.reduce(
        (sum, p) => sum + p.precioCompra * p.stock,
        0,
      ),
      utilidadBrutaPotencial: active.reduce(
        (sum, p) => sum + (p.precioVenta - p.precioCompra) * p.stock,
        0,
      ),
      ventasRealizadas: sales.length,
      ingresosTotales: sales.reduce((sum, s) => sum + (s.total || 0), 0),
      utilidadBruta: sales.reduce((sum, s) => sum + (s.utilidad || 0), 0),
      porCategoria,
      stockBajo,
      ventasPorDia,
    };

    return { data: stats, status: 200, message: "OK" };
  },
};
