import axios from 'axios';
import { transformBooksFromAPI, transformBookFromAPI } from '../utils/transformData';

// Configuração base da API
const api = axios.create({
  baseURL: 'http://localhost:4001', // Backend rodando na porta 4001 (sem /api)
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erro na API:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Serviços de livros
export const booksService = {
  // Buscar todos os livros
  getAll: async () => {
    const response = await api.get('/livros');
    return transformBooksFromAPI(response.data);
  },

  // Buscar livro por ID
  getById: async (id) => {
    const response = await api.get(`/livros/${id}`);
    return transformBookFromAPI(response.data);
  },

  // Buscar livros por categoria/gênero
  getByGenre: async (genre) => {
    const response = await api.get(`/livros?genre=${genre}`);
    return transformBooksFromAPI(response.data);
  },

  // Buscar livros (com filtros)
  search: async (params = {}) => {
    const response = await api.get('/livros', { params });
    return transformBooksFromAPI(response.data);
  },

  // Livros sugeridos/em destaque - retorna os primeiros 8 livros
  getFeatured: async () => {
    const response = await api.get('/livros');
    const books = transformBooksFromAPI(response.data);
    return books.slice(0, 8);
  },

  // Livros populares - retorna livros do índice 8 em diante
  getPopular: async () => {
    const response = await api.get('/livros');
    const books = transformBooksFromAPI(response.data);
    return books.slice(8);
  }
};

// Caso tenha outros serviços (usuários, avaliações, etc.)
export const userService = {
  // Buscar perfil do usuário
  getProfile: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  }
};

export default api;
