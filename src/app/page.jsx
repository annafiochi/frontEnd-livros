'use client';

import { useState, useEffect } from 'react';
import Header from './components/header/index';
//import BookSection from './components/bookSection/index';
import { useRouter } from 'next/navigation';
//import ErrorPage from './components/errorpage/index';


export default function Home() {
  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  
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
  
        setBooks(data)
      }
      catch (error) {
        console.error('Erro ao buscar livros:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    if (apiUrl) {
      fetchFeaturedBooks();
    }
  }, [apiUrl]);


  return (
    <div className="min-h-screen bg-[var(--off-white)]">
      <Header />

      <main className="pt-4">
        <h2 className="text-2xl font-bold text-center mb-6">Bem vindo de volta Leitor(a)!</h2>
        
        {loading ? (
          <div className="text-center">
            <p>Carregando livros...</p>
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
          <div className="flex flex-row gap-6 justify-center items-start overflow-x-auto px-4 py-2">
            {books.map((book, index) => (
              <div key={book.id || index} className="flex flex-col items-center bg-white rounded-lg shadow-md p-4 min-w-[150px] max-w-[150px]">
                <img
                  src={book.capa || book.imagem || book.imageUrl || '/placeholder-book.png'}
                  alt={book.titulo || book.title || 'Sem título'}
                  className="w-28 h-40 object-cover rounded mb-2 border"
                />
                <div className="font-semibold text-center text-sm mb-1 truncate w-full">
                  {book.titulo || book.title || 'Sem título'}
                </div>
                <div className="text-xs text-gray-600 text-center mb-1 truncate w-full">
                  {book.autor || book.author || 'Autor desconhecido'}
                </div>
                <div className="text-xs text-blue-700 text-center font-bold">
                  {book.avaliacao || book.rating || 'Sem avaliação'}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}