import { StyleSheet, Text, View } from 'react-native';

export default function Favoris() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favoris</Text>
      </View>
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>❤️</Text>
        <Text style={styles.emptyText}>Aucun favori pour l'instant</Text>
        <Text style={styles.emptySubtext}>Ajoute des établissements depuis l'accueil !</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 50 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 6 },
  emptySubtext: { fontSize: 13, color: '#888', textAlign: 'center' },
});