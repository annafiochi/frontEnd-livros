'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftOutlined, SearchOutlined, FilterOutlined, BookOutlined, StarFilled, HeartOutlined, RocketOutlined, CrownOutlined, SafetyCertificateOutlined, ThunderboltOutlined, FireOutlined, EyeOutlined, HistoryOutlined, ExperimentOutlined, BugOutlined, GiftOutlined } from '@ant-design/icons';
import Header from '../components/header/index';
import BookCard from '../components/bookCard/index';
import ErrorPage from '../components/errorpage/index';

// Hook para buscar todos os livros
function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';
      const response = await fetch(`${apiUrl}/livros`);
      
      if (!response.ok) {
        throw new Error(`Erro ao buscar livros: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('📚 Livros carregados:', data.length);
      
      // Mapear os dados para o formato esperado pelo BookCard
      const mappedBooks = Array.isArray(data) ? data.map(book => ({
        id: book.id,
        title: book.title,
        author: book.author,
        cover: book.imageUrl,
        rating: book.rating || '0.0',
        genres: book.genres ? book.genres.split(',').map(g => g.trim()) : [],
        status: book.status
      })) : [];
      
      setBooks(mappedBooks);
    } catch (err) {
      console.error('❌ Erro ao carregar livros:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return { books, loading, error, refetch: fetchBooks };
}

export default function BooksListPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  
  // Hook para buscar livros do backend
  const { books: allBooks, loading, error, refetch } = useBooks();

  // Extrair todos os gêneros únicos dos livros
  const allGenres = useMemo(() => {
    if (!allBooks || allBooks.length === 0) return [];
    return [...new Set(allBooks.flatMap(book => book.genres || []))].sort();
  }, [allBooks]);

  // Filtrar e ordenar
  const filteredAndSortedBooks = useMemo(() => {
    if (!allBooks || allBooks.length === 0) return [];
    
    let filtered = allBooks;

    // filtro busca
    if (searchTerm) {
      filtered = filtered.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (book.author && book.author.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (book.genres && book.genres.some(genre => genre.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    // Filtrar por gênero
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(book => 
        book.genres && book.genres.includes(selectedGenre)
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return (a.author || '').localeCompare(b.author || '');
        case 'rating':
          return parseFloat(b.rating || 0) - parseFloat(a.rating || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [allBooks, searchTerm, selectedGenre, sortBy]);

  // Componente de loading
  const LoadingComponent = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-purple)]"></div>
        <p className="mt-4 text-gray-600">Carregando livros...</p>
      </div>
    </div>
  );

  if (loading) return <div className="min-h-screen bg-white"><Header /><LoadingComponent /></div>;
  if (error) return <div className="min-h-screen bg-white"><Header /><ErrorComponent /></div>;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 pt-20 pb-12">
        {/* Botão Voltar */}
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-[var(--primary-purple)] mb-4 md:mb-6 transition-colors text-sm md:text-base"
        >
          <ArrowLeftOutlined />
          <span>Voltar</span>
        </button>

        {/* Título da página */}
        <div className="mb-6 md:mb-8 text-center px-2">
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4">
            <div className="w-1.5 md:w-2 h-6 md:h-8 bg-[var(--primary-purple)] rounded-full"></div>
            <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-[var(--primary-purple)] to-purple-600 bg-clip-text text-transparent">
              Todos os Livros
            </h1>
            <div className="w-1.5 md:w-2 h-6 md:h-8 bg-[var(--primary-purple)] rounded-full"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-lg">Explore nossa coleção completa de histórias incríveis</p>
        </div>

        {/* Barra de busca e filtros */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl md:rounded-2xl p-3 md:p-6 mb-6 md:mb-8 border border-purple-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {/* Busca */}
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <SearchOutlined className="text-[var(--primary-purple)] w-3 h-3 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium text-gray-700">Buscar</span>
              </div>
              <div className="relative">
                <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--primary-purple)] text-sm" />
                <input
                  type="text"
                  placeholder="Título, autor ou gênero..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2 md:py-3 border-2 border-purple-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-[var(--primary-purple)] outline-none transition-all text-sm md:text-base"
                />
              </div>
            </div>

            {/* genero */}
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <FilterOutlined className="text-[var(--primary-purple)] w-3 h-3 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium text-gray-700">Gênero</span>
              </div>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-purple-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-[var(--primary-purple)] outline-none appearance-none bg-white transition-all text-sm md:text-base"
              >
                <option value="all">Todos os gêneros</option>
                {allGenres.map((genre) => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
              <FilterOutlined className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[var(--primary-purple)] pointer-events-none mt-3 text-sm" />
            </div>

            {/* Ordene por blabla*/}
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <GiftOutlined className="text-[var(--primary-purple)] w-3 h-3 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium text-gray-700">Ordenar</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-purple-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-[var(--primary-purple)] outline-none appearance-none bg-white transition-all text-sm md:text-base"
              >
                <option value="title">Ordenar por Título</option>
                <option value="author">Ordenar por Autor</option>
                <option value="rating">Ordenar por Avaliação</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-3 px-1">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-0.5 md:w-1 h-5 md:h-6 bg-[var(--primary-purple)] rounded-full"></div>
              <h2 className="text-base md:text-xl font-semibold text-gray-900">
                <span className="text-[var(--primary-purple)]">{filteredAndSortedBooks.length}</span> livro{filteredAndSortedBooks.length !== 1 ? 's' : ''} encontrado{filteredAndSortedBooks.length !== 1 ? 's' : ''}
              </h2>
            </div>
            
            {(searchTerm || selectedGenre !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedGenre('all');
                }}
                className="bg-[var(--primary-purple)] text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg hover:bg-[var(--primary-purple)]/90 transition-colors text-xs md:text-sm font-medium flex items-center gap-1"
              >
                <StarFilled className="w-3 h-3 md:w-4 md:h-4 text-yellow-300" />
                Limpar filtros
              </button>
            )}
          </div>

          {filteredAndSortedBooks.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-2 sm:gap-3 md:gap-6 px-1">
              {filteredAndSortedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  id={book.id}
                  title={book.title}
                  volume={book.volume}
                  rating={book.rating}
                  cover={book.cover}
                  author={book.author}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-4">
              <div className="text-gray-400 mb-4">
                <SearchOutlined className="text-4xl md:text-6xl mx-auto mb-4" />
              </div>
              <h3 className="text-base md:text-lg font-medium text-gray-600 mb-2">
                Nenhum livro encontrado
              </h3>
              <p className="text-sm md:text-base text-gray-500 mb-4">
                Tente ajustar seus filtros ou termo de busca
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedGenre('all');
                }}
                className="text-[var(--primary-purple)] hover:underline text-sm md:text-base"
              >
                Ver todos os livros
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
