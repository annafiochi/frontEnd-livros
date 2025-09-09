'use client';

import { StarFilled } from '@ant-design/icons';

const BookCard = ({ title, author, rating, volume, cover, index }) => {
    return (
        <div className="flex-shrink-0 w-36 sm:w-40">
            <div className="relative mb-3 group cursor-pointer">
                <div
                    className="w-full h-50 sm:h-60 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow relative"
                    style={{
                        background: '#f0f0f0',
                    }}
                >
                    <img
                        src={cover}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            <div className="space-y-1">
                <h3 className="font-medium text-sm leading-tight text-[var(--text-dark)] line-clamp-2 text-center">
                    {title}
                </h3>
                {volume && (
                    <p className="text-xs text-gray-600 text-center">
                        {volume}
                    </p>
                )}
                {author && (
                    <p className="text-xs text-gray-500 text-center">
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
