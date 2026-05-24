import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Recherche() {
  const categories = [
    { emoji: '🥐', nom: 'Boulangeries' },
    { emoji: '🍕', nom: 'Restaurants' },
    { emoji: '☕', nom: 'Cafés' },
    { emoji: '🛒', nom: 'Épiceries' },
    { emoji: '🍰', nom: 'Pâtisseries' },
    { emoji: '🥩', nom: 'Boucheries' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recherche</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Catégories</Text>
        <View style={styles.grid}>
          {categories.map((cat, i) => (
            <TouchableOpacity key={i} style={styles.catCard}>
              <Text style={styles.catEmoji}>{cat.emoji}</Text>
              <Text style={styles.catNom}>{cat.nom}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 50 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  content: { padding: 16 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: '#888', textTransform: 'uppercase', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center', width: '47%' },
  catEmoji: { fontSize: 32, marginBottom: 6 },
  catNom: { fontSize: 13, fontWeight: '500', color: '#333' },
});