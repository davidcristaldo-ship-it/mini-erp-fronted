import api from './api';
import { jwtDecode } from "jwt-decode";

export const login = async (email, password) => {
  try {
    // La ruta exacta que dice tu documento
    const response = await api.post('/api/users/users/login/', { email, password });
    
    // El documento dice que devuelve 'access_token'
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      // Guardamos el refresh si viene, por si acaso
      if(response.data.refresh_token) {
        localStorage.setItem('refresh_token', response.data.refresh_token);
      }
      return jwtDecode(response.data.access_token);
    }
  } catch (error) {
    console.error("Error en login:", error);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  window.location.href = '/login';
};

export const isAuthenticated = () => {
  const token = localStorage.getItem('access_token');
  return !!token;
};