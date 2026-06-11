import Toast from 'react-native-toast-message';

type ToastKind = 'success' | 'error' | 'info';

/**
 * Thin wrapper over react-native-toast-message so screens can fire toasts
 * without importing the library directly. Mirrors the sonner-style API the
 * ported web screens used (toast.success / toast.error / toast.info).
 */
function show(type: ToastKind, title: string, description?: string) {
  Toast.show({ type, text1: title, text2: description, position: 'bottom' });
}

export const toast = {
  success: (title: string, description?: string) => show('success', title, description),
  error: (title: string, description?: string) => show('error', title, description),
  info: (title: string, description?: string) => show('info', title, description),
};
