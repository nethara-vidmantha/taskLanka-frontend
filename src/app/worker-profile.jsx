import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Mock Data based on your Worker, User, and Review schemas
const WORKER_DATA = {
  id: '1',
  fullName: 'Kamal Silva',
  category: 'Plumber',
  profilePhoto: 'https://randomuser.me/api/portraits/men/44.jpg',
  isVerified: true,
  availability: true,
  experience: 5,
  district: 'Colombo',
  hourlyRate: '2,000',
  workingHours: { start: '08:00 AM', end: '05:00 PM' },
  language: 'Sinhala, English',
  rating: 4.8,
  totalReviews: 124,
  description: 'Professional plumber with over 5 years of experience in residential and commercial plumbing. Specialized in pipe fitting, leak repairs, and water pump installations. I guarantee clean and reliable work.',
  reviews: [
    { id: 'r1', customerName: 'Nuwan Perera', rating: 5, comment: 'Excellent work! Fixed my leaking pipe in 30 minutes.', date: 'May 10, 2026' },
    { id: 'r2', customerName: 'Amila Fernando', rating: 4, comment: 'Very professional and arrived on time. Highly recommended.', date: 'May 05, 2026' },
  ]
};

export default function WorkerProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Worker Profile</Text>
        <View style={{ width: 40 }} /> {/* Spacer to center title */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Profile Info Section */}
        <View style={styles.profileSection}>
          <Image source={{ uri: WORKER_DATA.profilePhoto }} style={styles.profileImage} />
          
          <View style={styles.nameRow}>
            <Text style={styles.nameText}>{WORKER_DATA.fullName}</Text>
            {WORKER_DATA.isVerified && (
              <Ionicons name="checkmark-circle" size={20} color="#B8860B" style={styles.verifiedIcon} />
            )}
          </View>
          
          <Text style={styles.categoryText}>{WORKER_DATA.category} • {WORKER_DATA.district}</Text>

          {/* Availability Badge */}
          <View style={[styles.availabilityBadge, { backgroundColor: WORKER_DATA.availability ? '#4CAF5020' : '#F4433620' }]}>
            <View style={[styles.dot, { backgroundColor: WORKER_DATA.availability ? '#4CAF50' : '#F44336' }]} />
            <Text style={[styles.availabilityText, { color: WORKER_DATA.availability ? '#4CAF50' : '#F44336' }]}>
              {WORKER_DATA.availability ? 'Available Now' : 'Currently Unavailable'}
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="star" size={24} color="#FFD700" />
            <Text style={styles.statValue}>{WORKER_DATA.rating}</Text>
            <Text style={styles.statLabel}>{WORKER_DATA.totalReviews} Reviews</Text>
          </View>
          <View style={styles.dividerVertical} />
          <View style={styles.statBox}>
            <Ionicons name="briefcase-outline" size={24} color="#B8860B" />
            <Text style={styles.statValue}>{WORKER_DATA.experience} Yrs</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>
          <View style={styles.dividerVertical} />
          <View style={styles.statBox}>
            <Ionicons name="cash-outline" size={24} color="#4CAF50" />
            <Text style={styles.statValue}>Rs. {WORKER_DATA.hourlyRate}</Text>
            <Text style={styles.statLabel}>Per Hour</Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>{WORKER_DATA.description}</Text>
        </View>

        {/* Info Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={20} color="#999" />
            <Text style={styles.detailText}>
              Working Hours: <Text style={styles.detailHighlight}>{WORKER_DATA.workingHours.start} - {WORKER_DATA.workingHours.end}</Text>
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="language-outline" size={20} color="#999" />
            <Text style={styles.detailText}>
              Languages: <Text style={styles.detailHighlight}>{WORKER_DATA.language}</Text>
            </Text>
          </View>
        </View>

        {/* Reviews Section */}
        <View style={styles.section}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Customer Reviews</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {WORKER_DATA.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewerName}>{review.customerName}</Text>
                <View style={styles.reviewStars}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.reviewRatingText}>{review.rating}</Text>
                </View>
              </View>
              <Text style={styles.reviewDate}>{review.date}</Text>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>

      </ScrollView>

      {/* Fixed Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Estimated Rate</Text>
          <Text style={styles.priceValue}>Rs. {WORKER_DATA.hourlyRate} <Text style={styles.priceSub}>/hr</Text></Text>
        </View>
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => router.push('/book-service')}
        >
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
  scrollContent: { paddingBottom: 100 }, // Leave space for bottom bar
  profileSection: { alignItems: 'center', paddingVertical: 20 },
  profileImage: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#1E1E1E', marginBottom: 15 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  nameText: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  verifiedIcon: { marginLeft: 6 },
  categoryText: { color: '#999999', fontSize: 16, marginTop: 4, marginBottom: 12 },
  availabilityBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  availabilityText: { fontSize: 13, fontWeight: '600' },
  statsRow: { flexDirection: 'row', backgroundColor: '#1E1E1E', marginHorizontal: 20, borderRadius: 16, paddingVertical: 20, marginBottom: 25 },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  statLabel: { color: '#999999', fontSize: 12, marginTop: 4 },
  dividerVertical: { width: 1, backgroundColor: '#333333' },
  section: { paddingHorizontal: 20, marginBottom: 25 },
  sectionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  aboutText: { color: '#CCCCCC', fontSize: 14, lineHeight: 22 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  detailText: { color: '#CCCCCC', fontSize: 14, marginLeft: 10 },
  detailHighlight: { color: '#FFFFFF', fontWeight: '500' },
  reviewsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  seeAllText: { color: '#B8860B', fontSize: 14, fontWeight: '600' },
  reviewCard: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewerName: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  reviewStars: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#333', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  reviewRatingText: { color: '#FFFFFF', fontSize: 12, marginLeft: 4, fontWeight: '600' },
  reviewDate: { color: '#999999', fontSize: 12, marginTop: 4, marginBottom: 8 },
  reviewComment: { color: '#CCCCCC', fontSize: 14, lineHeight: 20 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#1E1E1E', flexDirection: 'row', padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#2A2A2A', justifyContent: 'space-between', alignItems: 'center' },
  priceContainer: { flex: 1 },
  priceLabel: { color: '#999999', fontSize: 12, marginBottom: 2 },
  priceValue: { color: '#B8860B', fontSize: 20, fontWeight: 'bold' },
  priceSub: { color: '#FFFFFF', fontSize: 14, fontWeight: '400' },
  bookButton: { backgroundColor: '#B8860B', paddingHorizontal: 30, paddingVertical: 14, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  bookButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' }
});