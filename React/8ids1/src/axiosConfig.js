// src/axiosConfig.js
import axios from 'axios';

// Crear una instancia de Axios
const instance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/materiales_recetado', // Cambia esto si tu API tiene una URL base diferente
});

// Configurar el token globalmente
const token = localStorage.getItem('token');
if (token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default instance;
