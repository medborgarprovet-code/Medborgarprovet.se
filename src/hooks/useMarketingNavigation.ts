import { router } from 'expo-router';
import { Platform } from 'react-native';

export function useMarketingNavigation(scrollToSection?: (key: string) => void) {
  function handleNav(key: string) {
    switch (key) {
      case 'about':
        router.push('/om-medborgarskapsprovet');
        break;
      case 'omoss':
        router.push('/om-oss');
        break;
      case 'legal':
        if (scrollToSection) scrollToSection('legal');
        else router.push('/landing');
        break;
      case 'study':
        if (scrollToSection) scrollToSection('features');
        else router.push('/landing');
        break;
      case 'forum':
        if (Platform.OS === 'web') {
          if (scrollToSection) scrollToSection('app');
          else router.push('/landing');
        } else {
          router.push('/(tabs)/forum');
        }
        break;
      case 'app':
        if (scrollToSection) scrollToSection('app');
        else router.push('/landing');
        break;
    }
  }

  function goHome() {
    router.push('/landing');
  }

  return { handleNav, goHome };
}
