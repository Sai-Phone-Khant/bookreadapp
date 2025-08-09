import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, ChevronLeft, ChevronRight, Home, ExternalLink } from 'lucide-react';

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
  rating: number;
}

interface BookReaderProps {
  book: Book;
  onClose: () => void;
}

export function BookReader({ book, onClose }: BookReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);

  // Mock story pages - in a real app, this would come from the book data
  const pages = [
    `${book.content}\n\nLuna had always been fascinated by rainbows. Whenever storm clouds gathered and the sun peeked through, she would run outside, hoping to catch a glimpse of those magical arcs of color.`,
    
    "One particularly rainy afternoon, as Luna watched droplets race down her window, something extraordinary happened. A rainbow appeared, but this one was different. It seemed to shimmer and dance, almost as if it were alive.",
    
    "Curious and brave, Luna put on her rain boots and stepped outside. As she approached the rainbow, she noticed it was touching the ground in her very own backyard! She had heard stories about pots of gold at the end of rainbows, but she had never expected to find one so close to home.",
    
    "As Luna reached out to touch the rainbow, something magical happened. The colors began to swirl around her, lifting her gently into the air. She found herself sliding down the rainbow like it was the most wonderful slide in the world!",
    
    "The rainbow carried Luna to a land she had never seen before. Everything was more colorful here - the grass was greener, the sky was bluer, and flowers bloomed in every color imaginable. She realized she had discovered the secret Rainbow Kingdom!",
    
    "In this magical place, Luna met friendly creatures who lived among the colors. There were purple butterflies that sang lullabies, orange rabbits who told jokes, and blue birds who painted the sky each morning.",
    
    "The creatures told Luna that the Rainbow Kingdom was in danger. A great storm was coming that would wash away all the colors unless someone brave enough could help them save their home.",
    
    "Luna knew she had to help. Together with her new friends, she gathered magical color crystals from around the kingdom. Each crystal held the power to restore color to anything it touched.",
    
    "As the storm approached, Luna and her friends worked together to create a protective barrier of colors around the kingdom. The crystals glowed brightly, their rainbow light pushing back the gray storm clouds.",
    
    "When the storm passed, the Rainbow Kingdom was safe, more beautiful than ever. The grateful creatures gave Luna a special gift - a small rainbow crystal that would always remind her of her adventure and the friends she had made.",
    
    "Luna slid back down the rainbow to her own backyard, but now she knew that magic was all around her. Whenever she saw a rainbow in the sky, she would smile, knowing that somewhere beyond it, her friends in the Rainbow Kingdom were waiting.",
    
    "From that day forward, Luna looked at the world differently. She noticed the rainbow in soap bubbles, in dewdrops on spider webs, and in the way sunlight danced through rain. She had learned that the most magical adventures often begin right in your own backyard. The End."
  ];

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const geminiUrl = "https://g.co/gemini/share/b17db1bfb4d3";

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 to-cyan-500 flex flex-col" style={{ backgroundColor: '#20B2AA' }}>
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Books
            </Button>
            <div className="text-white">
              <h1 className="font-bold text-lg">{book.title}</h1>
              <p className="text-white/80 text-sm">by {book.author}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => window.open(geminiUrl, '_blank')}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Open in New Tab
            </Button>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Home className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Reading Content - Full Width Iframe */}
      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-6xl mx-auto h-full">
          <Card className="bg-white rounded-xl shadow-sm border border-gray-200 h-full min-h-[600px]">
            <div className="h-full p-4">
              {/* Full-width iframe */}
              <div className="w-full h-full rounded-lg overflow-hidden shadow-md border border-gray-200">
                <iframe
                  src={geminiUrl}
                  title="Gemini Shared Content"
                  className="w-full h-full min-h-[500px]"
                  frameBorder="0"
                  allowFullScreen
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-top-navigation"
                  onError={(e) => console.error('Iframe error:', e)}
                />
              </div>
              
              {/* Fallback message if iframe doesn't load */}
              <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-orange-800 text-sm">
                  <strong>Note:</strong> If the content doesn't load above, it may be due to security restrictions. 
                  You can{' '}
                  <button
                    onClick={() => window.open(geminiUrl, '_blank')}
                    className="text-orange-600 hover:text-orange-700 underline font-medium"
                  >
                    open the link in a new tab
                  </button>
                  {' '}to view the Gemini content.
                </p>
              </div>
            </div>
          </Card>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <Button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="bg-orange-500 hover:bg-orange-600 text-white disabled:bg-gray-300 disabled:text-gray-500"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="flex items-center gap-4">
              <span className="text-white font-medium">
                Page {currentPage + 1} of {pages.length}
              </span>
              <div className="flex gap-1">
                {pages.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentPage ? 'bg-orange-500' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            <Button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              className="bg-orange-500 hover:bg-orange-600 text-white disabled:bg-gray-300 disabled:text-gray-500"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}