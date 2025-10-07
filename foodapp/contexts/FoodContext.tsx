import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FoodItem, FoodContextType } from '@/types/food';


// TODO: Replace with real backend data fetching

// Sample food data
const sampleFoods: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh tomatoes, mozzarella, and basil',
    price: 120.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop',
    category: 'Pizza',
    rating: 4.5,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Chicken Caesar Salad',
    description: 'Crisp romaine lettuce with grilled chicken, parmesan, and croutons',
    price: 90.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop',
    category: 'Salad',
    rating: 4.2,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Beef Burger',
    description: 'Juicy beef patty with lettuce, tomato, cheese, and special sauce',
    price: 140.50,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
    category: 'Burger',
    rating: 4.7,
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with bacon, eggs, parmesan, and black pepper',
    price: 110.99,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300&h=200&fit=crop',
    category: 'Pasta',
    rating: 4.4,
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Fish & Chips',
    description: 'Crispy battered fish with golden fries and mushy peas',
    price: 130.99,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop',
    category: 'Seafood',
    rating: 4.3,
    isAvailable: false,
  },
  {
    id: '6',
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with layers of chocolate ganache',
    price: 60.99,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
    category: 'Dessert',
    rating: 4.8,
    isAvailable: true,
  },
];

const FoodContext = createContext<FoodContextType | undefined>(undefined);

export const useFoodContext = () => {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFoodContext must be used within a FoodProvider');
  }
  return context;
};

interface FoodProviderProps {
  children: ReactNode;
}

export const FoodProvider: React.FC<FoodProviderProps> = ({ children }) => {
  const [foods] = useState<FoodItem[]>(sampleFoods);
  const [favorites, setFavorites] = useState<string[]>([]);

  const addToFavorites = (foodId: string) => {
    setFavorites(prev => [...prev, foodId]);
  };

  const removeFromFavorites = (foodId: string) => {
    setFavorites(prev => prev.filter(id => id !== foodId));
  };

  const isFavorite = (foodId: string) => {
    return favorites.includes(foodId);
  };

  const getFoodsByCategory = (category: string) => {
    return foods.filter(food => food.category.toLowerCase() === category.toLowerCase());
  };

  const searchFoods = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return foods.filter(
      food =>
        food.name.toLowerCase().includes(lowercaseQuery) ||
        food.description.toLowerCase().includes(lowercaseQuery) ||
        food.category.toLowerCase().includes(lowercaseQuery)
    );
  };

  const value: FoodContextType = {
    foods,
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getFoodsByCategory,
    searchFoods,
  };

  return <FoodContext.Provider value={value}>{children}</FoodContext.Provider>;
};