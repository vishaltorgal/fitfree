
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>FitFree</Text>
      <Text style={styles.subtitle}>
        Your free gym exercise guide
      </Text>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Train smarter. Get stronger.
        </Text>
        <Text style={styles.heroText}>
          Discover gym exercises with animated
          demonstrations and easy instructions.
        </Text>
      </View>

      <Text style={styles.heading}>Exercise Categories</Text>

      {['Chest', 'Back', 'Shoulders', 'Biceps',
        'Triceps', 'Legs', 'Abs', 'Forearms',
        'Full Body'].map((item) => (
        <View key={item} style={styles.card}>
          <Text style={styles.cardText}>{item}</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F7',
    padding: 20,
  },
  logo: {
    fontSize: 32,
    fontWeight: '800',
    color: '#16A34A',
    marginTop: 30,
  },
  subtitle: {
    color: '#78857B',
    marginBottom: 25,
  },
  hero: {
    backgroundColor: '#E9F7ED',
    padding: 24,
    borderRadius: 20,
    marginBottom: 28,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#17231B',
  },
  heroText: {
    fontSize: 15,
    color: '#78857B',
    marginTop: 12,
    lineHeight: 23,
  },
  heading: {
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 15,
    color: '#17231B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5EBE6',
  },
  cardText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#17231B',
  },
  arrow: {
    fontSize: 22,
    color: '#16A34A',
  },
});
