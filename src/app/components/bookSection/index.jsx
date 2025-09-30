'use client';

import BookCard from './bookCard/page';
import { RightOutlined, LeftOutlined } from '@ant-design/icons';
import { useRef } from 'react';

const BookSection = ({ title, books, showMore = false }) => {
    const scrollRef = useRef(null);

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: 400,
                behavior: 'smooth'
            });
        }
    };

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: -400,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="px-4 py-6">
            <div className="max-w-7xl mx-auto">
                {title && (
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-[var(--primary-purple)] font-semibold text-lg">
                            {title}
                        </h2>
                        {showMore && (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={scrollLeft}
                                    className="flex items-center justify-center w-8 h-8 bg-[var(--primary-purple)] text-white rounded-full hover:bg-[var(--primary-purple)]/90 transition-colors"
                                >
                                    <LeftOutlined className="text-sm" />
                                </button>
                                <button
                                    onClick={scrollRight}
                                    className="flex items-center justify-center w-8 h-8 bg-[var(--primary-purple)] text-white rounded-full hover:bg-[var(--primary-purple)]/90 transition-colors"
                                >
                                    <RightOutlined className="text-sm" />
                                </button>
                            </div>
                        )}
                    </div>
                )}
                <div
                    ref={scrollRef}
                    className="overflow-x-auto scrollbar-hide"
                >
                    <div className="flex gap-4 pb-2" style={{ width: 'max-content' }}>
                        {books.map((book, index) => (
                            <BookCard
                                key={book.id || index}
                                id={book.id}
                                title={book.title}
                                author={book.author}
                                rating={book.rating}
                                volume={book.volume}
                                cover={book.cover}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookSection;
