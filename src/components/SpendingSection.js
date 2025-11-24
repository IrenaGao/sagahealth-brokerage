import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window'); // hi

const transactions = [
  {
    id: 1,
    name: 'Dental Co-pay',
    date: 'Oct 20',
    provider: 'Delta Dental',
    amount: -40.00,
    icon: 'grid-outline',
    iconType: 'ionicons',
  },
  {
    id: 2,
    name: 'Primary Care',
    date: 'Oct 16',
    provider: 'City Clinic',
    amount: -85.00,
    icon: 'medical-outline',
    iconType: 'ionicons',
  },
  {
    id: 3,
    name: 'Pharmacy',
    date: 'Oct 12',
    provider: 'RiteAid',
    amount: -12.49,
    icon: 'pills',
    iconType: 'material',
  },
];

export default function SpendingSection({ onNavigate }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Spending</Text>
        <TouchableOpacity onPress={() => onNavigate && onNavigate('spending-detail')}>
          <Text style={styles.linkText}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.transactionsList}>
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionItem}>
            <View style={styles.transactionLeft}>
              <View style={styles.transactionIcon}>
                {transaction.iconType === 'ionicons' ? (
                  <Ionicons name={transaction.icon} size={24} color="#22C55E" />
                ) : (
                  <MaterialCommunityIcons name={transaction.icon} size={24} color="#22C55E" />
                )}
              </View>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionName}>{transaction.name}</Text>
                <Text style={styles.transactionDetails}>
                  {transaction.date} • {transaction.provider}
                </Text>
              </View>
            </View>
            <Text style={styles.transactionAmount}>
              -${Math.abs(transaction.amount).toFixed(2)}
            </Text>
          </View>
        ))}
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
    paddingBottom: 100,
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
  transactionsList: {
    marginTop: 4,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  transactionDetails: {
    fontSize: 13,
    color: '#6B7280',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
});
