import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  cart: [],
  customer: null, // Aquí guardaremos el cliente seleccionado luego

  // Acciones
  addItem: (product) => {
    const { cart } = get();
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      // Si ya existe, aumentamos cantidad
      set({
        cart: cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      // Si es nuevo, lo agregamos con cantidad 1
      set({ cart: [...cart, { ...product, quantity: 1 }] });
    }
  },

  removeItem: (productId) => {
    set({ cart: get().cart.filter((item) => item.id !== productId) });
  },

  updateQuantity: (productId, amount) => {
    const { cart } = get();
    set({
      cart: cart.map((item) => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + amount);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }),
    });
  },

  clearCart: () => set({ cart: [], customer: null }),

  // Selectores (Calculados)
  getTotal: () => {
    return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  
  getItemCount: () => {
    return get().cart.reduce((count, item) => count + item.quantity, 0);
  }
}));