import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  Cart,
  Product,
  EcommerceAdapter,
  mockEcommerceAdapter,
} from "@shared/ecommerce";

interface EcommerceContextType {
  // Cart state
  cart: Cart | null;
  cartItemCount: number;

  // Loading states
  isLoading: boolean;

  // Cart actions
  addToCart: (
    productId: string,
    variantId?: string,
    quantity?: number,
  ) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;

  // Product actions
  getFeaturedProducts: () => Promise<Product[]>;

  // Ecommerce adapter (can be swapped for different platforms)
  adapter: EcommerceAdapter;
  setAdapter: (adapter: EcommerceAdapter) => void;
}

const EcommerceContext = createContext<EcommerceContextType | undefined>(
  undefined,
);

interface EcommerceProviderProps {
  children: ReactNode;
  initialAdapter?: EcommerceAdapter;
}

export function EcommerceProvider({
  children,
  initialAdapter = mockEcommerceAdapter,
}: EcommerceProviderProps) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [adapter, setAdapter] = useState<EcommerceAdapter>(initialAdapter);

  const cartItemCount = cart
    ? cart.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  // Load cart on mount
  useEffect(() => {
    loadCart();
  }, [adapter]);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      const cartData = await adapter.getCart();
      setCart(cartData);
    } catch (error) {
      console.error("Failed to load cart:", error);
      // Initialize empty cart if loading fails
      setCart({
        id: "temp",
        items: [],
        subtotal: 0,
        shipping: 0,
        tax: 0,
        total: 0,
        currency: "BRL",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (
    productId: string,
    variantId?: string,
    quantity = 1,
  ) => {
    try {
      setIsLoading(true);
      const updatedCart = await adapter.addToCart(
        productId,
        variantId,
        quantity,
      );
      setCart(updatedCart);
    } catch (error) {
      console.error("Failed to add to cart:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      setIsLoading(true);
      const updatedCart = await adapter.removeFromCart(itemId);
      setCart(updatedCart);
    } catch (error) {
      console.error("Failed to remove from cart:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateCartItem = async (itemId: string, quantity: number) => {
    try {
      setIsLoading(true);
      const updatedCart = await adapter.updateCartItem(itemId, quantity);
      setCart(updatedCart);
    } catch (error) {
      console.error("Failed to update cart item:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setIsLoading(true);
      await adapter.clearCart();
      setCart({
        id: "temp",
        items: [],
        subtotal: 0,
        shipping: 0,
        tax: 0,
        total: 0,
        currency: "BRL",
      });
    } catch (error) {
      console.error("Failed to clear cart:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getFeaturedProducts = async (): Promise<Product[]> => {
    try {
      return await adapter.getFeaturedProducts();
    } catch (error) {
      console.error("Failed to get featured products:", error);
      return [];
    }
  };

  const value: EcommerceContextType = {
    cart,
    cartItemCount,
    isLoading,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    getFeaturedProducts,
    adapter,
    setAdapter,
  };

  return (
    <EcommerceContext.Provider value={value}>
      {children}
    </EcommerceContext.Provider>
  );
}

export function useEcommerce() {
  const context = useContext(EcommerceContext);
  if (context === undefined) {
    throw new Error("useEcommerce must be used within an EcommerceProvider");
  }
  return context;
}

// Additional hooks for specific use cases
export function useCart() {
  const {
    cart,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    isLoading,
  } = useEcommerce();
  return {
    cart,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    isLoading,
  };
}

export function useProducts() {
  const { adapter } = useEcommerce();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async (
    filters?: any,
    sort?: any,
    page?: number,
    limit?: number,
  ) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await adapter.getProducts(filters, sort, page, limit);
      setProducts(response.products);
      return response;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load products";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    products,
    isLoading,
    error,
    loadProducts,
  };
}
