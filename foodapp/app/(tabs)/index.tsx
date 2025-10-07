import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FoodList } from '@/components/food/FoodList';
import { FoodItem } from '@/types/food';

export default function HomeScreen() {
  const handleFoodPress = (food: FoodItem) => {
    // TODO: Navigate to food details screen
    console.log('Food pressed:', food.name);
  };

  const renderHeader = () => (
    <View>
      {/* Welcome section */}
      <ThemedView style={styles.welcomeContainer}>
        <ThemedText type="title" style={styles.welcomeTitle}>
          Welcome to FoodApp! 🍽️
        </ThemedText>
        <ThemedText style={styles.welcomeSubtitle}>
          Discover delicious food from our curated menu
        </ThemedText>
      </ThemedView>
    </View>
  );

  return (
    <FoodList onFoodPress={handleFoodPress} headerComponent={renderHeader} />
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
    paddingTop: 40, // Add padding for status bar
  },
  welcomeTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 16,
  },
});
