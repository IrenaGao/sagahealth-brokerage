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

const { width } = Dimensions.get('window');

export default function ReceiptDetailScreen({ onNavigate, receiptId }) {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Navigation */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => onNavigate && onNavigate('spending-detail')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Prescription refill</Text>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-horizontal-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Receipt Summary Card */}
        <View style={styles.receiptCard}>
          <View style={styles.receiptHeader}>
            <View>
              <Text style={styles.receiptLabel}>Receipt total</Text>
              <Text style={styles.receiptAmount}>$26.40</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>Unreimbursed</Text>
            </View>
          </View>
          <View style={styles.receiptDetails}>
            <Text style={styles.receiptDetailLabel}>Purchase date</Text>
            <Text style={styles.receiptDetailValue}>Thu, Oct 3, 2024 at 2:14 PM</Text>
          </View>
          <View style={[styles.receiptDetails, { marginBottom: 0 }]}>
            <Text style={styles.receiptDetailLabel}>Receipt ID</Text>
            <Text style={styles.receiptDetailValue}>RX-184203</Text>
          </View>
        </View>

        {/* Merchant Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Merchant</Text>
          <View style={styles.merchantCard}>
            <View style={styles.merchantHeader}>
              <View style={styles.merchantIconContainer}>
                <MaterialCommunityIcons name="pill" size={24} color="#22C55E" />
              </View>
              <View style={styles.merchantInfo}>
                <Text style={styles.merchantName}>RiteAid Pharmacy</Text>
                <Text style={styles.merchantType}>Prescription • In-store purchase</Text>
              </View>
            </View>
            <View style={styles.merchantDetails}>
              <Text style={styles.merchantDetailLabel}>Location</Text>
              <Text style={styles.merchantDetailValue}>San Francisco, CA</Text>
            </View>
            <View style={styles.merchantDetails}>
              <Text style={styles.merchantDetailLabel}>Payment method</Text>
              <Text style={styles.merchantDetailValue}>Saga HSA •••• 4821</Text>
            </View>
          </View>
        </View>

        {/* Reimbursement & Files Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reimbursement & files</Text>
          <Text style={styles.sectionDescription}>
            Manage this receipt over 1 year and 2 years of your health spending.
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Reimburse this expense</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
            <Text style={styles.actionButtonText}>Download PDF receipt</Text>
          </TouchableOpacity>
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
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
  },
  receiptCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  receiptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  receiptLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  receiptAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111827',
  },
  statusBadge: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  receiptDetails: {
    marginBottom: 12,
  },
  receiptDetailLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  receiptDetailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  merchantCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  merchantHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  merchantIconContainer: {
    marginRight: 12,
  },
  merchantInfo: {
    flex: 1,
  },
  merchantName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  merchantType: {
    fontSize: 14,
    color: '#6B7280',
  },
  merchantDetails: {
    marginBottom: 12,
  },
  merchantDetailLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  merchantDetailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#22C55E',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

