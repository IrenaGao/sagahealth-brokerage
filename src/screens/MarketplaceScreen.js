import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BottomNavigation from '../components/BottomNavigation';

const { width } = Dimensions.get('window');

const hotDeals = [
  {
    id: 1,
    title: 'Pro Cleaning',
    subtitle: 'Bright Dental • 2 mi',
    oldPrice: 120,
    newPrice: 79,
    discount: 34,
  },
  {
    id: 2,
    title: 'Deep Tissue Massage',
    subtitle: 'Spa Center • 1.5 mi',
    oldPrice: 150,
    newPrice: 91,
    discount: 39,
  },
];

const categories = ['Dental', 'Therapy', 'Gym', 'Vision', 'Wellness'];

const topRated = [
  {
    id: 1,
    title: 'Bright Dental',
    rating: 4.8,
    location: 'San Jose',
    price: '$89 Cleaning',
  },
  {
    id: 2,
    title: 'Mindful Therapy',
    rating: 4.7,
    location: 'Remote',
    price: '$65 / session',
  },
  {
    id: 3,
    title: 'CoreFit PT',
    rating: 4.6,
    location: 'Mountain View',
    price: '$40 / session',
  },
];

export default function MarketplaceScreen({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('Nearby');

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              placeholder="Search services, providers"
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
            <Ionicons name="location-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <Ionicons name="options-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
          </View>
        </View>

        {/* Hot Deals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hot Deals</Text>
            <Text style={styles.sectionLink}>View all</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {hotDeals.map((deal) => (
              <TouchableOpacity key={deal.id} style={styles.dealCard}>
                <View style={styles.dealImageContainer}>
                  <View style={styles.dealImagePlaceholder}>
                    <Ionicons name="image-outline" size={40} color="#9CA3AF" />
                  </View>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountBadgeText}>-{deal.discount}%</Text>
                  </View>
                </View>
                <Text style={styles.dealTitle}>{deal.title}</Text>
                <Text style={styles.dealSubtitle}>{deal.subtitle}</Text>
                <View style={styles.dealPriceContainer}>
                  <Text style={styles.dealOldPrice}>${deal.oldPrice}</Text>
                  <Text style={styles.dealNewPrice}>${deal.newPrice}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, activeFilter === 'Nearby' && styles.filterButtonActive]}
            onPress={() => setActiveFilter('Nearby')}
          >
            <Ionicons
              name="map-outline"
              size={16}
              color="#111827"
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === 'Nearby' && styles.filterButtonTextActive,
              ]}
            >
              Nearby
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, activeFilter === 'Price' && styles.filterButtonActive, { marginLeft: 12 }]}
            onPress={() => setActiveFilter('Price')}
          >
            <Ionicons
              name="cash-outline"
              size={16}
              color="#111827"
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === 'Price' && styles.filterButtonTextActive,
              ]}
            >
              Price
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              activeFilter === '4.5+ Rating' && styles.filterButtonActive,
              { marginLeft: 12 },
            ]}
            onPress={() => setActiveFilter('4.5+ Rating')}
          >
            <Ionicons
              name="star-outline"
              size={16}
              color="#111827"
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === '4.5+ Rating' && styles.filterButtonTextActive,
              ]}
            >
              4.5+ Rating
            </Text>
          </TouchableOpacity>
        </View>

        {/* Browse by Category Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse by Category</Text>
            <Text style={styles.sectionLink}>See all</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {categories.map((category, index) => (
              <TouchableOpacity key={index} style={styles.categoryButton}>
                <Text style={styles.categoryButtonText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Map Preview Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Map Preview</Text>
            <Text style={styles.sectionLink}>Open map</Text>
          </View>
          <View style={styles.mapContainer}>
            <View style={styles.mapPlaceholder}>
              <Ionicons name="map-outline" size={48} color="#9CA3AF" />
              <Text style={styles.mapPlaceholderText}>Map Preview</Text>
            </View>
          </View>
        </View>

        {/* Top Rated Near You Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Rated Near You</Text>
            <Text style={styles.sectionLink}>See all</Text>
          </View>
          {topRated.map((item) => (
            <TouchableOpacity key={item.id} style={styles.topRatedCard}>
              <View style={styles.topRatedImageContainer}>
                <View style={styles.topRatedImagePlaceholder}>
                  <Ionicons name="image-outline" size={40} color="#9CA3AF" />
                </View>
              </View>
              <View style={styles.topRatedContent}>
                <Text style={styles.topRatedTitle}>{item.title}</Text>
                <View style={styles.topRatedMeta}>
                  <View style={styles.topRatedRating}>
                    <Ionicons name="star" size={14} color="#6B7280" style={{ marginRight: 2 }} />
                    <Text style={styles.topRatedRatingText}>{item.rating}</Text>
                  </View>
                  <Text style={styles.topRatedLocation}>{item.location}</Text>
                </View>
                <Text style={styles.topRatedPrice}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Browse All Services Button */}
        <TouchableOpacity style={styles.browseAllButton}>
          <Text style={styles.browseAllButtonText}>Browse all services</Text>
        </TouchableOpacity>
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
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  searchIcon: {
    marginHorizontal: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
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
  dealCard: {
    width: width * 0.75,
    marginRight: 12,
    backgroundColor: '#FFFFFF',
  },
  dealImageContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  dealImagePlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#22C55E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  dealTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  dealSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  dealPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dealOldPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  dealNewPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 1,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  filterButtonActive: {
    backgroundColor: '#ECFDF5',
  },
  filterIcon: {
    marginRight: 6,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  filterButtonTextActive: {
    fontWeight: '600',
  },
  categoryButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 12,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  mapContainer: {
    marginBottom: 24,
  },
  mapPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  topRatedCard: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  topRatedImageContainer: {
    marginRight: 12,
  },
  topRatedImagePlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRatedContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRatedTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  topRatedMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  topRatedRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  topRatedRatingText: {
    fontSize: 13,
    color: '#6B7280',
  },
  topRatedLocation: {
    fontSize: 13,
    color: '#6B7280',
  },
  topRatedPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  browseAllButton: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
    backgroundColor: '#22C55E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  browseAllButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

