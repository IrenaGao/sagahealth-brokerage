import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import BottomNavigation from '../components/BottomNavigation';
import HSABalanceSection from '../components/HSABalanceSection';
import InvestingSection from '../components/InvestingSection';
import LendingSection from '../components/LendingSection';
import SpendingSection from '../components/SpendingSection';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <HSABalanceSection />
        <InvestingSection />
        <LendingSection />
        <SpendingSection onNavigate={onNavigate} />
      </ScrollView>
      <BottomNavigation activeTab="dashboard" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
});


