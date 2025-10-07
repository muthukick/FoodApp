import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity, View, Platform } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCartContext } from '@/contexts/CartContext';
import { CartItem } from '@/types/cart';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function CartScreen() {
  const { items, totalAmount, totalItems, updateQuantity, removeFromCart, clearCart } = useCartContext();
  const cardBackground = useThemeColor({}, 'background');
  const borderColor = useThemeColor({ light: '#e0e0e0', dark: '#404040' }, 'text');

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={[styles.itemContainer, { backgroundColor: cardBackground, borderColor }]}>
      <Image source={{ uri: item.image }} style={styles.itemImage} contentFit="cover" />
      
      <View style={styles.itemContent}>
        <ThemedText type="defaultSemiBold" style={styles.itemName} numberOfLines={1}>
          {item.name}
        </ThemedText>
        <ThemedText style={styles.itemPrice}>
          ₹{item.price.toFixed(2)} each
        </ThemedText>
        <ThemedText style={styles.itemTotal}>
          Total: ₹{(item.price * item.quantity).toFixed(2)}
        </ThemedText>
      </View>

      <View style={styles.quantitySection}>
        <View style={styles.quantityControls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Ionicons name="remove" size={18} color="#4CAF50" />
          </TouchableOpacity>
          <ThemedText style={styles.quantityText}>{item.quantity}</ThemedText>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Ionicons name="add" size={18} color="#4CAF50" />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFromCart(item.id)}
        >
          <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <ThemedText type="title" style={styles.title}>
        Your Cart 🛒
      </ThemedText>
      {items.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
          <ThemedText style={styles.clearButtonText}>Clear All</ThemedText>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderEmpty = () => (
    <ThemedView style={styles.emptyContainer}>
      <Ionicons name="basket-outline" size={80} color="#ccc" />
      <ThemedText style={styles.emptyTitle}>Your cart is empty</ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        Add some delicious food items to get started!
      </ThemedText>
    </ThemedView>
  );

  const renderFooter = () => {
    if (items.length === 0) return null;

    return (
      <View style={styles.footer}>
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Total Items:</ThemedText>
            <ThemedText style={styles.summaryValue}>{totalItems}</ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="defaultSemiBold" style={styles.totalLabel}>
              Total Amount:
            </ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.totalAmount}>
              ₹{totalAmount.toFixed(2)}
            </ThemedText>
          </View>
        </View>
        
        <TouchableOpacity style={styles.checkoutButton}>
          <ThemedText style={styles.checkoutButtonText}>
            Proceed to Checkout
          </ThemedText>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 40, // Add padding for status bar
  },
  title: {
    flex: 1,
  },
  clearButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    } : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    }),
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  itemContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 2,
  },
  itemTotal: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  quantitySection: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  quantityButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    padding: 6,
    marginHorizontal: 4,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 25,
    textAlign: 'center',
  },
  removeButton: {
    backgroundColor: '#fee',
    borderRadius: 4,
    padding: 6,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
  footer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  summaryContainer: {
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalLabel: {
    fontSize: 18,
  },
  totalAmount: {
    fontSize: 18,
    color: '#4CAF50',
  },
  checkoutButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});