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
      className="flex-shrink-0 w-36 sm:w-40 cursor-pointer transform transition-all duration-200 hover:-translate-y-1" 
      onClick={handleClick}
    >
      <div className="relative mb-3 group">
        <div
          className="w-full h-50 sm:h-60 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-200"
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
          <div className="absolute inset-0 bg-[var(--primary-purple)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl"></div>
        </div>
      </div>
      <div className="space-y-1 transition-colors duration-300 group-hover:text-[var(--primary-purple)]">
        <h3 className="font-medium text-sm leading-tight text-[var(--text-dark)] line-clamp-2 text-center group-hover:text-[var(--primary-purple)] transition-colors duration-300">
          {title}
        </h3>
        {volume && (
          <p className="text-xs text-gray-600 text-center transition-colors duration-300">
            {volume}
          </p>
        )}
        {author && (
          <p className="text-xs text-gray-500 text-center transition-colors duration-300">
            {author}
          </p>
        )}
        {rating && (
          <div className="flex items-center justify-center gap-1">
            <StarFilled style={{ color: '#8902f7' }} className="text-xs" />
            <span className="text-xs text-gray-600">{rating}</span>
          </div>
        )}
      </div>
        </div>
    );
};

export default BookCard;
