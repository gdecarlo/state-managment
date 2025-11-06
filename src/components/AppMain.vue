<template>
   <main>
      <button class="btn" @click="handleLogin">Login</button>
   </main>
</template>

<script setup>
import { useAuthStore } from '../stores/useAuthStore';

const authStore = useAuthStore();
const { login} = authStore;

function handleLogin() {
   login({ id: 1, name: 'John Doe' });
}

</script>