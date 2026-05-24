import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Compte() {
  const menuItems = [
    { emoji: '🛍️', label: 'Mes commandes' },
    { emoji: '📍', label: 'Mon adresse' },
    { emoji: '🔔', label: 'Notifications' },
    { emoji: '⚙️', label: 'Paramètres' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>K</Text>
        </View>
        <Text style={styles.name}>Karim Benali</Text>
        <Text style={styles.email}>karim@email.com</Text>
      </View>
      <View style={styles.content}>
        {menuItems.map((item, i) => (
          <TouchableOpacity key={i} style={styles.menuItem}>
            <Text style={styles.menuEmoji}>{item.emoji}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 50, alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  avatarText: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  name: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  email: { color: '#a0e8ce', fontSize: 13, marginTop: 4 },
  content: { padding: 16 },
  menuItem: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuEmoji: { fontSize: 20 },
  menuLabel: { flex: 1, fontSize: 14, color: '#333' },
  arrow: { fontSize: 20, color: '#ccc' },
  logoutBtn: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginTop: 8, alignItems: 'center', borderWidth: 1, borderColor: '#ffdddd' },
  logoutText: { color: '#E24B4A', fontWeight: '600', fontSize: 14 },
});