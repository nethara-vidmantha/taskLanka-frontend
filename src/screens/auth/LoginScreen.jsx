import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useRouter } from 'expo-router'; 

import Input from '../../components/Input';
import Button from '../../components/Button';

import { Alert } from "react-native";
import { loginUser } from "../../api/auth.api";
import { saveToken } from "../../utils/tokenStorage";

export default function LoginScreen() {
  const router = useRouter(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter your email and password.");
    return;
  }

  try {
    setIsLoading(true);

    const payload = {
  email: email.trim(),
  password: password.trim(),
};

console.log("Sending payload:", payload);

const response = await loginUser(payload);

console.log("Backend response:", response);

    if (response.success) {
      await saveToken(response.data.token);

      Alert.alert("Success", response.message);

      router.replace("/home");
    } else {
      Alert.alert("Login Failed", response.message);
    }
  } catch (error) {
  console.log("Status:", error.response?.status);
  console.log("Response:", error.response?.data);
  console.log("Error:", error);

  Alert.alert(
    "Login Failed",
    error.response?.data?.message || "Something went wrong."
  );
}
};

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        <View style={styles.form}>
          <Input 
            label="Email Address" 
            placeholder="Enter your email" 
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <Input 
            label="Password" 
            placeholder="Enter your password" 
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <Button 
            title="Sign in" 
            onPress={handleLogin} 
            isLoading={isLoading} 
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={styles.registerText}>Register Now</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  innerContainer: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  header: { marginBottom: 40, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#333333', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666666' },
  form: { marginBottom: 24 },
  forgotPassword: { alignItems: 'flex-end', marginBottom: 24, marginTop: -8 },
  forgotText: { color: '#B8860B', fontSize: 14, fontWeight: '500' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  footerText: { fontSize: 14, color: '#666666' },
  registerText: { fontSize: 14, color: '#B8860B', fontWeight: '600' },
});