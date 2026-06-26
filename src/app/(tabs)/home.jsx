import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Mock Data for UI building
const CATEGORIES = [
  { id: '1', name: 'Plumber', icon: 'water-outline' },
  { id: '2', name: 'Electrician', icon: 'flash-outline' },
  { id: '3', name: 'Tutor', icon: 'book-outline' },
  { id: '4', name: 'Cleaner', icon: 'sparkles-outline' },
];

const TOP_WORKERS = [
  { 
    id: '1', 
    name: 'Sunil Perera', 
    category: 'Electrician', 
    rating: 4.9, 
    reviews: 120, 
    rate: 'Rs. 2,500/hr',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  { 
    id: '2', 
    name: 'Kamal Silva', 
    category: 'Plumber', 
    rating: 4.7, 
    reviews: 85, 
    rate: 'Rs. 2,000/hr',
    image: 'https://randomuser.me/api/portraits/men/44.jpg'
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color="#B8860B" />
            <Text style={styles.locationText}>Colombo, Sri Lanka</Text>
            <Ionicons name="chevron-down" size={16} color="#CCCCCC" />
          </View>
        </View>
        <TouchableOpacity style={styles.profileBtn} onPress={() => router.push('/(tabs)/profile')}>
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }} 
            style={styles.profileImage} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="What service do you need?"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Map Placeholder Banner */}
        <TouchableOpacity style={styles.mapBanner}>
          <View style={styles.mapBannerText}>
            <Text style={styles.mapBannerTitle}>Find Workers Nearby</Text>
            <Text style={styles.mapBannerSub}>View real-time locations on map</Text>
          </View>
          <View style={styles.mapIconCircle}>
            <Ionicons name="map-outline" size={24} color="#B8860B" />
          </View>
        </TouchableOpacity>

        {/* Popular Services Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Services</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard}>
              <View style={styles.categoryIcon}>
                <Ionicons name={cat.icon} size={28} color="#B8860B" />
              </View>
              <Text style={styles.categoryName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Top Rated Workers */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Rated Workers</Text>
        </View>

        {TOP_WORKERS.map((worker) => (
          <TouchableOpacity key={worker.id} style={styles.workerCard}>
            <Image source={{ uri: worker.image }} style={styles.workerImage} />
            <View style={styles.workerInfo}>
              <Text style={styles.workerName}>{worker.name}</Text>
              <Text style={styles.workerCategory}>{worker.category}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.ratingText}>{worker.rating} ({worker.reviews} reviews)</Text>
              </View>
            </View>
            <View style={styles.workerPrice}>
              <Text style={styles.rateText}>{worker.rate}</Text>
              <TouchableOpacity style={styles.bookBtn}>
                <Text style={styles.bookBtnText}>Book</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark background
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 6,
  },
  profileBtn: {
    borderWidth: 2,
    borderColor: '#B8860B',
    borderRadius: 20,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 18,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 15,
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 35,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    height: 50,
    borderRadius: 12,
    paddingLeft: 45,
    color: '#FFFFFF',
    fontSize: 15,
  },
  filterBtn: {
    backgroundColor: '#B8860B',
    height: 50,
    width: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  mapBanner: {
    backgroundColor: '#1E1E1E',
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  mapBannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mapBannerSub: {
    color: '#999',
    marginTop: 4,
    fontSize: 13,
  },
  mapIconCircle: {
    backgroundColor: '#2A2A2A',
    padding: 12,
    borderRadius: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  seeAll: {
    color: '#B8860B',
    fontSize: 14,
    fontWeight: '600',
  },
  categoriesScroll: {
    paddingLeft: 20,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 20,
  },
  categoryIcon: {
    backgroundColor: '#1E1E1E',
    width: 65,
    height: 65,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  categoryName: {
    color: '#CCCCCC',
    fontSize: 13,
    fontWeight: '500',
  },
  workerCard: {
    backgroundColor: '#1E1E1E',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  workerImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  workerInfo: {
    flex: 1,
    marginLeft: 15,
  },
  workerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  workerCategory: {
    color: '#999',
    fontSize: 13,
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  ratingText: {
    color: '#CCCCCC',
    fontSize: 12,
    marginLeft: 4,
  },
  workerPrice: {
    alignItems: 'flex-end',
  },
  rateText: {
    color: '#B8860B',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 8,
  },
  bookBtn: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});