import React, { useState } from 'react';
import { FlatList, StyleSheet, View, TextInput, Platform } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FoodCard } from '@/components/food/FoodCard';
import { useFoodContext } from '@/contexts/FoodContext';
import { FoodItem } from '@/types/food';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';

interface FoodListProps {
  onFoodPress?: (food: FoodItem) => void;
  headerComponent?: () => React.ReactElement;
}

export const FoodList: React.FC<FoodListProps> = ({ onFoodPress, headerComponent }) => {
  const { foods, searchFoods } = useFoodContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedFoods, setDisplayedFoods] = useState(foods);
  
  const inputBackground = useThemeColor({ light: '#f5f5f5', dark: '#2a2a2a' }, 'background');
  const inputBorder = useThemeColor({ light: '#e0e0e0', dark: '#404040' }, 'text');
  const placeholderColor = useThemeColor({ light: '#999', dark: '#666' }, 'text');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setDisplayedFoods(foods);
    } else {
      const results = searchFoods(query);
      setDisplayedFoods(results);
    }
  };

  const renderFoodItem = ({ item }: { item: FoodItem }) => (
    <FoodCard food={item} onPress={onFoodPress} />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <ThemedText type="title" style={styles.title}>
        Our Menu
      </ThemedText>
      <View style={[styles.searchContainer, { backgroundColor: inputBackground, borderColor: inputBorder }]}>
        <Ionicons name="search" size={20} color={placeholderColor} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: useThemeColor({}, 'text') }]}
          placeholder="Search for food..."
          placeholderTextColor={placeholderColor}
          value={searchQuery}
          onChangeText={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <Ionicons
            name="close"
            size={20}
            color={placeholderColor}
            style={styles.clearIcon}
            onPress={() => handleSearch('')}
          />
        )}
      </View>
      {searchQuery.length > 0 && (
        <ThemedText style={styles.resultText}>
          {displayedFoods.length} result{displayedFoods.length !== 1 ? 's' : ''} found
        </ThemedText>
      )}
    </View>
  );

  const renderEmpty = () => (
    <ThemedView style={styles.emptyContainer}>
      <Ionicons name="restaurant-outline" size={64} color={placeholderColor} />
      <ThemedText style={styles.emptyTitle}>No food items found</ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        {searchQuery ? 'Try adjusting your search terms' : 'Our menu is being updated'}
      </ThemedText>
    </ThemedView>
  );

  const renderCompleteHeader = () => (
    <>
      {headerComponent && headerComponent()}
      {renderHeader()}
    </>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={displayedFoods}
        renderItem={renderFoodItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderCompleteHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 20,
    paddingTop: 10,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderWidth: 1,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    ...(Platform.OS === 'web' && {
      outlineWidth: 0,
    } as any),
  },
  clearIcon: {
    marginLeft: 8,
    padding: 4,
  },
  resultText: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
});