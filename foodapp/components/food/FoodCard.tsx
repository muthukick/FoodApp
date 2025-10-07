import React from 'react';
import { StyleSheet, TouchableOpacity, View, Platform } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FoodItem } from '@/types/food';
import { useFoodContext } from '@/contexts/FoodContext';
import { useCartContext } from '@/contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/use-theme-color';

interface FoodCardProps {
  food: FoodItem;
  onPress?: (food: FoodItem) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onPress }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFoodContext();
  const { addToCart, getItemQuantity, updateQuantity, items } = useCartContext();
  const favoriteColor = useThemeColor({}, 'text');
  const cardBackground = useThemeColor({}, 'background');
  const borderColor = useThemeColor({ light: '#e0e0e0', dark: '#404040' }, 'text');
  
  const cartQuantity = getItemQuantity(food.id);
  const cartItem = items.find(item => item.foodId === food.id);

  const handleFavoritePress = () => {
    if (isFavorite(food.id)) {
      removeFromFavorites(food.id);
    } else {
      addToFavorites(food.id);
    }
  };

  const handleAddToCart = () => {
    addToCart(food.id, food.name, food.price, food.image);
  };

  const handleIncreaseQuantity = () => {
    if (cartItem) {
      updateQuantity(cartItem.id, cartQuantity + 1);
    }
  };

  const handleDecreaseQuantity = () => {
    if (cartItem && cartQuantity > 0) {
      updateQuantity(cartItem.id, cartQuantity - 1);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={14} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={14} color="#FFD700" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Ionicons key={`empty-₹{i}`} name="star-outline" size={14} color="#FFD700" />
      );
    }

    return stars;
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: cardBackground, borderColor }]}
      onPress={() => onPress?.(food)}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: food.image }}
          style={styles.image}
          contentFit="cover"
        />
        
        {!food.isAvailable && (
          <View style={styles.unavailableOverlay}>
            <ThemedText style={styles.unavailableText}>Unavailable</ThemedText>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="defaultSemiBold" style={styles.name} numberOfLines={1}>
            {food.name}
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.price}>
            ₹{food.price.toFixed(2)}
          </ThemedText>
        </View>
        
        <ThemedText style={styles.description} numberOfLines={2}>
          {food.description}
        </ThemedText>
        
        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            {food.rating && (
              <>
                <View style={styles.stars}>
                  {renderStars(food.rating)}
                </View>
                <ThemedText style={styles.ratingText}>
                  {food.rating.toFixed(1)}
                </ThemedText>
              </>
            )}
          </View>
          <View style={styles.categoryTag}>
            <ThemedText style={styles.categoryText}>
              {food.category}
            </ThemedText>
          </View>
        </View>

        {/* Cart Section */}
        <View style={styles.cartSection}>
          {cartQuantity === 0 ? (
            <TouchableOpacity
              style={[styles.addToCartButton, !food.isAvailable && styles.disabledButton]}
              onPress={handleAddToCart}
              disabled={!food.isAvailable}
            >
              <Ionicons name="add" size={20} color="white" />
              <ThemedText style={styles.addToCartText}>Add to Cart</ThemedText>
            </TouchableOpacity>
          ) : (
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleDecreaseQuantity}
              >
                <Ionicons name="remove" size={20} color="#4CAF50" />
              </TouchableOpacity>
              <ThemedText style={styles.quantityText}>{cartQuantity}</ThemedText>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleIncreaseQuantity}
              >
                <Ionicons name="add" size={20} color="#4CAF50" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginBottom: 16,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    } : {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }),
    borderWidth: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 160,
  },
  image: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  unavailableText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    marginRight: 8,
  },
  price: {
    fontSize: 18,
    color: '#4CAF50',
  },
  description: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    marginRight: 6,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
  },
  cartSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  addToCartButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
  },
  addToCartText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    padding: 8,
    marginHorizontal: 8,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
});