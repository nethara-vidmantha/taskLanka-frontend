import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router'; 

import Input from '../../components/Input';
import Button from '../../components/Button';
import { Alert } from 'react-native';
import { registerUser } from '../../api/auth.api';
import { saveToken } from '../../utils/tokenStorage';

export default function RegisterScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
  if (
    !fullName ||
    !email ||
    !phone ||
    !district ||
    !password ||
    !confirmPassword
  ) {
    Alert.alert("Error", "Please fill all fields.");
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert("Error", "Passwords do not match.");
    return;
  }

  if (!agreedToTerms) {
    Alert.alert("Error", "Please accept the Terms and Conditions.");
    return;
  }

  try {
    setIsLoading(true);

    const response = await registerUser({
      fullName,
      email,
      password,
      phone,
      role: "customer",
      district,
      language: "english",
    });

    if (response.success) {
      await saveToken(response.data.token);

      Alert.alert(
        "Success",
        "Account created successfully!",
        [
          {
            text: "OK",
            onPress: () => router.replace("/"),
          },
        ]
      );
    }
  } catch (error) {
    console.log(error.response?.data);

    Alert.alert(
      "Registration Failed",
      error.response?.data?.message || "Something went wrong."
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Create Customer Account</Text>
          </View>

          <View style={styles.form}>
            <Input label="Full Name" placeholder="e.g. Kamal Perera" value={fullName} onChangeText={setFullName} />
            <Input label="Email Address" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <Input label="Phone Number" placeholder="e.g. 0771234567" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            <Input label="District" placeholder="e.g. Colombo" value={district} onChangeText={setDistrict} />
            <Input label="Password" placeholder="Create a password" value={password} onChangeText={setPassword} secureTextEntry />
            <Input label="Confirm Password" placeholder="Confirm your password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />

            <TouchableOpacity 
              style={styles.checkboxContainer} 
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.linkText}>Terms of Service</Text> and <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            <Button 
              title="Create Account" 
              onPress={handleRegister} 
              isLoading={isLoading} 
              disabled={!agreedToTerms}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.loginText}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  keyboardView: { flex: 1 },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 24 },
  header: { marginBottom: 32, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: '#333333', textAlign: 'center' },
  form: { marginBottom: 24 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, marginTop: 8, paddingRight: 20 },
  checkbox: { width: 20, height: 20, borderWidth: 1.5, borderColor: '#B8860B', borderRadius: 4, marginRight: 10, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: '#B8860B' },
  checkmark: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  termsText: { fontSize: 13, color: '#666666', flexShrink: 1, lineHeight: 20 },
  linkText: { color: '#B8860B', fontWeight: '500' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 'auto', paddingTop: 20 },
  footerText: { fontSize: 14, color: '#666666' },
  loginText: { fontSize: 14, color: '#B8860B', fontWeight: '600' },
});