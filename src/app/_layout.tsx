import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1D9E75',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { borderTopWidth: 0.5, borderTopColor: '#eee' },
        headerShown: false,
      }}
    >
      <Tabs.Screen name="accueil" options={{ title: 'Accueil', tabBarIcon: ({ color }) => <TabIcon name="🏠" color={color} /> }} />
      <Tabs.Screen name="recherche" options={{ title: 'Recherche', tabBarIcon: ({ color }) => <TabIcon name="🔍" color={color} /> }} />
      <Tabs.Screen name="favoris" options={{ title: 'Favoris', tabBarIcon: ({ color }) => <TabIcon name="❤️" color={color} /> }} />
      <Tabs.Screen name="compte" options={{ title: 'Compte', tabBarIcon: ({ color }) => <TabIcon name="👤" color={color} /> }} />
    </Tabs>
  );
}

function TabIcon({ name }: { name: string }) {
  return <>{name}</>;
}