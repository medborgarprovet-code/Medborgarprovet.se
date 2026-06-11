import type { Ionicons } from '@expo/vector-icons';

export type SocietyTopicMeta = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  parts: number;
  duration: string;
};

export const SOCIETY_TOPICS: SocietyTopicMeta[] = [
  { id: 'landet-sverige', icon: 'flag', tint: '#2563eb', parts: 4, duration: '1h 30min' },
  { id: 'demokratiska-systemet', icon: 'people-circle', tint: '#16a34a', parts: 4, duration: '1h 30min' },
  { id: 'sa-styrs-sverige', icon: 'business', tint: '#d97706', parts: 4, duration: '1h 30min' },
  { id: 'politiska-val-partier', icon: 'people', tint: '#db2777', parts: 4, duration: '1h 30min' },
  { id: 'lag-och-ratt', icon: 'hammer', tint: '#4f46e5', parts: 4, duration: '1h 30min' },
  { id: 'mediernas-roll', icon: 'newspaper', tint: '#7c3aed', parts: 3, duration: '1h 15min' },
  { id: 'manskliga-rattigheter', icon: 'heart-circle', tint: '#dc2626', parts: 4, duration: '1h 30min' },
  { id: 'arbetsmarknad-privatekonomi', icon: 'briefcase', tint: '#059669', parts: 5, duration: '2h 0min' },
  { id: 'valfardssamhallet', icon: 'heart', tint: '#e11d48', parts: 4, duration: '1h 30min' },
  { id: 'moderna-historia', icon: 'time', tint: '#ea580c', parts: 4, duration: '1h 30min' },
  { id: 'sverige-omvarlden', icon: 'globe', tint: '#0891b2', parts: 4, duration: '1h 30min' },
  { id: 'sekular-mangreligios', icon: 'library', tint: '#7c3aed', parts: 3, duration: '1h 15min' },
  { id: 'traditioner-hogtider', icon: 'gift', tint: '#ca8a04', parts: 4, duration: '1h 30min' },
];
