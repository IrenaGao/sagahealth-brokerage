import React, { useState } from 'react';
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

const { width } = Dimensions.get('window');

const categories = [
  { name: 'Prescription', amount: 165.40, percentage: 40, color: '#86EFAC' },
  { name: "Doctor's visit", amount: 144.30, percentage: 35, color: '#4ADE80' },
  { name: 'Wellness', amount: 102.48, percentage: 25, color: '#22C55E' },
];

const purchases = [
  {
    id: 1,
    title: 'Prescription refill',
    category: 'Prescription',
    merchant: 'RiteAid Pharmacy',
    amount: 26.40,
    icon: 'pills',
    iconType: 'material',
  },
  {
    id: 2,
    title: 'Primary care visit',
    category: "Doctor's visit",
    merchant: 'City Clinic',
    amount: 85.00,
    icon: 'medical-outline',
    iconType: 'ionicons',
  },
  {
    id: 3,
    title: 'Dental cleaning',
    category: "Doctor's visit",
    merchant: 'Delta Dental',
    amount: 120.00,
    icon: 'grid-outline',
    iconType: 'ionicons',
  },
  {
    id: 4,
    title: 'Physical therapy',
    category: 'Wellness',
    merchant: 'Motion PT',
    amount: 74.50,
    icon: 'heart-pulse',
    iconType: 'material',
  },
  {
    id: 5,
    title: 'Gym membership',
    category: 'Wellness',
    merchant: 'Core Strength',
    amount: 49.99,
    icon: 'dumbbell',
    iconType: 'material',
  },
];

export default function SpendingDetailScreen({ onNavigate }) {
  const [selectedPeriod, setSelectedPeriod] = useState('Month');

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Spending</Text>
          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Spending Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>October total</Text>
              <Text style={styles.summaryAmount}>$412.18</Text>
              <Text style={styles.summarySubtext}>9 purchases</Text>
            </View>
            <View style={styles.monthNavigation}>
              <TouchableOpacity style={styles.monthNavButton}>
                <Ionicons name="chevron-back" size={20} color="#86EFAC" />
              </TouchableOpacity>
              <View style={[styles.monthNavActive, { marginHorizontal: 8 }]}>
                <Text style={styles.monthNavActiveText}>Oct 2024</Text>
              </View>
              <TouchableOpacity style={styles.monthNavButton}>
                <Ionicons name="chevron-forward" size={20} color="#86EFAC" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.periodSelector}>
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedPeriod === 'Month' && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod('Month')}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === 'Month' && styles.periodButtonTextActive,
                ]}
              >
                Month
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedPeriod === '1 Year' && styles.periodButtonActive,
                { marginLeft: 8 },
              ]}
              onPress={() => setSelectedPeriod('1 Year')}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === '1 Year' && styles.periodButtonTextActive,
                ]}
              >
                1 Year
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedPeriod === '2 Years' && styles.periodButtonActive,
                { marginLeft: 8 },
              ]}
              onPress={() => setSelectedPeriod('2 Years')}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === '2 Years' && styles.periodButtonTextActive,
                ]}
              >
                2 Years
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.averageContainer}>
            <Text style={styles.averageText}>$45.80 avg / visit</Text>
          </View>
        </View>

        {/* Category Breakdown Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Category breakdown</Text>
            <Text style={styles.sectionSubtext}>All lines visible</Text>
          </View>
          <View style={styles.categorySubheader}>
            <Text style={styles.categorySubtitle}>Where your HSA went</Text>
            <Text style={styles.categoryHint}>Tap a slice to filter</Text>
          </View>
          {categories.map((category, index) => (
            <View key={index} style={styles.categoryItem}>
              <View style={styles.categoryLeft}>
                <View style={[styles.categoryDot, { backgroundColor: category.color }]} />
                <Text style={styles.categoryName}>{category.name}</Text>
              </View>
              <View style={styles.categoryRight}>
                <Text style={styles.categoryAmount}>${category.amount.toFixed(2)}</Text>
                <Text style={styles.categoryPercentage}>({category.percentage}%)</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Itemized Purchases Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Itemized purchases</Text>
            <Text style={styles.dateRange}>Oct 1 - Oct 31</Text>
          </View>
          <View style={styles.purchasesHeader}>
            <Text style={styles.purchasesHeaderText}>Purchase • Merchant</Text>
            <Text style={styles.purchasesHeaderText}>Amount</Text>
          </View>
          {purchases.map((purchase) => (
            <TouchableOpacity
              key={purchase.id}
              style={styles.purchaseItem}
              onPress={() => onNavigate && onNavigate('receipt-detail')}
            >
              <View style={styles.purchaseLeft}>
                <View style={styles.purchaseIconContainer}>
                  {purchase.iconType === 'ionicons' ? (
                    <Ionicons name={purchase.icon} size={20} color="#22C55E" />
                  ) : (
                    <MaterialCommunityIcons name={purchase.icon} size={20} color="#22C55E" />
                  )}
                </View>
                <View style={styles.purchaseInfo}>
                  <Text style={styles.purchaseTitle}>{purchase.title}</Text>
                  <Text style={styles.purchaseDetails}>
                    {purchase.category} • {purchase.merchant}
                  </Text>
                </View>
              </View>
              <Text style={styles.purchaseAmount}>-${purchase.amount.toFixed(2)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <BottomNavigation activeTab="spend" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  calendarButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  summarySubtext: {
    fontSize: 14,
    color: '#6B7280',
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthNavButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthNavActive: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  monthNavActiveText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  periodSelector: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  periodButtonActive: {
    backgroundColor: '#22C55E',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  averageContainer: {
    alignItems: 'flex-end',
  },
  averageText: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    marginTop: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  sectionSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  categorySubheader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  categoryHint: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  categoryRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginRight: 8,
  },
  categoryPercentage: {
    fontSize: 14,
    color: '#6B7280',
  },
  dateRange: {
    fontSize: 14,
    color: '#6B7280',
  },
  purchasesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  purchasesHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  purchaseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 4,
  },
  purchaseLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  purchaseIconContainer: {
    marginRight: 12,
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  purchaseDetails: {
    fontSize: 13,
    color: '#6B7280',
  },
  purchaseAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});

