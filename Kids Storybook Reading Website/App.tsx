import { useState } from "react";
import { Hero } from "./components/Hero";
import { CategoriesSection } from "./components/CategoriesSection";
import { FeaturedBooks } from "./components/FeaturedBooks";
import { BestSellersSection } from "./components/BestSellersSection";
import { NewArrivals } from "./components/NewArrivals";
import { BookReader } from "./components/BookReader";

// Mock data for storybooks
const mockBooks = [
  {
    id: 1,
    title: "The Magic Rainbow",
    author: "Emma Writer",
    category: "Adventure",
    ageGroup: "4-6",
    pages: 12,
    coverImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    description:
      "Follow Luna as she discovers a magical rainbow that leads to amazing adventures!",
    content:
      "Once upon a time, there was a little girl named Luna who loved rainbows...",
    rating: 4.8,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 2,
    title: "Brave Little Fox",
    author: "Sam Stories",
    category: "Friendship",
    ageGroup: "5-7",
    pages: 16,
    coverImage:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=400&fit=crop",
    description:
      "A heartwarming tale about a fox who learns the value of friendship.",
    content:
      "In a beautiful forest lived a little fox named Rusty...",
    rating: 4.9,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 3,
    title: "Princess and the Dragon",
    author: "Kate Tales",
    category: "Fantasy",
    ageGroup: "6-8",
    pages: 20,
    coverImage:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    description:
      "A brave princess befriends a lonely dragon in this magical story.",
    content:
      "In a kingdom far, far away, there lived a brave princess named Aria...",
    rating: 4.7,
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 4,
    title: "The Singing Bird",
    author: "Lily Music",
    category: "Music",
    ageGroup: "3-5",
    pages: 10,
    coverImage:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=300&h=400&fit=crop",
    description:
      "A little bird learns to sing and makes friends along the way.",
    content:
      "High up in an old oak tree lived a little bird named Melody...",
    rating: 4.6,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 5,
    title: "Space Explorer",
    author: "Max Universe",
    category: "Science",
    ageGroup: "7-9",
    pages: 24,
    coverImage:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300&h=400&fit=crop",
    description:
      "Join Captain Zoe on an exciting journey through space!",
    content:
      "Captain Zoe put on her space helmet and prepared for the adventure of a lifetime...",
    rating: 4.5,
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 6,
    title: "The Helpful Robot",
    author: "Tech Writer",
    category: "Science",
    ageGroup: "5-7",
    pages: 18,
    coverImage:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=400&fit=crop",
    description:
      "A kind robot helps everyone in the neighborhood.",
    content:
      "In a busy little town, there lived a helpful robot named Beep...",
    rating: 4.4,
    isBestSeller: false,
    isNewArrival: false,
  },
  {
    id: 7,
    title: "Ocean Adventures",
    author: "Marina Deep",
    category: "Adventure",
    ageGroup: "4-6",
    pages: 14,
    coverImage:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=400&fit=crop",
    description:
      "Dive into underwater adventures with friendly sea creatures.",
    content:
      "Deep beneath the ocean waves, there was a magical world...",
    rating: 4.7,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 8,
    title: "The Magical Garden",
    author: "Flora Green",
    category: "Fantasy",
    ageGroup: "3-5",
    pages: 12,
    coverImage:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=400&fit=crop",
    description:
      "A story about a garden where flowers can talk and trees can dance.",
    content:
      "In a secret corner of the world, there was a magical garden...",
    rating: 4.8,
    isBestSeller: false,
    isNewArrival: true,
  },
];

// Categories with icons
const categories = [
  {
    name: "Adventure",
    icon: "🗺️",
    color: "from-green-500 to-emerald-600",
    count: 15,
  },
  {
    name: "Friendship",
    icon: "💝",
    color: "from-pink-500 to-rose-600",
    count: 12,
  },
  {
    name: "Fantasy",
    icon: "🦄",
    color: "from-purple-500 to-violet-600",
    count: 18,
  },
  {
    name: "Music",
    icon: "🎵",
    color: "from-yellow-500 to-orange-600",
    count: 8,
  },
  {
    name: "Science",
    icon: "🔬",
    color: "from-blue-500 to-cyan-600",
    count: 10,
  },
  {
    name: "Nature",
    icon: "🌿",
    color: "from-teal-500 to-green-600",
    count: 14,
  },
];

export default function App() {
  const [selectedBook, setSelectedBook] = useState(null);

  // Filter books for different sections
  const bestSellers = mockBooks.filter(
    (book) => book.isBestSeller,
  );
  const newArrivals = mockBooks.filter(
    (book) => book.isNewArrival,
  );
  const featuredBooks = mockBooks.slice(0, 6);

  if (selectedBook) {
    return (
      <BookReader
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-teal-400 to-cyan-500"
      style={{ backgroundColor: "#20B2AA" }}
    >
      {/* Hero Section */}
      <Hero onBookSelect={setSelectedBook} />

      {/* Categories Section */}
      <CategoriesSection categories={categories} />

      {/* Featured Books Section */}
      <FeaturedBooks
        books={featuredBooks}
        onBookSelect={setSelectedBook}
      />

      {/* Best Sellers Section */}
      <BestSellersSection
        books={bestSellers}
        onBookSelect={setSelectedBook}
      />

      {/* New Arrivals Section */}
      <NewArrivals
        books={newArrivals}
        onBookSelect={setSelectedBook}
      />
    </div>
  );
}