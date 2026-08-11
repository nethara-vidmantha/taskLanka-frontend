import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert
} from 'react-native';
import {
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Info,
  DollarSign,
  CheckCircle2
} from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';
import { useLocation } from '../../context/LocationContext';
import { useToast } from '../../context/ToastContext';
import { bookingApi } from '../../api';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import CalendarPickerModal from '../../components/common/CalendarPickerModal';
import TimePickerModal from '../../components/common/TimePickerModal';
import LocationPickerModal from '../../components/common/LocationPickerModal';

const BookServiceScreen = ({ navigation, route }) => {
  const { worker } = route.params || {};
  const { selectedLocation } = useLocation();
  const toast = useToast();

  const workerName = worker?.userId?.name || worker?.name || 'Service Professional';
  const profileImage = worker?.profileImage || worker?.userId?.profileImage || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=300&q=80';
  const category = (worker?.category || 'General Service').toUpperCase();
  const hourlyRate = worker?.hourlyRate || worker?.pricing?.hourlyRate || 1500;
  const workerDistrict = worker?.district || 'Colombo';

  // Date & Time Picker Modal States
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [calendarModalVisible, setCalendarModalVisible] = useState(false);

  const [selectedTime, setSelectedTime] = useState('09:00 AM');
  const [timeModalVisible, setTimeModalVisible] = useState(false);

  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [addressDetails, setAddressDetails] = useState(selectedLocation?.address || '');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirmBooking = async () => {
    if (!selectedDate) {
      Alert.alert('Select Date', 'Please pick a scheduled service date.');
      return;
    }

    if (!selectedTime) {
      Alert.alert('Select Time', 'Please choose a service start time.');
      return;
    }

    try {
      setLoading(true);
      const safeNotes = (notes || '').trim() || 'Home service requested via TaskLanka';
      const bookingData = {
        workerId: worker?._id,
        serviceType: worker?.category || 'Home Service',
        description: safeNotes,
        notes: safeNotes,
        bookingDate: selectedDate || todayStr,
        bookingTime: selectedTime || '09:00 AM',
        location: {
          district: selectedLocation?.district || workerDistrict || 'Colombo',
          address: (addressDetails || selectedLocation?.address || `${selectedLocation?.district || 'Colombo'}, Sri Lanka`).trim(),
          latitude: selectedLocation?.latitude || 6.9271,
          longitude: selectedLocation?.longitude || 79.8612
        },
        hourlyRate: hourlyRate
      };

      const res = await bookingApi.createBooking(bookingData);
      toast?.success?.(`Booking request sent to ${workerName}! 🎉`);

      // Navigate to Booking Detail screen or History
      if (res.data?._id) {
        navigation.replace('BookingDetail', { bookingId: res.data._id });
      } else {
        navigation.navigate('Bookings');
      }
    } catch (err) {
      Alert.alert('Booking Error', err.message || 'Could not place booking request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Schedule & Book Service" showBack={true} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Worker Summary Card */}
        <View style={styles.workerSummaryCard}>
          <Image source={{ uri: profileImage }} style={styles.workerAvatar} />
          <View style={styles.workerInfoCol}>
            <View style={styles.workerNameRow}>
              <Text style={styles.workerName} numberOfLines={1}>
                {workerName}
              </Text>
              {worker?.verified && (
                <ShieldCheck size={16} color={COLORS.primary} style={{ marginLeft: 4 }} />
              )}
            </View>
            <Text style={styles.workerCategory}>{category} SPECIALIST</Text>
            <Text style={styles.workerRate}>LKR {hourlyRate}/hour</Text>
          </View>
        </View>

        {/* Section 1: Date & Time Picker Cards (Interactive Touch-to-Pick) */}
        <Text style={styles.sectionHeader}>1. Choose Service Date & Time</Text>

        <View style={styles.dateTimeRow}>
          {/* Touch-to-Pick Date Box */}
          <TouchableOpacity
            style={styles.pickerBox}
            onPress={() => setCalendarModalVisible(true)}
            activeOpacity={0.8}
          >
            <View style={styles.pickerIconWrap}>
              <Calendar size={18} color={COLORS.primary} />
            </View>
            <View style={styles.pickerTextWrap}>
              <Text style={styles.pickerLabel}>SERVICE DATE</Text>
              <Text style={styles.pickerValue}>{selectedDate || 'Select Date'}</Text>
            </View>
          </TouchableOpacity>

          {/* Touch-to-Pick Time Box (Strict 30-min intervals) */}
          <TouchableOpacity
            style={styles.pickerBox}
            onPress={() => setTimeModalVisible(true)}
            activeOpacity={0.8}
          >
            <View style={styles.pickerIconWrap}>
              <Clock size={18} color={COLORS.primary} />
            </View>
            <View style={styles.pickerTextWrap}>
              <Text style={styles.pickerLabel}>START TIME (30m)</Text>
              <Text style={styles.pickerValue}>{selectedTime || 'Select Time'}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 2: Service Location */}
        <Text style={styles.sectionHeader}>2. Service Location</Text>
        <TouchableOpacity
          style={styles.locationCard}
          onPress={() => setLocationModalVisible(true)}
          activeOpacity={0.85}
        >
          <View style={styles.locIconCircle}>
            <MapPin size={18} color={COLORS.primary} />
          </View>
          <View style={styles.locTextCol}>
            <Text style={styles.locDistrict}>{selectedLocation?.district || 'Colombo'} District</Text>
            <Text style={styles.locAddress} numberOfLines={2}>
              {selectedLocation?.address || 'Tap to choose address or custom pin'}
            </Text>
          </View>
          <ChevronRight size={18} color={COLORS.textMuted} />
        </TouchableOpacity>

        <TextInput
          style={styles.addressInput}
          placeholder="House/Apartment #, Street name, Landmark (Optional)"
          placeholderTextColor={COLORS.textMuted}
          value={addressDetails}
          onChangeText={setAddressDetails}
        />

        {/* Section 3: Job Description & Notes */}
        <Text style={styles.sectionHeader}>3. Problem Description / Notes</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Describe what needs repair or attention (e.g., Leaking kitchen pipe, wiring replacement...)"
          placeholderTextColor={COLORS.textMuted}
          multiline={true}
          numberOfLines={4}
          value={notes}
          onChangeText={setNotes}
        />

        {/* Bill Estimation Card */}
        <View style={styles.estimateCard}>
          <View style={styles.estHeader}>
            <DollarSign size={18} color={COLORS.primary} />
            <Text style={styles.estTitle}>Transparent Bill Preview</Text>
          </View>
          <View style={styles.estRow}>
            <Text style={styles.estLabel}>Base Service Rate (1 hr)</Text>
            <Text style={styles.estVal}>LKR {hourlyRate}</Text>
          </View>
          <View style={styles.estRow}>
            <Text style={styles.estLabel}>Platform Booking Fee</Text>
            <Text style={[styles.estVal, { color: COLORS.success, fontWeight: '800' }]}>FREE (LKR 0)</Text>
          </View>
          <View style={styles.estDivider} />
          <View style={styles.estTotalRow}>
            <Text style={styles.estTotalLabel}>Estimated Total Initial</Text>
            <Text style={styles.estTotalVal}>LKR {hourlyRate}</Text>
          </View>
          <Text style={styles.estDisclaimer}>
            Final bill is calculated based on exact hours worked upon service completion.
          </Text>
        </View>

        {/* Submit Booking Button */}
        <Button
          title={`Confirm Booking with ${workerName.split(' ')[0]}`}
          variant="primary"
          size="lg"
          loading={loading}
          onPress={handleConfirmBooking}
          style={styles.submitBtn}
        />
      </ScrollView>

      {/* Touch-to-Pick Calendar Modal */}
      <CalendarPickerModal
        visible={calendarModalVisible}
        onClose={() => setCalendarModalVisible(false)}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      {/* Touch-to-Pick 30-Minute Time Picker Modal */}
      <TimePickerModal
        visible={timeModalVisible}
        onClose={() => setTimeModalVisible(false)}
        selectedTime={selectedTime}
        onSelectTime={setSelectedTime}
      />

      {/* Location Picker Modal */}
      <LocationPickerModal
        visible={locationModalVisible}
        onClose={() => setLocationModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40
  },
  workerSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 20,
    ...SHADOWS.sm
  },
  workerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    marginRight: 14
  },
  workerInfoCol: {
    flex: 1
  },
  workerNameRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  workerName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary
  },
  workerCategory: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2
  },
  workerRate: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F766E',
    marginTop: 4
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
    marginTop: 6
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18
  },
  pickerBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    ...SHADOWS.sm
  },
  pickerIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },
  pickerTextWrap: {
    flex: 1
  },
  pickerLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.5
  },
  pickerValue: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 2
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 10,
    ...SHADOWS.sm
  },
  locIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  locTextCol: {
    flex: 1
  },
  locDistrict: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary
  },
  locAddress: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  addressInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 12,
    fontSize: 13,
    color: COLORS.textPrimary,
    marginBottom: 18
  },
  notesInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 12,
    fontSize: 13,
    color: COLORS.textPrimary,
    textAlignVertical: 'top',
    minHeight: 80,
    marginBottom: 20
  },
  estimateCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: SIZES.radiusLg,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24
  },
  estHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6
  },
  estTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary
  },
  estRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  estLabel: {
    fontSize: 12,
    color: COLORS.textSecondary
  },
  estVal: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary
  },
  estDivider: {
    height: 1,
    backgroundColor: '#CBD5E1',
    marginVertical: 8
  },
  estTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  estTotalLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary
  },
  estTotalVal: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.primary
  },
  estDisclaimer: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 8,
    lineHeight: 14
  },
  submitBtn: {
    marginTop: 8,
    ...SHADOWS.md
  }
});

export default BookServiceScreen;
