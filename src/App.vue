<template>
  <div>
    <nav style="padding: 20px; text-align: center; background: #f8f9fa; margin-bottom: 20px;">
      <router-link to="/" style="margin-right: 15px; text-decoration: none; font-weight: bold; color: #333;">Home</router-link>
      <router-link to="/products" style="text-decoration: none; font-weight: bold; color: #333;">Products</router-link>
    </nav>
    <router-view />
  </div>
</template>