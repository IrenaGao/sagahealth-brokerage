import React from 'react';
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

const educationCards = [
  {
    id: 1,
    title: 'Budgeting 101: Build a simple plan',
    duration: '3 min video',
    icon: 'wallet-outline',
  },
  {
    id: 2,
    title: 'Investment Basics',
    duration: '5 min video',
    icon: 'trending-up-outline',
  },
];

const accountActions = [
  {
    id: 1,
    title: 'Contribute',
    subtitle: 'Add funds or schedule',
    icon: 'arrow-down-circle',
    iconColor: '#22C55E',
  },
  {
    id: 2,
    title: 'Withdraw',
    subtitle: 'Reimburse or transfer',
    icon: 'arrow-up-circle',
    iconColor: '#22C55E',
  },
  {
    id: 3,
    title: 'Cards',
    subtitle: 'Link your card',
    icon: 'card-outline',
    iconColor: '#22C55E',
  },
  {
    id: 4,
    title: 'Settings',
    subtitle: 'Beneficiaries, profile',
    icon: 'settings-outline',
    iconColor: '#22C55E',
  },
];

export default function AccountScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Profile Banner */}
        <View style={styles.profileBanner}>
          <View style={styles.profileLeft}>
            <View style={styles.profileImageContainer}>
              <View style={styles.profileImage}>
                <Ionicons name="person" size={32} color="#6B7280" />
              </View>
            </View>
            <Text style={styles.profileName}>Alex Johnson</Text>
          </View>
          <Text style={styles.tierText}>Gold tier since 2021</Text>
        </View>

        {/* Education Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Education</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>Browse all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {educationCards.map((card) => (
              <TouchableOpacity key={card.id} style={styles.educationCard}>
                <View style={styles.educationImageContainer}>
                  <View style={styles.educationImagePlaceholder}>
                    <Ionicons name={card.icon} size={48} color="#9CA3AF" />
                  </View>
                </View>
                <Text style={styles.educationTitle}>{card.title}</Text>
                <View style={styles.educationDuration}>
                  <Ionicons name="time-outline" size={14} color="#6B7280" />
                  <Text style={styles.educationDurationText}>{card.duration}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Account Actions Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Account actions</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>Manage</Text>
            </TouchableOpacity>
          </View>
          {accountActions.map((action) => (
            <TouchableOpacity key={action.id} style={styles.actionItem}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconContainer, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name={action.icon} size={20} color={action.iconColor} />
                </View>
                <View style={styles.actionTextContainer}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Support</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>Contact</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionLeft}>
              <View style={[styles.actionIconContainer, { backgroundColor: '#ECFDF5' }]}>
                <Ionicons name="mail-outline" size={20} color="#22C55E" />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Email Support</Text>
                <Text style={styles.actionSubtitle}>support@mysagahealth.com</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Log Out Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNavigation activeTab="account" onNavigate={onNavigate} />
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
  profileBanner: {
    backgroundColor: '#FCD34D',
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    marginRight: 12,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  tierText: {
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
  sectionLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#22C55E',
  },
  horizontalScroll: {
    paddingRight: 20,
  },
  educationCard: {
    width: width * 0.75,
    marginRight: 12,
    backgroundColor: '#FFFFFF',
  },
  educationImageContainer: {
    marginBottom: 12,
  },
  educationImagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  educationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  educationDuration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  educationDurationText: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 6,
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
    backgroundColor: '#22C55E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

