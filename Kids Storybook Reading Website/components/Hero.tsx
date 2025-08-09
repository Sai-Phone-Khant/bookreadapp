import { useState, useRef, useEffect } from 'react';
import { Search, Menu, User, ShoppingCart } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onBookSelect: (book: any) => void;
}

// Fox SVG component to match the design
const FoxIllustration = () => (
  <div className="relative w-48 h-48 mx-auto mb-8">
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {/* Fox body */}
      <ellipse cx="100" cy="140" rx="45" ry="35" fill="#FF7A4A" />
      
      {/* Fox head */}
      <ellipse cx="100" cy="80" rx="35" ry="30" fill="#FF7A4A" />
      
      {/* Fox ears */}
      <path d="M75 60 L85 40 L95 60 Z" fill="#FF7A4A" />
      <path d="M105 60 L115 40 L125 60 Z" fill="#FF7A4A" />
      
      {/* Inner ears */}
      <path d="M78 58 L85 45 L92 58 Z" fill="#FF5722" />
      <path d="M108 58 L115 45 L122 58 Z" fill="#FF5722" />
      
      {/* Fox face markings */}
      <ellipse cx="100" cy="85" rx="25" ry="20" fill="#FFB380" />
      
      {/* Eyes */}
      <circle cx="90" cy="75" r="3" fill="#2C1810" />
      <circle cx="110" cy="75" r="3" fill="#2C1810" />
      
      {/* Nose */}
      <path d="M100 85 L95 90 L105 90 Z" fill="#2C1810" />
      
      {/* Mouth */}
      <path d="M100 90 Q95 95 90 90" stroke="#2C1810" strokeWidth="1.5" fill="none" />
      <path d="M100 90 Q105 95 110 90" stroke="#2C1810" strokeWidth="1.5" fill="none" />
      
      {/* Tail */}
      <ellipse cx="145" cy="130" rx="15" ry="40" fill="#FF7A4A" transform="rotate(30 145 130)" />
      <ellipse cx="145" cy="130" rx="8" ry="25" fill="#FFB380" transform="rotate(30 145 130)" />
      
      {/* Legs */}
      <rect x="85" y="165" width="8" height="20" rx="4" fill="#2C1810" />
      <rect x="107" y="165" width="8" height="20" rx="4" fill="#2C1810" />
    </svg>
  </div>
);

export function Hero({ onBookSelect }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [centerBookIndex, setCenterBookIndex] = useState(2); // Start with third book in center
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const featuredBooks = [
    {
      id: 1,
      title: "The Magic Rainbow",
      coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Brave Little Fox",
      coverImage: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Princess and the Dragon",
      coverImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop"
    },
    {
      id: 4,
      title: "The Singing Bird",
      coverImage: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=300&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Space Explorer",
      coverImage: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Ocean Adventures",
      coverImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=400&fit=crop"
    },
    {
      id: 7,
      title: "The Magical Garden",
      coverImage: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=400&fit=crop"
    }
  ];

  // Handle scroll to determine center book
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;
    
    const bookElements = container.children;
    let closestIndex = 0;
    let closestDistance = Infinity;
    
    for (let i = 0; i < bookElements.length; i++) {
      const bookRect = bookElements[i].getBoundingClientRect();
      const bookCenter = bookRect.left + bookRect.width / 2;
      const distance = Math.abs(containerCenter - bookCenter);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    }
    
    setCenterBookIndex(closestIndex);
  };

  // Initial center book setup
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const bookWidth = 120; // Approximate width including gap
      const initialScroll = bookWidth * 2; // Start with third book centered
      container.scrollLeft = initialScroll;
      handleScroll();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search functionality here
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-8 relative">
      {/* Navigation */}
      <div className="absolute top-0 left-0 right-0 p-6 z-10">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-2">
            <Menu className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg">MR. FOX</span>
          </div>
          <div className="flex items-center gap-4">
            <User className="w-6 h-6 text-white cursor-pointer hover:text-orange-200 transition-colors" />
            <div className="relative cursor-pointer">
              <ShoppingCart className="w-6 h-6 text-white hover:text-orange-200 transition-colors" />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content - directly on the turquoise background */}
      <div className="w-full max-w-4xl mx-auto text-center text-white">
        {/* Fox illustration */}
        <FoxIllustration />

        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight text-white drop-shadow-lg">
          THE PLACE WHERE
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-white drop-shadow-lg">
          THE BEST CHILDREN BOOKS MEET
        </h2>

        {/* Search bar */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Input
              type="text"
              placeholder="Book Name or ISBN"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-4 text-lg rounded-full border-2 border-white/30 focus:border-white focus:outline-none bg-white/20 backdrop-blur-sm text-white placeholder:text-white/70"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>

        {/* Scrollable books section */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white/90 mb-6 drop-shadow">TODAY'S BOOKS</h3>
          
          {/* Scrollable container */}
          <div className="relative max-w-md mx-auto">
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-6 px-4"
              style={{ 
                scrollPadding: '0 50%',
                scrollBehavior: 'smooth',
                height: '160px' // Fixed height to accommodate scaled books (28 * 1.3 ≈ 36px + padding)
              }}
              onScroll={handleScroll}
            >
              {featuredBooks.map((book, index) => {
                const isCenter = index === centerBookIndex;
                const scale = isCenter ? 1.3 : 0.8;
                const opacity = isCenter ? 1 : 0.7;
                
                return (
                  <div
                    key={book.id}
                    className="flex-shrink-0 cursor-pointer snap-center transition-all duration-300 ease-out flex items-center"
                    style={{
                      transform: `scale(${scale})`,
                      opacity: opacity,
                      zIndex: isCenter ? 10 : 1
                    }}
                    onClick={() => onBookSelect(book)}
                  >
                    <div className="relative">
                      <ImageWithFallback
                        src={book.coverImage}
                        alt={book.title}
                        className="w-16 h-24 md:w-20 md:h-28 object-cover rounded-lg shadow-2xl border-2 border-white/30"
                      />
                      {isCenter && (
                        <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Gradient overlays for scroll indication */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-teal-500 to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-teal-500 to-transparent pointer-events-none"></div>
          </div>
          
          {/* Book title display */}
          <div className="mt-4 h-6">
            <p className="text-white/90 font-medium text-sm drop-shadow">
              {featuredBooks[centerBookIndex]?.title}
            </p>
          </div>
        </div>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-orange-400/70 rounded-full"></div>
      <div className="absolute top-32 right-20 w-8 h-8 bg-orange-500/50 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-white/30 rounded-full"></div>
      <div className="absolute bottom-40 right-40 w-6 h-6 bg-orange-300/80 rounded-full"></div>
    </section>
  );
}