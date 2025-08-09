import { BookCard } from './BookCard';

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

interface BookGridProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
}

export function BookGrid({ books, onSelectBook }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <span className="text-2xl">📚</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No stories found</h3>
        <p className="text-gray-500">Try adjusting your search or filters to find more stories.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onClick={() => onSelectBook(book)}
        />
      ))}
    </div>
  );
}