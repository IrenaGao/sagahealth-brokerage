import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BottomNavigation from '../components/BottomNavigation';

const { width } = Dimensions.get('window');

const timeframes = ['1M', '3M', '6M', '1Y', 'All'];

const portfolioAllocation = [
  { label: 'Core Portfolio', percentage: 42, color: '#15803D' },
  { label: 'US Equities', percentage: 26, color: '#22C55E' },
  { label: 'Bonds & Cash', percentage: 32, color: '#9CA3AF' },
];

const holdings = [
  {
    id: 1,
    title: 'Core Portfolio',
    subtitle: 'Balanced risk',
    value: '$6,250.00',
    icon: 'folder-outline',
  },
  {
    id: 2,
    title: 'S&P 500 Index',
    subtitle: 'Core holding',
    value: '$385.20',
    icon: 'pulse-outline',
  },
];

export default function InvestmentScreen({ onNavigate }) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M');

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Portfolio Performance Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Portfolio Performance</Text>
            <TouchableOpacity>
              <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.portfolioValueContainer}>
            <View>
              <Text style={styles.portfolioValueLabel}>Portfolio Value</Text>
              <Text style={styles.portfolioValue}>$9,340.55</Text>
            </View>
            <View style={styles.positiveBadge}>
              <Text style={styles.positiveBadgeText}>+3.8%</Text>
            </View>
          </View>

          {/* Timeframe Selection */}
          <View style={styles.timeframeContainer}>
            {timeframes.map((timeframe) => (
              <TouchableOpacity
                key={timeframe}
                style={[
                  styles.timeframeButton,
                  selectedTimeframe === timeframe && styles.timeframeButtonActive,
                  timeframe !== timeframes[0] && { marginLeft: 8 },
                ]}
                onPress={() => setSelectedTimeframe(timeframe)}
              >
                <Text
                  style={[
                    styles.timeframeText,
                    selectedTimeframe === timeframe && styles.timeframeTextActive,
                  ]}
                >
                  {timeframe}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Graph Area */}
          <View style={styles.graphContainer}>
            <View style={styles.graphArea}>
              <View style={styles.graphGrid}>
                {/* Grid lines */}
                {[0, 1, 2, 3].map((i) => (
                  <View
                    key={i}
                    style={[
                      styles.gridLine,
                      { top: `${i * 33.33}%` },
                    ]}
                  />
                ))}
              </View>
              {/* Month labels */}
              <View style={styles.monthLabels}>
                {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((month, index) => (
                  <Text key={index} style={styles.monthLabel}>
                    {month}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          {/* Return Metrics */}
          <View style={styles.returnMetricsContainer}>
            <View style={styles.returnMetric}>
              <Text style={styles.returnMetricLabel}>YTD Return</Text>
              <Text style={styles.returnMetricValue}>+8.4%</Text>
            </View>
            <View style={styles.returnMetric}>
              <Text style={styles.returnMetricLabel}>1 Year</Text>
              <Text style={styles.returnMetricValue}>+12.6%</Text>
            </View>
            <View style={styles.returnMetric}>
              <Text style={styles.returnMetricLabel}>2 Years</Text>
              <Text style={styles.returnMetricValue}>+18.9%</Text>
            </View>
          </View>
        </View>

        {/* Portfolio Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Portfolio</Text>
            <TouchableOpacity>
              <Text style={styles.editButton}>Adjust</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.portfolioBreakdownContainer}>
            <View style={styles.chartPlaceholder}>
              {/* Pie chart placeholder - empty circle */}
              <View style={styles.pieChartCircle} />
            </View>
            <View style={styles.allocationList}>
              {portfolioAllocation.map((item, index) => (
                <View key={index} style={styles.allocationItem}>
                  <View style={[styles.allocationDot, { backgroundColor: item.color }]} />
                  <Text style={styles.allocationLabel}>{item.label}</Text>
                  <Text style={styles.allocationPercentage}>— {item.percentage}%</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Holdings Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Holdings</Text>
            <TouchableOpacity>
              <Text style={styles.editButton}>See all</Text>
            </TouchableOpacity>
          </View>

          {holdings.map((holding) => (
            <TouchableOpacity key={holding.id} style={styles.holdingCard}>
              <View style={styles.holdingLeft}>
                <Ionicons name={holding.icon} size={24} color="#22C55E" style={styles.holdingIcon} />
                <View style={styles.holdingInfo}>
                  <Text style={styles.holdingTitle}>{holding.title}</Text>
                  <Text style={styles.holdingSubtitle}>{holding.subtitle}</Text>
                </View>
              </View>
              <Text style={styles.holdingValue}>{holding.value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Buy & Trade Button */}
        <TouchableOpacity style={styles.buyTradeButton}>
          <Text style={styles.buyTradeButtonText}>Buy & Trade</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNavigation activeTab="invest" onNavigate={onNavigate} />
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
  editButton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#22C55E',
  },
  portfolioValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  portfolioValueLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  portfolioValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
  },
  positiveBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 8,
  },
  positiveBadgeText: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '600',
  },
  timeframeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timeframeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  timeframeButtonActive: {
    backgroundColor: '#ECFDF5',
  },
  timeframeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  timeframeTextActive: {
    color: '#22C55E',
    fontWeight: '600',
  },
  graphContainer: {
    marginBottom: 24,
  },
  graphArea: {
    height: 220,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: 16,
    paddingBottom: 40,
  },
  graphGrid: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    bottom: 40,
  },
  gridLine: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  monthLabels: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  monthLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  returnMetricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  returnMetric: {
    alignItems: 'flex-start',
  },
  returnMetricLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  returnMetricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#22C55E',
  },
  portfolioBreakdownContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  chartPlaceholder: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 24,
  },
  pieChartCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  allocationList: {
    flex: 1,
  },
  allocationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  allocationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  allocationLabel: {
    fontSize: 14,
    color: '#111827',
    flex: 1,
    fontWeight: '400',
  },
  allocationPercentage: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  holdingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
  },
  holdingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  holdingIcon: {
    marginRight: 12,
  },
  holdingInfo: {
    flex: 1,
  },
  holdingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  holdingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  holdingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  buyTradeButton: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
    backgroundColor: '#22C55E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buyTradeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

