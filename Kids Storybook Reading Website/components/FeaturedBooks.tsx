import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  ageGroup: string;
  pages: number;
  coverImage: string;
  description: string;
  rating: number;
}

interface FeaturedBooksProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function FeaturedBooks({ books, onBookSelect }: FeaturedBooksProps) {
  return (
    <section className="py-16 px-4 bg-white/10 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Featured Stories
          </h2>
          <p className="text-white/80 text-lg drop-shadow">
            Handpicked adventures for young readers
          </p>
        </div>

        {/* Books Grid - Only Covers */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {books.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group cursor-pointer"
              onClick={() => onBookSelect(book)}
            >
              <div className="relative">
                <ImageWithFallback
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-48 md:h-64 object-cover rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                />
                
                {/* Hover overlay with title */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="font-semibold text-sm md:text-base">{book.title}</h3>
                    <p className="text-xs text-white/80">by {book.author}</p>
                  </div>
                </div>
                
                {/* Orange accent on hover */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300 shadow-lg">
            View All Featured Stories
          </button>
        </div>
      </div>
    </section>
  );
}