'use client';

import { useState, useEffect } from 'react';
import BookCard from './components/bookCard/index';
import { useRouter } from 'next/navigation';
import { BookOutlined, AppstoreOutlined, StarOutlined, FireOutlined, MenuOutlined, InfoCircleOutlined } from '@ant-design/icons';
import Image from 'next/image';
//import ErrorPage from './components/errorpage/index';


export default function Home() {
  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';

  
  useEffect(() => {
    // Função para buscar livros em destaque
    const fetchFeaturedBooks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${apiUrl}/livros`);
        
      
        
        const data = await response.json();
        
        // Log para verificar a estrutura dos dados
        console.log('Dados recebidos da API:', data);
        console.log('Tipo:', typeof data);
  
        setBooks(data);
        
        // Selecionar livros aleatórios para sugestões (máximo 10)
        if (data && data.length > 0) {
          const shuffled = [...data].sort(() => 0.5 - Math.random());
          setSuggestedBooks(shuffled.slice(0, 10));
        }
      }
      catch (error) {
        console.error('Erro ao buscar livros:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFeaturedBooks();
  }, [apiUrl]);


  return (
    <div className="min-h-screen bg-[var(--off-white)]">
      {/* Header customizado para Home - sem ícone de perfil */}
      <header className="bg-white/95 backdrop-blur-md px-2 sm:px-3 py-2 sm:py-2.5 sticky top-0 z-50 shadow-sm border-b border-gray-100">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <MenuOutlined className="text-[var(--primary-purple)] text-base sm:text-lg md:hidden" />
            
            {/* Logo */}
            <button 
              onClick={() => router.push('/')}
              className="transition-transform hover:scale-105 flex-shrink-0"
            >
              <Image
                src="/images/logo.png"
                alt="LOOB - Logo"
                width={60}
                height={60}
                className="object-contain cursor-pointer sm:w-[80px] sm:h-[80px]"
              />
            </button>
          </div>
          <div className="hidden lg:flex items-center flex-1 justify-center px-4">
            <span className="text-[var(--text-dark)] font-medium text-sm">
              Bem vindo de volta <span className="text-[var(--primary-purple)]">Leitor(a)</span>!
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button 
              onClick={() => router.push('/sobre-mim')}
              className="w-8 h-8 sm:w-10 sm:h-10 bg-[var(--primary-purple)] hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-md hover:shadow-lg flex-shrink-0"
              title="Sobre Mim"
            >
              <InfoCircleOutlined className="text-sm sm:text-base" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-4 pb-8">
        <div className="flex flex-col items-center mb-4 md:mb-6 px-2">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-3 md:mb-4">Bem vindo de volta Leitor(a)!</h2>
          
          {/* Botões de navegação rápida */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full max-w-md sm:max-w-none px-2">
            <button
              onClick={() => router.push('/estante')}
              className="flex items-center justify-center gap-2 bg-white text-[var(--primary-purple)] border-2 border-[var(--primary-purple)] px-4 md:px-6 py-2.5 md:py-3 rounded-xl hover:bg-purple-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105 text-sm md:text-base w-full sm:w-auto"
            >
              <AppstoreOutlined className="text-base md:text-lg" />
              <span className="font-medium">Minha Estante</span>
            </button>
            
            <button
              onClick={() => router.push('/livros')}
              className="flex items-center justify-center gap-2 bg-white text-[var(--primary-purple)] border-2 border-[var(--primary-purple)] px-4 md:px-6 py-2.5 md:py-3 rounded-xl hover:bg-purple-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105 text-sm md:text-base w-full sm:w-auto"
            >
              <BookOutlined className="text-base md:text-lg" />
              <span className="font-medium">Todos os Livros</span>
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-purple)]"></div>
            <p className="mt-4 text-gray-600">Carregando livros...</p>
          </div>
        ) : error ? (
          <div className="text-center text-red-600">
            <p>Erro ao carregar livros. Verifique sua conexão.</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center">
            <p>Nenhum livro encontrado.</p>
          </div>
        ) : (
          <div className="max-w-[1800px] mx-auto px-2 sm:px-4">
            <div className="flex flex-col xl:flex-row gap-4 md:gap-6">
              {/* Coluna de livros sugeridos - esconde em mobile */}
              <aside className="hidden xl:block w-64 flex-shrink-0">
                <div className="sticky top-24 bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-100">
                  <div className="flex items-center gap-2 mb-6">
                    <FireOutlined className="text-2xl text-[var(--primary-purple)]" />
                    <h3 className="text-lg font-bold text-gray-900">Sugeridos para você</h3>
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
                            src={book.capa || book.imagem || book.imageUrl || '/placeholder-book.png'}
                            alt={book.titulo || book.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-gray-900 line-clamp-2 group-hover:text-[var(--primary-purple)] transition-colors mb-1">
                            {book.titulo || book.title || 'Sem título'}
                          </h4>
                          <p className="text-[10px] text-gray-600 line-clamp-1">
                            {book.autor || book.author || 'Autor desconhecido'}
                          </p>
                          {(book.avaliacao || book.rating) && (
                            <div className="flex items-center gap-1 mt-1">
                              <StarOutlined className="text-[10px] text-yellow-500" />
                              <span className="text-[10px] text-gray-600">{book.avaliacao || book.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Grid principal de livros */}
              <div className="flex-1">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-5 2xl:grid-cols-7 gap-2 sm:gap-3 md:gap-4">
                  {books.map((book, index) => (
                    <BookCard
                      key={book.id || index}
                      id={book.id}
                      title={book.titulo || book.title || 'Sem título'}
                      author={book.autor || book.author || 'Autor desconhecido'}
                      rating={book.avaliacao || book.rating}
                      volume={book.volume}
                      cover={book.capa || book.imagem || book.imageUrl || '/placeholder-book.png'}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}