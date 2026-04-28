import { defineStore } from "pinia";
import api from "../services/api.js";

export const useProductsStore = defineStore("products", {
  state: () => ({
    products: [],
    loading: false
  }),

  actions: {
    async fetchProducts() {
      this.loading = true;
      const res = await api.get("/products");
      this.products = res.data;
      this.loading = false;
    }
  }
});