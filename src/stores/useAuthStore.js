import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', ()=>{
    // Estado del usuario autenticado
    const _user = ref (null)

    // acción para iniciar sesión
    function login (userData){
        // podriamos validar
        _user.value = userData
    }

    // getter para saber si el usuario está autenticado
    const isAuthenticated = computed (()=>!!_user.value)

    const userName = computed (()=> _user.value?.name)

    return { userName, login,isAuthenticated }
})