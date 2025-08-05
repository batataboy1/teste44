// Types for ecommerce integration (Shopify, WooCommerce, etc.)

export interface Product {
  id: string;
  name: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: ProductImage[];
  category: string;
  subcategory?: string;
  sku: string;
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  variants?: ProductVariant[];
  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  type: "size" | "color" | "material";
  price?: number;
  stock?: number;
  sku?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  subcategories?: Category[];
  productCount: number;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  type: "shipping" | "billing";
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  customerId: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CategoriesResponse {
  categories: Category[];
}

// Filter and sort options
export interface ProductFilters {
  category?: string;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  isNew?: boolean;
  isSale?: boolean;
  rating?: number;
  tags?: string[];
}

export interface ProductSortOptions {
  field: "name" | "price" | "rating" | "createdAt" | "popularity";
  direction: "asc" | "desc";
}

// Ecommerce platform integration interfaces
export interface EcommerceAdapter {
  // Products
  getProducts(
    filters?: ProductFilters,
    sort?: ProductSortOptions,
    page?: number,
    limit?: number,
  ): Promise<ProductsResponse>;
  getProduct(id: string): Promise<Product>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category>;

  // Cart operations
  addToCart(
    productId: string,
    variantId?: string,
    quantity?: number,
  ): Promise<Cart>;
  removeFromCart(itemId: string): Promise<Cart>;
  updateCartItem(itemId: string, quantity: number): Promise<Cart>;
  getCart(): Promise<Cart>;
  clearCart(): Promise<void>;

  // Customer operations
  getCustomer(): Promise<Customer | null>;
  updateCustomer(customer: Partial<Customer>): Promise<Customer>;

  // Orders
  createOrder(
    cart: Cart,
    shippingAddress: Address,
    billingAddress: Address,
  ): Promise<Order>;
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order>;
}

// Mock data for development
export const mockEcommerceAdapter: EcommerceAdapter = {
  async getProducts(filters, sort, page = 1, limit = 12) {
    // Mock implementation - replace with real API calls
    const mockProducts: Product[] = [
      {
        id: "1",
        name: "Camiseta Básica Premium",
        description:
          "Camiseta 100% algodão com qualidade superior e modelagem confortável",
        price: 0,
        currency: "BRL",
        images: [
          {
            id: "1",
            url: "/placeholder.svg",
            alt: "Camiseta Básica Premium",
            isPrimary: true,
          },
        ],
        category: "masculino",
        subcategory: "camisetas",
        sku: "CAM-001",
        stock: 50,
        rating: 4.8,
        reviewCount: 124,
        tags: ["básico", "algodão", "conforto"],
        isNew: true,
        isFeatured: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      // Add more mock products as needed
    ];

    return {
      products: mockProducts,
      pagination: {
        page,
        limit,
        total: mockProducts.length,
        pages: Math.ceil(mockProducts.length / limit),
      },
    };
  },

  async getProduct(id) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async getProductsByCategory(categoryId) {
    // Mock implementation
    return [];
  },

  async getFeaturedProducts() {
    // Mock implementation
    return [];
  },

  async getCategories() {
    // Mock implementation
    return [];
  },

  async getCategory(id) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async addToCart(productId, variantId, quantity = 1) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async removeFromCart(itemId) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async updateCartItem(itemId, quantity) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async getCart() {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async clearCart() {
    // Mock implementation
  },

  async getCustomer() {
    // Mock implementation
    return null;
  },

  async updateCustomer(customer) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async createOrder(cart, shippingAddress, billingAddress) {
    // Mock implementation
    throw new Error("Not implemented");
  },

  async getOrders() {
    // Mock implementation
    return [];
  },

  async getOrder(id) {
    // Mock implementation
    throw new Error("Not implemented");
  },
};
