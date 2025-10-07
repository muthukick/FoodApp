import { Tabs, useRouter } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCartContext } from '@/contexts/CartContext';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function CartTabIcon({ color }: { color: string }) {
  const { totalItems } = useCartContext();
  
  return (
    <View style={{ position: 'relative' }}>
      <IconSymbol size={28} name="basket.fill" color={color} />
      {totalItems > 0 && (
        <View style={{
          position: 'absolute',
          top: -8,
          right: -8,
          backgroundColor: '#FF6B6B',
          borderRadius: 10,
          minWidth: 20,
          height: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Text style={{
            color: 'white',
            fontSize: 12,
            fontWeight: 'bold',
          }}>
            {totalItems > 99 ? '99+' : totalItems}
          </Text>
        </View>
      )}
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const theme = Colors[colorScheme ?? 'light'];

  const handleLogout = () => {
    router.replace('/login');
  };

  const styles = StyleSheet.create({
    header: {
      paddingTop: 40,
      paddingHorizontal: 16,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: colorScheme === 'dark' ? '#404040' : '#e0e0e0',
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    profileButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 8,
      borderRadius: 20,
      backgroundColor: colorScheme === 'dark' ? '#2a2a2a' : '#f5f5f5',
    },
    profileInfo: {
      marginLeft: 8,
    },
    guestText: {
      fontSize: 14,
      fontWeight: '600',
    },
    logoutText: {
      fontSize: 12,
    }
  });

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
        header: ({ route }) => {
          if (route.name !== 'index') return null;
          return (
            <View style={[styles.header, { backgroundColor: theme.background }]}>
              <View style={styles.headerContent}>
                <TouchableOpacity style={styles.profileButton} onPress={handleLogout}>
                  <Ionicons name="person-circle-outline" size={32} color={theme.icon} />
                  <View style={styles.profileInfo}>
                    <Text style={[styles.guestText, { color: theme.text }]}>Guest User</Text>
                    <Text style={[styles.logoutText, { color: theme.tint }]}>Tap to logout</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          );
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => <CartTabIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
