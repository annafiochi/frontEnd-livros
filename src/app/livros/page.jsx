'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftOutlined, SearchOutlined, FilterOutlined } from '@ant-design/icons';
import Header from '../components/Header';
import BookCard from '../components/BookCard';

export default function BooksListPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('title');

  // Todos os livros disponíveis
  const allBooks = [
    {
      id: 1,
      title: "Aliada Do Vilão",
      volume: "(Vol 3) - Fantasia, Romance",
      rating: "4.3",
      cover: "https://m.media-amazon.com/images/I/81SKr7i3EHL._SY522_.jpg",
      author: "Hannah Nicole Maehrer",
      genres: ["Fantasia", "Romance"]
    },
    {
      id: 2,
      title: "Keeping",
      volume: "(Vol 2) - Romance, Drama",
      rating: "5.0",
      cover: "https://m.media-amazon.com/images/I/81CXJbkiOhL._SY522_.jpg",
      author: "Sarah Henning",
      genres: ["Romance", "Drama"]
    },
    {
      id: 3,
      title: "A Hipótese do Amor",
      volume: "Volume único - Romance, Ficção Científica",
      rating: "4.0",
      cover: "https://m.media-amazon.com/images/I/81LTEfXYgcL._SY522_.jpg",
      author: "Ali Hazelwood",
      genres: ["Romance", "Ficção Científica"]
    },
    {
      id: 4,
      title: "Melhor que nos Filmes",
      volume: "(Vol 1) - Romance, Comédia",
      rating: "4.8",
      cover: "https://m.media-amazon.com/images/I/41pWbbQWPeL._SY445_SX342_.jpg",
      author: "Lynn Painter",
      genres: ["Romance", "Comédia"]
    },
    {
      id: 5,
      title: "Divinos Rivais",
      volume: "(Vol 1) - Fantasia, Romance",
      rating: "3.0",
      cover: "https://m.media-amazon.com/images/I/810NKENMWoL._SY522_.jpg",
      author: "Rebecca Ross",
      genres: ["Fantasia", "Romance"]
    },
    {
      id: 6,
      title: "Os Crimes ABC",
      volume: "Volume único - Mistério, Crime",
      rating: "4.5",
      cover: "https://m.media-amazon.com/images/I/41wOMwY6NRL._SY445_SX342_.jpg",
      author: "Agatha Christie",
      genres: ["Mistério", "Crime"]
    },
    {
      id: 7,
      title: "É Assim que Acaba",
      volume: "(Vol 1) - Romance, Drama",
      rating: "5.0",
      cover: "https://m.media-amazon.com/images/I/91r5G8RxqfL._SY522_.jpg",
      author: "Colleen Hoover",
      genres: ["Romance", "Drama"]
    },
    {
      id: 8,
      title: "Mentirosos",
      volume: "(Vol 1) - Mistério, Thriller",
      rating: "4.7",
      cover: "https://m.media-amazon.com/images/I/71bJYZfcrKL._SY522_.jpg",
      author: "E. Lockhart",
      genres: ["Mistério", "Thriller"]
    },
    {
      id: 9,
      title: "A empregada",
      volume: "Volume único - Thriller, Suspense",
      rating: "4.7",
      cover: "https://m.media-amazon.com/images/I/41ziC4vXKBL._SY445_SX342_.jpg",
      author: "Freida McFadden",
      genres: ["Thriller", "Suspense"]
    },
    {
      id: 10,
      title: "Táticas do Amor",
      volume: "Volume único - Romance, Contemporâneo",
      rating: "4.9",
      cover: "https://m.media-amazon.com/images/I/51DCDy0meIL._SY522_.jpg",
      author: "Samantha Young",
      genres: ["Romance", "Contemporâneo"]
    },
    {
      id: 11,
      title: "Powerless",
      volume: "(Vol 1) - Fantasia, Romance",
      rating: "5.0",
      cover: "https://m.media-amazon.com/images/I/91Zc11LYzcL._SY522_.jpg",
      author: "Lauren Roberts",
      genres: ["Fantasia", "Romance"]
    },
    {
      id: 12,
      title: "Verity",
      volume: "Volume único - Thriller, Suspense",
      rating: "4.4",
      cover: "https://m.media-amazon.com/images/I/91SDZ2eUj+L._SY522_.jpg",
      author: "Colleen Hoover",
      genres: ["Thriller", "Suspense"]
    },
    {
      id: 13,
      title: "A Biblioteca Da Meia Noite",
      volume: "Volume único - Ficção, Filosofia",
      rating: "2.7",
      cover: "https://m.media-amazon.com/images/I/81iqH8dpjuL._SL1500_.jpg",
      author: "Matt Haig",
      genres: ["Ficção", "Filosofia"]
    },
    {
      id: 14,
      title: "Caçador Sem Coração",
      volume: "(Vol 1) - Fantasia, Dark Romance",
      rating: "4.6",
      cover: "https://m.media-amazon.com/images/I/819kt0LhQmL._SY522_.jpg",
      author: "Raven Kennedy",
      genres: ["Fantasia", "Dark Romance"]
    },
    {
      id: 15,
      title: "Percy Jackson",
      volume: "(Vol 1) - Fantasia, Aventura",
      rating: "4.9",
      cover: "https://m.media-amazon.com/images/I/51LdV0opNvL._SY445_SX342_.jpg",
      author: "Rick Riordan",
      genres: ["Fantasia", "Aventura"]
    }
  ];

  // Extrair todos os gêneros únicos
  const allGenres = [...new Set(allBooks.flatMap(book => book.genres))].sort();

  // Filtrar e ordenar livros
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = allBooks;

    // Filtrar por busca
    if (searchTerm) {
      filtered = filtered.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.genres.some(genre => genre.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filtrar por gênero
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(book => 
        book.genres.includes(selectedGenre)
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'rating':
          return parseFloat(b.rating) - parseFloat(a.rating);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedGenre, sortBy]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Botão Voltar */}
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-[var(--primary-purple)] mb-6 transition-colors"
        >
          <ArrowLeftOutlined />
          <span>Voltar</span>
        </button>

        {/* Título da página */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Todos os Livros</h1>
          <p className="text-gray-600">Explore nossa coleção completa de livros</p>
        </div>

        {/* Barra de busca e filtros */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Busca */}
            <div className="relative">
              <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por título, autor ou gênero..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-transparent outline-none"
              />
            </div>

            {/* Filtro por gênero */}
            <div className="relative">
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-transparent outline-none appearance-none bg-white"
              >
                <option value="all">Todos os gêneros</option>
                {allGenres.map((genre) => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
              <FilterOutlined className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Ordenação */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--primary-purple)] focus:border-transparent outline-none appearance-none bg-white"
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
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {filteredAndSortedBooks.length} livro{filteredAndSortedBooks.length !== 1 ? 's' : ''} encontrado{filteredAndSortedBooks.length !== 1 ? 's' : ''}
            </h2>
            
            {(searchTerm || selectedGenre !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedGenre('all');
                }}
                className="text-sm text-[var(--primary-purple)] hover:underline"
              >
                Limpar filtros
              </button>
            )}
          </div>

          {filteredAndSortedBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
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
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <SearchOutlined className="text-6xl mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Nenhum livro encontrado
              </h3>
              <p className="text-gray-500 mb-4">
                Tente ajustar seus filtros ou termo de busca
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedGenre('all');
                }}
                className="text-[var(--primary-purple)] hover:underline"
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
