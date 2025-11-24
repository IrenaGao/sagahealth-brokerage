import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function InvestingSection() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');

  const timeframes = ['1D', '1W', '1M', '1Y'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Investing</Text>
        <Text style={styles.linkText}>Portfolio</Text>
      </View>

      <View style={styles.balanceRow}>
        <Text style={styles.balance}>$9,340.55</Text>
        <View style={styles.positiveBadge}>
          <Text style={styles.badgeText}>+3.8%</Text>
        </View>
      </View>

      <View style={styles.timeframeContainer}>
        {timeframes.map((timeframe, index) => (
          <TouchableOpacity
            key={timeframe}
            style={[
              styles.timeframeButton,
              selectedTimeframe === timeframe && styles.timeframeButtonActive,
              index > 0 && { marginLeft: 8 },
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

      <View style={styles.chartPlaceholder}>
        <Text style={styles.chartPlaceholderText}>Interactive chart</Text>
      </View>

      <View style={styles.holdingsContainer}>
        <View style={styles.holdingItem}>
          <View style={styles.holdingLeft}>
            <Ionicons name="folder-outline" size={24} color="#22C55E" style={styles.holdingIcon} />
            <View style={styles.holdingInfo}>
              <Text style={styles.holdingName}>Core Portfolio</Text>
              <Text style={styles.holdingDescription}>Balanced risk • Diversified</Text>
            </View>
          </View>
          <Text style={styles.holdingValue}>$6,250.00</Text>
        </View>

        <View style={styles.holdingItem}>
          <View style={styles.holdingLeft}>
            <Ionicons name="pulse-outline" size={24} color="#22C55E" style={styles.holdingIcon} />
            <View style={styles.holdingInfo}>
              <Text style={styles.holdingName}>S&P 500 Index</Text>
              <Text style={styles.holdingDescription}>Core holding</Text>
            </View>
          </View>
          <Text style={styles.holdingValue}>$385.20</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  header: {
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
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#22C55E',
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  balance: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.5,
  },
  positiveBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
  },
  badgeText: {
    color: '#22C55E',
    fontSize: 12,
    fontWeight: '600',
  },
  timeframeContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeframeButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  timeframeButtonActive: {
    backgroundColor: '#E5E7EB',
  },
  timeframeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  timeframeTextActive: {
    color: '#111827',
    fontWeight: '600',
  },
  chartPlaceholder: {
    height: 180,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chartPlaceholderText: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  holdingsContainer: {
    marginTop: 4,
  },
  holdingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  holdingName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  holdingDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  holdingValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
});
