import React, { useState, useEffect } from 'react';

// --- Mock Data Structures ---

// Mock list of all books
const mockBooks = [
  { 
    id: 101, 
    title: "The Silent Patient", 
    author: "Alex Michaelides", 
    price: 12.99, 
    rating: 4.5,
    category: "Thriller",
    description: "A sensational psychological thriller about a woman who shoots her husband and never speaks another word.",
    imageUrl: "https://placehold.co/100x150/334155/ffffff?text=Book+101"
  },
  { 
    id: 102, 
    title: "Where the Crawdads Sing", 
    author: "Delia Owens", 
    price: 14.50, 
    rating: 4.8,
    category: "Literary Fiction",
    description: "A stunning coming-of-age story and a mesmerizing ode to the natural world.",
    imageUrl: "https://placehold.co/100x150/475569/ffffff?text=Book+102"
  },
  { 
    id: 103, 
    title: "The Midnight Library", 
    author: "Matt Haig", 
    price: 9.99, 
    rating: 4.6,
    category: "Fantasy",
    description: "A library that contains books allowing her to live out her other lives.",
    imageUrl: "https://placehold.co/100x150/64748b/ffffff?text=Book+103"
  },
  { 
    id: 104, 
    title: "Project Hail Mary", 
    author: "Andy Weir", 
    price: 15.99, 
    rating: 4.7,
    category: "Sci-Fi",
    description: "An astronaut wakes up with no memory of his mission or himself, but must save Earth.",
    imageUrl: "https://placehold.co/100x150/94a3b8/ffffff?text=Book+104"
  },
  { 
    id: 105, 
    title: "Educated", 
    author: "Tara Westover", 
    price: 11.25, 
    rating: 4.4,
    category: "Memoir",
    description: "A memoir about a young woman who, kept out of school by her survivalist family, goes on to earn a PhD.",
    imageUrl: "https://placehold.co/100x150/a1a1aa/ffffff?text=Book+105"
  },
];

// Mock list of categories
const mockCategories = [
  { id: 'all', name: 'All Books' },
  { id: 'thriller', name: 'Thriller' },
  { id: 'sci-fi', name: 'Sci-Fi' },
  { id: 'fantasy', name: 'Fantasy' },
  { id: 'literary-fiction', name: 'Literary Fiction' },
  { id: 'memoir', name: 'Memoir' },
];


// --- API Service Hook ---

/**
 * Custom hook to simulate API interactions for books and data.
 * This is where actual `fetch` or `axios` calls would go in a real app.
 */
export const useBookApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const simulateDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

  /**
   * Fetches the entire list of books.
   */
  const fetchAllBooks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await simulateDelay(); // Simulate network latency
      // In a real app: const response = await fetch('/api/books');
      // const data = await response.json();
      
      // Return mock data
      return mockBooks; 
    } catch (e) {
      console.error("API Error fetching all books:", e);
      setError("Failed to load book data. Please try again.");
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fetches a single book by ID.
   */
  const fetchBookById = async (bookId) => {
    setIsLoading(true);
    setError(null);
    try {
      await simulateDelay();
      const book = mockBooks.find(b => b.id === bookId);
      
      if (!book) {
        throw new Error("Book not found.");
      }
      return book;
    } catch (e) {
      console.error(`API Error fetching book ${bookId}:`, e);
      setError(`Failed to load details for book ID ${bookId}.`);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fetches the list of available categories.
   */
  const fetchCategories = async () => {
    try {
      await simulateDelay(200); // Shorter delay for faster lookup data
      return mockCategories;
    } catch (e) {
      console.error("API Error fetching categories:", e);
      return [];
    }
  };
  
  // --- Search and Filtering Logic (Implemented locally for mock data) ---

  /**
   * Searches books based on a query, simulating server-side filtering.
   */
  const searchBooks = async (query) => {
    if (!query) return mockBooks;
    
    setIsLoading(true);
    await simulateDelay(300);

    const lowerCaseQuery = query.toLowerCase();
    const filteredBooks = mockBooks.filter(book => 
      book.title.toLowerCase().includes(lowerCaseQuery) ||
      book.author.toLowerCase().includes(lowerCaseQuery) ||
      book.category.toLowerCase().includes(lowerCaseQuery)
    );

    setIsLoading(false);
    return filteredBooks;
  };


  return {
    fetchAllBooks,
    fetchBookById,
    fetchCategories,
    searchBooks,
    isLoading,
    error,
  };
};

// Exporting the mock data itself for direct use in Context setup if needed
export const initialMockBooks = mockBooks;
export const initialMockCategories = mockCategories;
