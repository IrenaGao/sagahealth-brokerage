import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LendingSection() {
  const creditUsed = 589;
  const creditLimit = 2000;
  const creditAvailable = creditLimit - creditUsed;
  const creditUsedPercentage = (creditUsed / creditLimit) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Lending</Text>
        <Text style={styles.linkText}>Details</Text>
      </View>

      <View style={styles.balanceRow}>
        <View>
          <Text style={styles.label}>Credit Line</Text>
          <Text style={styles.balance}>$2,000</Text>
        </View>
        <Text style={styles.apr}>APR 0%</Text>
      </View>

      <View style={styles.progressContainer}>
        <Text style={styles.progressLabel}>Credit used</Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${creditUsedPercentage}%` }]} />
        </View>
        <Text style={styles.progressText}>
          ${creditUsed} used • ${creditAvailable} available
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.drawButton}>
          <Text style={styles.drawButtonText}>Draw</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.repayButton}>
          <Text style={styles.repayButtonText}>Repay</Text>
        </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  balance: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.5,
  },
  apr: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '400',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: '#6B7280',
  },
  buttonRow: {
    flexDirection: 'row',
  },
  drawButton: {
    flex: 1,
    backgroundColor: '#22C55E',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  drawButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  repayButton: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginLeft: 12,
  },
  repayButtonText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
  },
});
