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

const CATEGORIES = ['All', 'Plumber', 'Electrician', 'Tutor', 'Cleaner', 'Carpenter'];
const DISTRICTS = ['All', 'Colombo', 'Gampaha', 'Kandy', 'Galle'];

const MOCK_WORKERS = [
  { id: '1', name: 'Sunil Perera', category: 'Electrician', district: 'Colombo', rating: 4.9, reviews: 120, rate: '2,500', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '2', name: 'Kamal Silva', category: 'Plumber', district: 'Colombo', rating: 4.7, reviews: 85, rate: '2,000', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
  { id: '3', name: 'Nishantha Kumara', category: 'Carpenter', district: 'Gampaha', rating: 4.5, reviews: 42, rate: '1,800', image: 'https://randomuser.me/api/portraits/men/22.jpg' },
  { id: '4', name: 'Samanthi Perera', category: 'Cleaner', district: 'Kandy', rating: 4.8, reviews: 200, rate: '1,200', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
];

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');

  // Basic mock filtering logic
  const filteredWorkers = MOCK_WORKERS.filter(worker => {
    const matchesCategory = selectedCategory === 'All' || worker.category === selectedCategory;
    const matchesDistrict = selectedDistrict === 'All' || worker.district === selectedDistrict;
    const matchesSearch = worker.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          worker.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDistrict && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Services</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search by name or service..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.filterChip, selectedCategory === cat && styles.activeFilterChip]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.filterText, selectedCategory === cat && styles.activeFilterText]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.filterScroll, { marginTop: 10, paddingBottom: 15 }]}>
          {DISTRICTS.map(dist => (
            <TouchableOpacity 
              key={dist} 
              style={[styles.filterChip, selectedDistrict === dist && styles.activeFilterChip]}
              onPress={() => setSelectedDistrict(dist)}
            >
              <Ionicons name="location-outline" size={14} color={selectedDistrict === dist ? '#000' : '#999'} style={{marginRight: 4}}/>
              <Text style={[styles.filterText, selectedDistrict === dist && styles.activeFilterText]}>{dist}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {filteredWorkers.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={50} color="#333" />
            <Text style={styles.emptyText}>No workers found.</Text>
          </View>
        ) : (
          filteredWorkers.map(worker => (
            <TouchableOpacity 
              key={worker.id} 
              style={styles.workerCard}
              onPress={() => router.push('/worker-profile')}
            >
              <Image source={{ uri: worker.image }} style={styles.workerImage} />
              <View style={styles.workerInfo}>
                <Text style={styles.workerName}>{worker.name}</Text>
                <Text style={styles.workerCategory}>{worker.category} • {worker.district}</Text>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.ratingText}>{worker.rating} ({worker.reviews})</Text>
                </View>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.priceText}>Rs. {worker.rate}</Text>
                <Text style={styles.priceSub}>/hr</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, paddingBottom: 10 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  searchContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 15, alignItems: 'center' },
  searchIcon: { position: 'absolute', left: 35, zIndex: 1 },
  searchInput: { flex: 1, backgroundColor: '#1E1E1E', height: 50, borderRadius: 12, paddingLeft: 45, color: '#FFFFFF', fontSize: 15, borderWidth: 1, borderColor: '#2A2A2A' },
  filterScroll: { paddingLeft: 20 },
  filterChip: { flexDirection: 'row', backgroundColor: '#1E1E1E', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#333', alignItems: 'center' },
  activeFilterChip: { backgroundColor: '#B8860B', borderColor: '#B8860B' },
  filterText: { color: '#999999', fontSize: 14, fontWeight: '500' },
  activeFilterText: { color: '#000000', fontWeight: '600' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 30, paddingTop: 10 },
  workerCard: { backgroundColor: '#1E1E1E', borderRadius: 16, padding: 15, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#2A2A2A' },
  workerImage: { width: 60, height: 60, borderRadius: 12 },
  workerInfo: { flex: 1, marginLeft: 15 },
  workerName: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  workerCategory: { color: '#999999', fontSize: 13, marginTop: 4 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  ratingText: { color: '#CCCCCC', fontSize: 12, marginLeft: 4 },
  priceContainer: { alignItems: 'flex-end' },
  priceText: { color: '#B8860B', fontSize: 16, fontWeight: '700' },
  priceSub: { color: '#999999', fontSize: 12 },
  emptyState: { alignItems: 'center', marginTop: 80 },
  emptyText: { color: '#666', marginTop: 15, fontSize: 16 }
});