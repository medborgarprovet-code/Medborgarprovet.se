import { useEffect } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';

export function useRequireAdmin(fallbackPath = '/(tabs)/profile') {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useUserRole();

  useEffect(() => {
    if (!authLoading && !roleLoading && (!user || !isAdmin)) {
      Alert.alert('Endast administratörer har åtkomst.');
      router.replace(fallbackPath as '/(tabs)/profile');
    }
  }, [user, isAdmin, authLoading, roleLoading, fallbackPath]);

  const ready = !authLoading && !roleLoading && !!user && isAdmin;
  return { ready, isAdmin, authLoading, roleLoading };
}
