import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: []
  }),

  getters: {
    total: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  },

  actions: {
    addToCart(product) {
      const existing = this.items.find((i) => i.id === product.id);

      if (existing) {
        existing.qty++;
      } else {
        this.items.push({ ...product, qty: 1 });
      }
    },

    removeFromCart(id) {
      this.items = this.items.filter((i) => i.id !== id);
    }
  }
});