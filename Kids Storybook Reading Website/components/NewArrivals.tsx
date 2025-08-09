import { motion } from 'motion/react';
import { Sparkles, Calendar, Star } from 'lucide-react';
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

interface NewArrivalsProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function NewArrivals({ books, onBookSelect }: NewArrivalsProps) {
  return (
    <section className="py-16 px-4 bg-white/5 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">New Arrivals</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Fresh Stories Just Added
          </h2>
          <p className="text-white/80 text-lg drop-shadow">
            Brand new adventures waiting to be discovered
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group cursor-pointer"
              onClick={() => onBookSelect(book)}
            >
              <div className="bg-white/95 backdrop-blur rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 relative">
                {/* New Badge */}
                <div className="absolute top-3 right-3 z-10 bg-orange-500 text-white rounded-full px-2 py-1 text-xs font-bold">
                  NEW
                </div>

                {/* Book Cover */}
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent h-20"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="w-3 h-3" />
                      <span>Just added</span>
                    </div>
                  </div>
                </div>

                {/* Book Details */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                      <span className="text-sm font-semibold">{book.rating}</span>
                    </div>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                      {book.ageGroup}
                    </span>
                  </div>
                  
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-sm font-semibold transition-colors">
                    Discover Story
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-white/20 backdrop-blur-sm text-white border-2 border-orange-500 hover:bg-orange-500 hover:border-orange-500 px-8 py-3 rounded-full font-semibold transition-all duration-300">
            View All New Arrivals
          </button>
        </div>
      </div>
    </section>
  );
}