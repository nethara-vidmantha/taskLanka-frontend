import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated, Image, StatusBar } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const LOGO_IMAGE = require('../../../assets/logo.png');

const SplashScreen = ({ navigation }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 25,
        friction: 6,
        useNativeDriver: true
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true
      })
    ]).start();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        if (!isAuthenticated) {
          navigation.replace('Login');
        }
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isLoading, isAuthenticated]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <Animated.View
        style={[
          styles.logoBox,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}
      >
        {/* Official TaskLanka Logo Image */}
        <View style={styles.logoCard}>
          <Image source={LOGO_IMAGE} style={styles.logoImage} resizeMode="contain" />
        </View>

        <Text style={styles.logoText}>
          Task<Text style={styles.logoHighlight}>ලංකා</Text>
        </Text>
        <Text style={styles.tagline}>Smart Service Marketplace • Sri Lanka</Text>
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator color={COLORS.primary} size="small" />
        <Text style={styles.loadingText}>Starting TaskLanka...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  logoBox: {
    alignItems: 'center'
  },
  logoCard: {
    width: 140,
    height: 140,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    ...SHADOWS.md
  },
  logoImage: {
    width: 130,
    height: 130
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1
  },
  logoHighlight: {
    color: COLORS.secondary
  },
  tagline: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '600'
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center'
  },
  loadingText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 10,
    fontWeight: '700'
  }
});

export default SplashScreen;
