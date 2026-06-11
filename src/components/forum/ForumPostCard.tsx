import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge } from '@/components/kit';
import {
  FORUM_LANGUAGES,
  type ForumCategory,
  initialsFor,
  timeAgo,
} from '@/lib/forum';
import { colors, theme } from '@/theme';

export interface ForumPostCardData {
  id: string;
  title: string;
  content: string;
  language: string;
  created_at: string;
  author_label: string;
  reply_count: number;
  like_count: number;
  category_id: string;
}

export function ForumPostCard({
  post,
  category,
  repliesLabel,
  onPress,
}: {
  post: ForumPostCardData;
  category?: ForumCategory | null;
  repliesLabel: string;
  onPress: () => void;
}) {
  const postLang = FORUM_LANGUAGES.find((l) => l.code === post.language);

  return (
    <Pressable onPress={onPress}>
      <Card elevation="md" className="border-border/30 active:border-primary/40">
        <View className="flex-row gap-3 p-4">
          <View
            className="h-12 w-12 items-center justify-center rounded-full bg-primary/10"
            style={theme.shadow.sm}
          >
            <Text className="text-sm font-bold text-primary">
              {initialsFor(post.author_label)}
            </Text>
          </View>
          <View className="flex-1 min-w-0">
            <View className="flex-row flex-wrap items-center gap-2">
              {category ? (
                <Badge variant="secondary">{category.name}</Badge>
              ) : null}
              {postLang ? (
                <View className="flex-row items-center gap-1 rounded-full border border-border px-2 py-0.5">
                  <Text className="text-[10px]">{postLang.flag}</Text>
                  <Text className="text-[10px] font-medium uppercase text-muted-foreground">
                    {postLang.code}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              numberOfLines={2}
              className="mt-2 text-base font-semibold leading-snug text-foreground"
            >
              {post.title}
            </Text>
            <Text
              numberOfLines={2}
              className="mt-1 text-sm leading-relaxed text-muted-foreground"
            >
              {post.content}
            </Text>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="text-xs text-muted-foreground">
                {post.author_label} · {timeAgo(post.created_at)}
              </Text>
              <View className="flex-row items-center gap-3">
                <View className="flex-row items-center gap-1">
                  <Ionicons name="chatbubble-outline" size={14} color={colors.textMuted} />
                  <Text className="text-xs font-medium text-muted-foreground">
                    {post.reply_count}
                  </Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <Ionicons name="thumbs-up-outline" size={14} color={colors.textMuted} />
                  <Text className="text-xs font-medium text-muted-foreground">
                    {post.like_count}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </View>
      </Card>
    </Pressable>
  );
}
