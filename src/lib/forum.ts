export type ForumLanguage = "sv" | "en" | "tr" | "ar" | "so";

export const FORUM_LANGUAGES: { code: ForumLanguage; name: string; flag: string; rtl?: boolean }[] = [
  { code: "sv", name: "Svenska", flag: "🇸🇪" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦", rtl: true },
  { code: "so", name: "Soomaali", flag: "🇸🇴" },
];

export interface ForumCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  language: string;
  sort_order: number;
}

export interface ForumPostRow {
  id: string;
  user_id: string;
  category_id: string;
  language: string;
  title: string;
  content: string;
  is_hidden: boolean;
  created_at: string;
  updated_at: string;
}

export interface ForumReplyRow {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  is_hidden: boolean;
  created_at: string;
  updated_at: string;
}

export const timeAgo = (iso: string, locale = "sv-SE"): string => {
  const diffMs = Date.now() - new Date(iso).getTime();
  const sec = Math.floor(diffMs / 1000);
  if (sec < 60) return "nu";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} min`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} h`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} d`;
  return new Date(iso).toLocaleDateString(locale);
};

export const initialsFor = (name?: string | null, fallback?: string | null): string => {
  const src = (name?.trim() || fallback?.trim() || "?").replace(/[^\p{L}\p{N} ]/gu, "");
  const parts = src.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};
