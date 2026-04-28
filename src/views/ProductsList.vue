<script setup>
import { onMounted } from "vue";
import { useProductsStore } from "../stores/products";
const store = useProductsStore();

onMounted(() => {
  store.fetchProducts();
});
</script>

<template>
  <div style="padding:20px;">
    <h2>Products 🛒</h2>

    <p v-if="store.loading">Loading products...</p>

    <div
      style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:15px;"
    >
      <div
        v-for="p in store.products"
        :key="p.id"
        style="border:1px solid #ddd;padding:10px;border-radius:10px;"
      >
        <img
          :src="p.image"
          style="width:100%;height:150px;object-fit:contain;"
        />
        <h4>{{ p.title }}</h4>
        <p><b>$ {{ p.price }}</b></p>
      </div>
    </div>
  </div>
</template>