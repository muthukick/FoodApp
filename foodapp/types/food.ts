export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  isAvailable: boolean;
}

export interface FoodContextType {
  foods: FoodItem[];
  favorites: string[];
  addToFavorites: (foodId: string) => void;
  removeFromFavorites: (foodId: string) => void;
  isFavorite: (foodId: string) => boolean;
  getFoodsByCategory: (category: string) => FoodItem[];
  searchFoods: (query: string) => FoodItem[];
}