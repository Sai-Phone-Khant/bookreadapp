import { Search, Filter, BookOpen, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onToggleFilters: () => void;
}

export function Header({ searchQuery, setSearchQuery, onToggleFilters }: HeaderProps) {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-300 shadow-xl border-b-8 border-yellow-500"
    >
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div 
              className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <motion.h1 
                className="text-4xl font-bold text-white drop-shadow-lg"
                style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
              >
                📚 StoryLand 🌟
              </motion.h1>
              <motion.p 
                className="text-lg text-yellow-100 font-medium"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Where magical stories come alive! ✨
              </motion.p>
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            className="flex-1 max-w-md mx-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2"
              >
                <Search className="text-yellow-600 w-5 h-5" />
              </motion.div>
              <Input
                type="text"
                placeholder="🔍 Search for magical stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 w-full rounded-full border-4 border-yellow-500 focus:border-orange-400 bg-white text-lg shadow-lg placeholder:text-yellow-600"
              />
              <motion.div
                className="absolute right-4 top-1/2 transform -translate-y-1/2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="w-5 h-5 text-yellow-500" />
              </motion.div>
            </div>
          </motion.div>

          {/* Filter Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onToggleFilters}
              className="rounded-full border-4 border-white bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg shadow-lg font-bold"
            >
              <Filter className="w-6 h-6 mr-2" />
              🎯 Filters
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}