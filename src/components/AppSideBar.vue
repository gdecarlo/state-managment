<template>
  <aside class="sidebar-left">
    <button v-if="authStore.isAuthenticated">Comprar</button>
  </aside>
</template>

<script setup>
  import { useAuthStore } from '../stores/useAuthStore';
  const authStore = useAuthStore();

</script>