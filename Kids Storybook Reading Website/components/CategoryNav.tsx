import { Button } from './ui/button';

interface Category {
  name: string;
  icon: string;
}

interface CategoryNavProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryNav({ categories, selectedCategory, onSelectCategory }: CategoryNavProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Browse Categories</h3>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <Button
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            variant={selectedCategory === category.name ? "default" : "outline"}
            className={`
              px-4 py-2 rounded-lg transition-all duration-200
              ${selectedCategory === category.name 
                ? 'bg-teal-500 hover:bg-teal-600 text-white border-teal-500' 
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }
            `}
          >
            <span className="mr-2">{category.icon}</span>
            {category.name}
          </Button>
        ))}
      </div>
    </div>
  );
}