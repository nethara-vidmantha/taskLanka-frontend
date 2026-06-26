import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Booking Confirmed',
    message: 'Your booking with Sunil Perera has been confirmed for May 20th.',
    time: '2 hours ago',
    type: 'booking',
    isRead: false
  },
  {
    id: '2',
    title: 'Rate Your Experience',
    message: 'How was your plumbing service with Kamal Silva?',
    time: '3 hours ago',
    type: 'review',
    isRead: false
  },
  {
    id: '3',
    title: 'Payment Reminder',
    message: 'Please complete the payment of Rs. 4,500 for the electrical work.',
    time: '1 day ago',
    type: 'payment',
    isRead: true
  }
];

export default function AlertsScreen() {
  
  const getIconData = (type) => {
    switch(type) {
      case 'booking': return { name: 'calendar', color: '#4CAF50', bg: '#4CAF5020' };
      case 'review': return { name: 'star', color: '#FFC107', bg: '#FFC10720' };
      case 'payment': return { name: 'card', color: '#F44336', bg: '#F4433620' };
      default: return { name: 'notifications', color: '#2196F3', bg: '#2196F320' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity>
          <Text style={styles.markReadText}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {MOCK_NOTIFICATIONS.map((notif) => {
          const iconData = getIconData(notif.type);
          
          return (
            <TouchableOpacity 
              key={notif.id} 
              style={[styles.notificationCard, !notif.isRead && styles.unreadCard]}
            >
              <View style={[styles.iconContainer, { backgroundColor: iconData.bg }]}>
                <Ionicons name={iconData.name} size={22} color={iconData.color} />
              </View>
              
              <View style={styles.textContainer}>
                <View style={styles.titleRow}>
                  <Text style={[styles.title, !notif.isRead && styles.unreadTitle]}>
                    {notif.title}
                  </Text>
                  {!notif.isRead && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.message} numberOfLines={2}>{notif.message}</Text>
                <Text style={styles.time}>{notif.time}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 15 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  markReadText: { color: '#B8860B', fontSize: 14, fontWeight: '500' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 30 },
  notificationCard: { flexDirection: 'row', backgroundColor: '#1E1E1E', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#1E1E1E' },
  unreadCard: { borderColor: '#B8860B40', backgroundColor: '#1A1A1A' },
  iconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  textContainer: { flex: 1, justifyContent: 'center' },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { color: '#CCCCCC', fontSize: 16, fontWeight: '600' },
  unreadTitle: { color: '#FFFFFF', fontWeight: '700' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#B8860B' },
  message: { color: '#999999', fontSize: 13, lineHeight: 18, marginBottom: 6 },
  time: { color: '#666666', fontSize: 11, fontWeight: '500' }
});