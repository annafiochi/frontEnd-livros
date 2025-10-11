'use client';

import { StarFilled } from '@ant-design/icons';
import { useRouter } from 'next/navigation';

const BookCard = ({ title, author, rating, volume, cover, index, id }) => {
  const router = useRouter();

  const handleClick = () => {
    if (id) {
      router.push(`/livro/${id}`);
    } else {
      console.warn('ID do livro não encontrado:', { title, id });
    }
  };

  return (
    <div 
      className="w-full cursor-pointer transform transition-all duration-200 hover:-translate-y-1" 
      onClick={handleClick}
    >
      <div className="relative mb-2 group">
        <div
          className="w-full aspect-[2/3] rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-200"
          style={{
            background: '#f0f0f0',
          }}
        >
          <img
            src={cover}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay sutil no hover */}
          <div className="absolute inset-0 bg-[var(--primary-purple)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"></div>
        </div>
      </div>
      <div className="space-y-0.5 transition-colors duration-300">
        <h3 className="font-medium text-xs leading-tight text-[var(--text-dark)] line-clamp-2 text-center group-hover:text-[var(--primary-purple)] transition-colors duration-300">
          {title}
        </h3>
        {author && (
          <p className="text-[10px] text-gray-500 text-center line-clamp-1 transition-colors duration-300">
            {author}
          </p>
        )}
      </div>
    </div>
  );
};

export default BookCard;
