import { useState, useEffect } from 'react';
import { booksService } from '../services/api';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await booksService.getAll();
      setBooks(data);
    } catch (err) {
      setError(err.message || 'Erro ao carregar livros');
      console.error('Erro ao buscar livros:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return {
    books,
    loading,
    error,
    refetch: fetchBooks
  };
};

export const useFeaturedBooks = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedBooks = async () => {
      try {
        setLoading(true);
        setError(null);
        // Tenta buscar livros em destaque, senão busca todos
        const data = await booksService.getFeatured().catch(() => 
          booksService.getAll().then(books => books.slice(0, 8))
        );
        setFeaturedBooks(data);
      } catch (err) {
        setError(err.message || 'Erro ao carregar livros em destaque');
        console.error('Erro ao buscar livros em destaque:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedBooks();
  }, []);

  return {
    featuredBooks,
    loading,
    error
  };
};

export const usePopularBooks = () => {
  const [popularBooks, setPopularBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPopularBooks = async () => {
      try {
        setLoading(true);
        setError(null);
        // Tenta buscar livros populares, senão busca todos
        const data = await booksService.getPopular().catch(() => 
          booksService.getAll().then(books => books.slice(8, 16))
        );
        setPopularBooks(data);
      } catch (err) {
        setError(err.message || 'Erro ao carregar livros populares');
        console.error('Erro ao buscar livros populares:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularBooks();
  }, []);

  return {
    popularBooks,
    loading,
    error
  };
};

export const useBook = (id) => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchBook = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await booksService.getById(id);
        setBook(data);
      } catch (err) {
        setError(err.message || 'Erro ao carregar livro');
        console.error('Erro ao buscar livro:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  return {
    book,
    loading,
    error
  };
};
