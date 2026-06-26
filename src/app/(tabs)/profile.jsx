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

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = () => {
    // Future API/Context logout logic here
    router.replace('/'); // Sends user back to the Login screen (index.jsx)
  };

  const MenuItem = ({ icon, title, subtitle, onPress, isDestructive }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.menuIcon, isDestructive && { backgroundColor: '#F4433620' }]}>
        <Ionicons name={icon} size={22} color={isDestructive ? '#F44336' : '#B8860B'} />
      </View>
      <View style={styles.menuTextContainer}>
        <Text style={[styles.menuTitle, isDestructive && { color: '#F44336' }]}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      {!isDestructive && <Ionicons name="chevron-forward" size={20} color="#666" />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* User Card */}
        <View style={styles.profileCard}>
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }} 
            style={styles.profileImage} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Namal Rajapakshe</Text>
            <Text style={styles.email}>namal@gmail.com</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Customer</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="pencil" size={18} color="#B8860B" />
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <Text style={styles.sectionTitle}>Account Settings</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="person-outline" title="Edit Profile" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="language-outline" title="Language" subtitle="English" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="card-outline" title="Payment Methods" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="location-outline" title="Saved Addresses" onPress={() => {}} />
        </View>

        {/* Support & Security */}
        <Text style={styles.sectionTitle}>Support & Security</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="shield-checkmark-outline" title="Privacy & Security" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="help-buoy-outline" title="Help & Support" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="document-text-outline" title="Terms & Conditions" onPress={() => {}} />
        </View>

        {/* Logout */}
        <View style={[styles.menuGroup, { marginTop: 10 }]}>
          <MenuItem 
            icon="log-out-outline" 
            title="Log Out" 
            isDestructive={true} 
            onPress={handleLogout} 
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, paddingBottom: 10 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  profileCard: { backgroundColor: '#1E1E1E', borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 25, borderWidth: 1, borderColor: '#2A2A2A' },
  profileImage: { width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: '#B8860B' },
  profileInfo: { flex: 1, marginLeft: 15 },
  name: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  email: { color: '#999999', fontSize: 13, marginBottom: 8 },
  badge: { backgroundColor: '#B8860B20', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#B8860B', fontSize: 12, fontWeight: '600' },
  editBtn: { width: 40, height: 40, backgroundColor: '#2A2A2A', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { color: '#999999', fontSize: 13, fontWeight: '600', textTransform: 'uppercase', marginBottom: 10, marginLeft: 5 },
  menuGroup: { backgroundColor: '#1E1E1E', borderRadius: 16, marginBottom: 25, borderWidth: 1, borderColor: '#2A2A2A' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  menuIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#B8860B20', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  menuTextContainer: { flex: 1 },
  menuTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '500' },
  menuSubtitle: { color: '#999999', fontSize: 13, marginTop: 2 },
  divider: { height: 1, backgroundColor: '#2A2A2A', marginLeft: 65 } // Indented divider
});