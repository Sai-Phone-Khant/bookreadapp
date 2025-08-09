import { motion } from 'motion/react';
import { Star, TrendingUp } from 'lucide-react';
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

interface BestSellersSectionProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function BestSellersSection({ books, onBookSelect }: BestSellersSectionProps) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-5 h-5" />
            <span className="font-semibold">Best Sellers</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Most Popular Stories
          </h2>
          <p className="text-white/80 text-lg drop-shadow">
            The stories children love the most
          </p>
        </div>

        {/* Books Horizontal Scroll */}
        <div className="overflow-x-auto scrollbar-hide pb-4">
          <div className="flex gap-6 min-w-max px-4">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group cursor-pointer flex-shrink-0 w-72"
                onClick={() => onBookSelect(book)}
              >
                <div className="bg-white/95 backdrop-blur rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="flex">
                    {/* Book Cover */}
                    <div className="relative w-24 flex-shrink-0">
                      <ImageWithFallback
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="absolute top-1 left-1 bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                    </div>

                    {/* Book Details */}
                    <div className="flex-1 p-4">
                      <h3 className="font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                          <span className="text-sm font-semibold">{book.rating}</span>
                        </div>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                          {book.category}
                        </span>
                      </div>
                      
                      <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-colors">
                        Read Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}