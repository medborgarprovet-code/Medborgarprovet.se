import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { TopBar } from '@/components/kit';
import { AdminScrollPage } from '@/components/admin/AdminScrollPage';
import { useRequireAdmin } from '@/hooks/useRequireAdmin';

const LINKS: {
  title: string;
  desc: string;
  href: string;
  accent: string;
}[] = [
  {
    title: 'Studiematerial',
    desc: 'Skapa och redigera kapitel samt quizfrågor för Samhällskunskap.',
    href: '/admin/content',
    accent: '#1b6ec2',
  },
  {
    title: 'Forum-moderering',
    desc: 'Hantera anmälningar, ta bort inlägg och stäng av användare.',
    href: '/forum/admin',
    accent: '#dc2626',
  },
];

export default function AdminHubScreen() {
  const { ready } = useRequireAdmin();

  const header = (
    <View className="px-1 pb-2">
      <TopBar title="Administration" onBack={() => router.back()} />
    </View>
  );

  if (!ready) {
    return (
      <AdminScrollPage header={header}>
        <Text className="text-center text-muted-foreground">Laddar…</Text>
      </AdminScrollPage>
    );
  }

  return (
    <AdminScrollPage header={header}>
      <View className="mx-auto w-full gap-6" style={{ maxWidth: 720 }}>
        <View className="web-content-panel overflow-hidden">
          <View className="h-1 w-full bg-primary" />
          <View className="gap-2 p-6">
            <Text className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
              Adminpanel
            </Text>
            <Text className="text-lg font-bold text-foreground">Välkommen</Text>
            <Text className="text-sm leading-relaxed text-muted-foreground">
              Hantera studiematerial och forum. Ändringar i databasen syns direkt i appen — ingen
              deploy behövs.
            </Text>
          </View>
        </View>

        {LINKS.map((link) => (
          <Pressable
            key={link.href}
            className="web-content-panel overflow-hidden active:opacity-90"
            onPress={() => router.push(link.href as '/admin/content')}
          >
            <View className="h-1 w-full" style={{ backgroundColor: link.accent }} />
            <View className="flex-row items-center gap-4 p-6">
              <View className="min-w-0 flex-1">
                <Text className="text-base font-semibold text-foreground">{link.title}</Text>
                <Text className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {link.desc}
                </Text>
              </View>
              <Text className="text-sm font-semibold text-primary">Öppna →</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </AdminScrollPage>
  );
}
