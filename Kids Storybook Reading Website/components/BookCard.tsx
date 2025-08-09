import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BookOpen, Clock } from 'lucide-react';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  ageGroup: string;
  pages: number;
  coverImage: string;
  description: string;
  content: string;
}

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
  return (
    <Card className="group cursor-pointer overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-200">
      <div className="relative">
        <ImageWithFallback
          src={book.coverImage}
          alt={book.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Badge className="bg-white/90 text-gray-700 text-xs">
            {book.ageGroup}
          </Badge>
        </div>
        <div className="absolute top-3 left-3">
          <Badge className="bg-teal-500 text-white text-xs">
            {book.category}
          </Badge>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{book.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>{book.pages} pages</span>
          </div>
        </div>
        
        <Button 
          onClick={onClick}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-lg py-2 transition-colors duration-200"
        >
          <BookOpen className="w-4 h-4 mr-2" />
          Read Story
        </Button>
      </div>
    </Card>
  );
}