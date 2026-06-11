import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY_PREFIX = 'medborgarprovet.auth.';

/**
 * Supabase auth storage adapter.
 * SecureStore on native, localStorage on web.
 */
export const authStorage = {
  async getItem(key: string): Promise<string | null> {
    const storageKey = `${STORAGE_KEY_PREFIX}${key}`;

    if (Platform.OS === 'web') {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(storageKey);
    }

    try {
      return await SecureStore.getItemAsync(storageKey);
    } catch {
      return AsyncStorage.getItem(storageKey);
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    const storageKey = `${STORAGE_KEY_PREFIX}${key}`;

    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, value);
      }
      return;
    }

    try {
      await SecureStore.setItemAsync(storageKey, value);
    } catch {
      await AsyncStorage.setItem(storageKey, value);
    }
  },

  async removeItem(key: string): Promise<void> {
    const storageKey = `${STORAGE_KEY_PREFIX}${key}`;

    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(storageKey);
      }
      return;
    }

    try {
      await SecureStore.deleteItemAsync(storageKey);
    } catch {
      await AsyncStorage.removeItem(storageKey);
    }
  },
};
