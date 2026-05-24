import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Accueil() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vertigo 🌿</Text>
        <Text style={styles.subtitle}>Bonne affaire près de chez toi</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Disponible maintenant</Text>
        <View style={styles.card}>
          <Text style={styles.emoji}>🥐</Text>
          <View>
            <Text style={styles.cardTitle}>Boulangerie Alger</Text>
            <Text style={styles.cardSub}>Oran · 2 paniers restants</Text>
            <Text style={styles.badge}>150 DA → 50 DA</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.emoji}>🍕</Text>
          <View>
            <Text style={styles.cardTitle}>Pizza Mama</Text>
            <Text style={styles.cardSub}>Oran · 3 paniers restants</Text>
            <Text style={styles.badge}>400 DA → 150 DA</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.emoji}>🥗</Text>
          <View>
            <Text style={styles.cardTitle}>Salade & Co</Text>
            <Text style={styles.cardSub}>Oran · 1 panier restant</Text>
            <Text style={styles.badge}>300 DA → 100 DA</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 50 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#a0e8ce', fontSize: 13, marginTop: 4 },
  content: { padding: 16 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: '#888', textTransform: 'uppercase', marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  emoji: { fontSize: 32 },
  cardTitle: { fontSize: 14, fontWeight: '600' },
  cardSub: { fontSize: 12, color: '#888', marginTop: 2 },
  badge: { backgroundColor: '#E1F5EE', color: '#0F6E56', fontSize: 11, padding: 3, paddingHorizontal: 8, borderRadius: 6, marginTop: 5, overflow: 'hidden' },
});