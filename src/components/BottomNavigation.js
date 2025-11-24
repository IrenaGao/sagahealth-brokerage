import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'spend', label: 'Spend', icon: 'wallet-outline' },
  { id: 'invest', label: 'Invest', icon: 'trending-up-outline' },
  { id: 'account', label: 'Account', icon: 'person-outline' },
];

export default function BottomNavigation({ activeTab = 'dashboard', onNavigate }) {
  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <View style={styles.container}>
        {navItems.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              onPress={() => {
                if (onNavigate) {
                  onNavigate(item.id);
                }
              }}
            >
              <Ionicons
                name={item.icon}
                size={24}
                color={isActive ? '#22C55E' : '#9CA3AF'}
              />
              <Text
                style={[
                  styles.navLabel,
                  isActive && styles.navLabelActive,
                  { marginTop: 4 },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  navItem: {
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  navLabelActive: {
    color: '#22C55E',
    fontWeight: '600',
  },
});

