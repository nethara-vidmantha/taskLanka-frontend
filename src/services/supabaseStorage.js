import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

// TaskLanka Supabase Storage Configuration
export const SUPABASE_CONFIG = {
  url: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://igkjrsielojdzobrvcui.supabase.co',
  anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_K2Qfwhw-25FR8Od_35T_ZA_2J26tJVJ',
  bucketName: process.env.EXPO_PUBLIC_SUPABASE_BUCKET || 'profile-pictures'
};

/**
 * Pick an image from phone's Gallery or Camera
 */
export const pickImageFromDevice = async (useCamera = false) => {
  try {
    if (useCamera) {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera access is required to take a profile photo.');
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        return result.assets[0];
      }
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Gallery access is required to pick a profile photo.');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        return result.assets[0];
      }
    }

    return null;
  } catch (error) {
    console.error('Error picking image from device:', error);
    Alert.alert('Image Picker Error', error.message || 'Could not access photos.');
    return null;
  }
};

/**
 * Base64 string to Uint8Array helper for React Native / Expo binary uploads
 */
const base64ToUint8Array = (base64) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let bufferLength = base64.length * 0.75;
  const len = base64.length;
  let i;
  let p = 0;
  let encoded1, encoded2, encoded3, encoded4;

  if (base64[base64.length - 1] === '=') {
    bufferLength--;
    if (base64[base64.length - 2] === '=') {
      bufferLength--;
    }
  }

  const arrayBuffer = new ArrayBuffer(bufferLength);
  const bytes = new Uint8Array(arrayBuffer);

  for (i = 0; i < len; i += 4) {
    encoded1 = chars.indexOf(base64[i]);
    encoded2 = chars.indexOf(base64[i + 1]);
    encoded3 = chars.indexOf(base64[i + 2]);
    encoded4 = chars.indexOf(base64[i + 3]);

    bytes[p++] = (encoded1 << 2) | (encoded2 >> 4);
    if (encoded3 !== 64 && p < bufferLength) {
      bytes[p++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
    }
    if (encoded4 !== 64 && p < bufferLength) {
      bytes[p++] = ((encoded3 & 3) << 6) | (encoded4 & 63);
    }
  }

  return bytes;
};

/**
 * Upload Image to live Supabase Storage bucket
 * Returns the public HTTPS URL directly
 */
export const uploadImageToSupabase = async (imageAsset, customFolder = 'avatars') => {
  if (!imageAsset) return null;

  const fileName = `${customFolder}/${Date.now()}_${Math.random().toString(36).substring(7)}.jpg`;
  const uploadUrl = `${SUPABASE_CONFIG.url}/storage/v1/object/${SUPABASE_CONFIG.bucketName}/${fileName}`;

  try {
    if (imageAsset.base64) {
      const binaryData = base64ToUint8Array(imageAsset.base64);

      const response = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_CONFIG.anonKey,
          'Authorization': `Bearer ${SUPABASE_CONFIG.anonKey}`,
          'Content-Type': 'image/jpeg',
          'x-upsert': 'true'
        },
        body: binaryData
      });

      if (response.ok) {
        const publicUrl = `${SUPABASE_CONFIG.url}/storage/v1/object/public/${SUPABASE_CONFIG.bucketName}/${fileName}`;
        console.log('✓ Successfully uploaded image to Supabase:', publicUrl);
        return publicUrl;
      } else {
        const errJson = await response.json().catch(() => ({}));
        console.warn('Supabase storage upload returned status:', response.status, errJson);
      }
    }
  } catch (err) {
    console.warn('Supabase storage upload network error:', err.message);
  }

  // Graceful fallback for local development: return base64 data URI
  if (imageAsset.base64) {
    return `data:image/jpeg;base64,${imageAsset.base64}`;
  }

  return imageAsset.uri;
};
