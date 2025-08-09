import { motion } from 'motion/react';

interface Category {
  name: string;
  icon: string;
  color: string;
  count: number;
}

interface CategoriesSectionProps {
  categories: Category[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Explore Categories
          </h2>
          <p className="text-white/80 text-lg drop-shadow">
            Discover amazing stories in your favorite topics
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group cursor-pointer"
            >
              <div className="bg-white/95 backdrop-blur rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/20 hover:border-orange-500/50">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold mb-1 text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm">{category.count} books</p>
                
                {/* Orange accent dot on hover */}
                <div className="w-2 h-2 bg-orange-500 rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300 shadow-lg">
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
}