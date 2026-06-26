import React, { useState } from 'react';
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

const MOCK_BOOKINGS = [
  {
    id: '1',
    workerName: 'Kamal Silva',
    service: 'Plumbing Repair',
    date: '2026-05-20',
    time: '10:00 AM',
    status: 'Accepted',
    amount: 'Rs. 2,000',
    type: 'upcoming'
  },
  {
    id: '2',
    workerName: 'Sunil Perera',
    service: 'Electrical Wiring',
    date: '2026-05-22',
    time: '02:30 PM',
    status: 'Pending',
    amount: 'Rs. 4,500',
    type: 'upcoming'
  },
  {
    id: '3',
    workerName: 'Nimal Fernando',
    service: 'AC Servicing',
    date: '2026-05-10',
    time: '09:00 AM',
    status: 'Completed',
    amount: 'Rs. 3,500',
    type: 'past'
  }
];

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const filteredBookings = MOCK_BOOKINGS.filter(b => b.type === activeTab);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Accepted': return '#4CAF50'; // Green
      case 'Pending': return '#FF9800';  // Orange
      case 'Completed': return '#2196F3'; // Blue
      case 'Cancelled': return '#F44336'; // Red
      default: return '#999999';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* Custom Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-clear-outline" size={60} color="#333" />
            <Text style={styles.emptyText}>No {activeTab} bookings found.</Text>
          </View>
        ) : (
          filteredBookings.map((booking) => (
            <View key={booking.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.serviceName}>{booking.service}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
                    {booking.status}
                  </Text>
                </View>
              </View>
              
              <View style={styles.cardBody}>
                <View style={styles.workerInfo}>
                  <Image 
                    source={{ uri: 'https://randomuser.me/api/portraits/men/44.jpg' }} 
                    style={styles.workerImage} 
                  />
                  <Text style={styles.workerName}>{booking.workerName}</Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceText}>{booking.amount}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.cardFooter}>
                <View style={styles.dateTime}>
                  <Ionicons name="calendar-outline" size={16} color="#999" />
                  <Text style={styles.dateTimeText}>{booking.date}</Text>
                </View>
                <View style={styles.dateTime}>
                  <Ionicons name="time-outline" size={16} color="#999" />
                  <Text style={styles.dateTimeText}>{booking.time}</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, paddingTop: 10 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  tabContainer: { flexDirection: 'row', marginHorizontal: 20, backgroundColor: '#1E1E1E', borderRadius: 10, padding: 4, marginBottom: 15 },
  tabButton: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  activeTab: { backgroundColor: '#333333' },
  tabText: { color: '#999999', fontSize: 14, fontWeight: '600' },
  activeTabText: { color: '#FFFFFF' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 30 },
  card: { backgroundColor: '#1E1E1E', borderRadius: 16, padding: 16, marginBottom: 15, borderWidth: 1, borderColor: '#2A2A2A' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  serviceName: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: '600' },
  cardBody: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  workerInfo: { flexDirection: 'row', alignItems: 'center' },
  workerImage: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
  workerName: { color: '#CCCCCC', fontSize: 14, fontWeight: '500' },
  priceContainer: { alignItems: 'flex-end' },
  priceText: { color: '#B8860B', fontSize: 16, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#2A2A2A', marginBottom: 15 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  dateTime: { flexDirection: 'row', alignItems: 'center' },
  dateTimeText: { color: '#999999', fontSize: 13, marginLeft: 6 },
  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#666', marginTop: 15, fontSize: 16 }
});