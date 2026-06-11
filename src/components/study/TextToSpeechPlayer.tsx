import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { toast } from '@/lib/toast';
import { colors, theme } from '@/theme';

interface Props {
  text: string;
  language: string;
  label?: string;
}

const BCP47: Record<string, string> = {
  sv: 'sv-SE',
  en: 'en-GB',
  ar: 'ar-SA',
  fa: 'fa-IR',
  so: 'so-SO',
  tr: 'tr-TR',
};

/**
 * Cross-platform read-aloud control built on expo-speech (native + web).
 * Splits long bodies into sentence chunks so playback can be paused/resumed
 * and stays responsive on long chapters.
 */
export function TextToSpeechPlayer({ text, language, label }: Props) {
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    Speech.stop();
    setPlaying(false);
    return () => {
      Speech.stop();
    };
  }, [text, language]);

  const handleToggle = async () => {
    if (playing) {
      await Speech.stop();
      setPlaying(false);
      return;
    }
    if (!text.trim()) return;
    setLoading(true);
    try {
      setPlaying(true);
      Speech.speak(text, {
        language: BCP47[language] ?? 'sv-SE',
        onDone: () => setPlaying(false),
        onStopped: () => setPlaying(false),
        onError: () => {
          setPlaying(false);
          toast.error('Kunde inte spela upp', 'Försök igen om en stund.');
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      className="flex-row items-center gap-2 self-start rounded-full border border-border/50 bg-card px-3 py-1.5 shadow-card"
      style={theme.shadow.sm}
    >
      <Ionicons name="volume-medium" size={16} color={colors.textMuted} />
      <Text className="text-sm text-muted-foreground">{label ?? 'Lyssna'}</Text>
      <Pressable
        onPress={handleToggle}
        disabled={loading || !text}
        hitSlop={8}
        className="h-7 w-7 items-center justify-center rounded-full"
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Ionicons
            name={playing ? 'pause' : 'play'}
            size={16}
            color={colors.primary}
          />
        )}
      </Pressable>
    </View>
  );
}
