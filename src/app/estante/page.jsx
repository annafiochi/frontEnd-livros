'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOutlined, ClockCircleOutlined, CheckOutlined, ReloadOutlined, CloseCircleOutlined, ArrowLeftOutlined, FireOutlined, StarOutlined } from '@ant-design/icons';
import Header from '../components/header/index';
import BookCard from '../components/bookCard/index';

export default function EstantePage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('lidos');
  const [books, setBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    'quero-ler': 0,
    'lendo': 0,
    'lidos': 0,
    'relendo': 0,
    'abandonei': 0
  });

  const categories = [
    { 
      id: 'quero-ler', 
      label: 'Quero ler', 
      icon: BookOutlined
    },
    { 
      id: 'lendo', 
      label: 'Lendo', 
      icon: ClockCircleOutlined
    },
    { 
      id: 'lidos', 
      label: 'Lidos', 
      icon: CheckOutlined
    },
    { 
      id: 'relendo', 
      label: 'Relendo', 
      icon: ReloadOutlined
    },
    { 
      id: 'abandonei', 
      label: 'Abandonei', 
      icon: CloseCircleOutlined
    }
  ];

  // Buscar livros por status
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';
        const response = await fetch(`${apiUrl}/livros`);
        
        if (!response.ok) {
          throw new Error('Erro ao buscar livros');
        }
        
        const data = await response.json();
        
        // Filtrar livros pela categoria selecionada
        const filteredBooks = Array.isArray(data) 
          ? data.filter(book => book.status === selectedCategory)
          : [];
        
        // Mapear para o formato do BookCard
        const mappedBooks = filteredBooks.map(book => ({
          id: book.id,
          title: book.title,
          author: book.author,
          cover: book.imageUrl,
          rating: book.rating || '0.0'
        }));
        
        setBooks(mappedBooks);
        
        // Selecionar livros aleatórios para sugestões (máximo 10)
        if (data && data.length > 0) {
          const shuffled = [...data].sort(() => 0.5 - Math.random());
          setSuggestedBooks(shuffled.slice(0, 10));
        }
        
        // Calcular estatísticas
        const newStats = {
          'quero-ler': 0,
          'lendo': 0,
          'lidos': 0,
          'relendo': 0,
          'abandonei': 0
        };
        
        data.forEach(book => {
          if (book.status && newStats.hasOwnProperty(book.status)) {
            newStats[book.status]++;
          }
        });
        
        setStats(newStats);
      } catch (error) {
        console.error('❌ Erro ao carregar livros:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [selectedCategory]);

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

        {/* Título */}
        <div className="mb-6 md:mb-8 text-center px-2">
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4">
            <div className="w-1.5 md:w-2 h-6 md:h-8 bg-[var(--primary-purple)] rounded-full"></div>
            <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-[var(--primary-purple)] to-purple-600 bg-clip-text text-transparent">
              Minha Estante
            </h1>
            <div className="w-1.5 md:w-2 h-6 md:h-8 bg-[var(--primary-purple)] rounded-full"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-lg">Organize seus livros por categoria de leitura</p>
        </div>

        {/* Categorias */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mb-6 md:mb-8 px-1">{categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  relative p-3 md:p-6 rounded-xl md:rounded-2xl border-2 transition-all duration-300
                  ${isSelected 
                    ? 'border-[var(--primary-purple)] bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg scale-105' 
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }
                `}
              >
                <div className="flex flex-col items-center gap-2 md:gap-3">
                  <div className={`
                    w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all
                    ${isSelected ? 'bg-[var(--primary-purple)]' : 'bg-gray-100'}
                  `}>
                    <Icon className={`text-lg md:text-2xl ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                  
                  <div className="text-center">
                    <h3 className={`font-semibold text-xs md:text-base mb-0.5 md:mb-1 ${isSelected ? 'text-[var(--primary-purple)]' : 'text-gray-700'}`}>
                      {category.label}
                    </h3>
                    <p className={`text-lg md:text-2xl font-bold ${isSelected ? 'text-[var(--primary-purple)]' : 'text-gray-900'}`}>
                      {stats[category.id]}
                    </p>
                    <p className="text-[10px] md:text-xs text-gray-500">
                      {stats[category.id] === 1 ? 'livro' : 'livros'}
                    </p>
                  </div>
                  
                  {isSelected && (
                    <div className="absolute top-1 right-1 md:top-2 md:right-2">
                      <div className="w-2 h-2 md:w-3 md:h-3 bg-[var(--primary-purple)] rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Lista de livros */}
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col xl:flex-row gap-4 md:gap-6">
            {/* Grid principal de livros */}
            <div className="flex-1">
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6 px-1">
                <div className="w-0.5 md:w-1 h-5 md:h-6 bg-[var(--primary-purple)] rounded-full"></div>
                <h2 className="text-base md:text-xl font-semibold text-gray-900">
                  {books.length > 0 ? (
                    <>
                      <span className="text-[var(--primary-purple)]">{books.length}</span> livro{books.length !== 1 ? 's' : ''} {categories.find(c => c.id === selectedCategory)?.label.toLowerCase()}
                    </>
                  ) : (
                    `Nenhum livro ${categories.find(c => c.id === selectedCategory)?.label.toLowerCase()}`
                  )}
                </h2>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-purple)]"></div>
                  <p className="mt-4 text-gray-600">Carregando livros...</p>
                </div>
              ) : books.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-6 px-1">
                  {books.map((book) => (
                    <BookCard
                      key={book.id}
                      id={book.id}
                      title={book.title}
                      cover={book.cover}
                      author={book.author}
                      rating={book.rating}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-2xl mx-1">
                  <div className="text-gray-400 mb-4">
                    {React.createElement(categories.find(c => c.id === selectedCategory)?.icon, { 
                      className: 'text-4xl md:text-6xl mx-auto mb-4' 
                    })}
                  </div>
                  <h3 className="text-base md:text-lg font-medium text-gray-600 mb-2 px-4">
                    Nenhum livro nesta categoria ainda
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 mb-4 px-4">
                    Adicione livros à sua estante na página de detalhes!
                  </p>
                  <button
                    onClick={() => router.push('/livros')}
                    className="bg-[var(--primary-purple)] text-white px-4 md:px-6 py-2 md:py-3 rounded-xl hover:bg-[var(--primary-purple)]/90 transition-colors font-medium text-sm md:text-base"
                  >
                    Explorar livros
                  </button>
                </div>
              )}
            </div>

            {/* Coluna de livros sugeridos - esconde em mobile */}
            <aside className="hidden xl:block w-64 flex-shrink-0">
              <div className="sticky top-24 bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-100">
                <div className="flex items-center gap-2 mb-6">
                  <FireOutlined className="text-2xl text-[var(--primary-purple)]" />
                  <h3 className="text-lg font-bold text-gray-900">Sugeridos</h3>
                </div>
                
                <div className="space-y-4">
                  {suggestedBooks.map((book, index) => (
                    <div 
                      key={book.id || index}
                      onClick={() => router.push(`/livro/${book.id}`)}
                      className="flex gap-3 cursor-pointer group hover:bg-purple-50 p-2 rounded-lg transition-all"
                    >
                      <div className="w-16 h-24 flex-shrink-0 rounded overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
                        <img 
                          src={book.imageUrl || '/placeholder-book.png'}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-gray-900 line-clamp-2 group-hover:text-[var(--primary-purple)] transition-colors mb-1">
                          {book.title || 'Sem título'}
                        </h4>
                        <p className="text-[10px] text-gray-600 line-clamp-1">
                          {book.author || 'Autor desconhecido'}
                        </p>
                        {book.rating && (
                          <div className="flex items-center gap-1 mt-1">
                            <StarOutlined className="text-[10px] text-yellow-500" />
                            <span className="text-[10px] text-gray-600">{book.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
