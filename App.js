import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DashboardScreen from './src/screens/DashboardScreen';
import MarketplaceScreen from './src/screens/MarketplaceScreen';
import InvestmentScreen from './src/screens/InvestmentScreen';
import AccountScreen from './src/screens/AccountScreen';
import SpendingDetailScreen from './src/screens/SpendingDetailScreen';
import ReceiptDetailScreen from './src/screens/ReceiptDetailScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardScreen onNavigate={handleNavigate} />;
      case 'spend':
        return <MarketplaceScreen onNavigate={handleNavigate} />;
      case 'invest':
        return <InvestmentScreen onNavigate={handleNavigate} />;
      case 'account':
        return <AccountScreen onNavigate={handleNavigate} />;
      case 'spending-detail':
        return <SpendingDetailScreen onNavigate={handleNavigate} />;
      case 'receipt-detail':
        return <ReceiptDetailScreen onNavigate={handleNavigate} />;
      default:
        return <DashboardScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        {renderScreen()}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
