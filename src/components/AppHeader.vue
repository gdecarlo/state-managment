<template>
    <header>
       {{ isAuthenticated ? `Welcome, ${userName}` : 'Please log in' }}
       <button v-if="isAuthenticated" @click="authStore.logout">Logout</button>
    </header>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useAuthStore } from '../stores/useAuthStore';

const authStore = useAuthStore();
const { isAuthenticated, userName } = storeToRefs(authStore);

</script>