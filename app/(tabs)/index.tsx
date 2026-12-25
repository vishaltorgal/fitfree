
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';

const categories = [
  { name: 'Chest', icon: '🏋️', description: 'Build a stronger chest' },
  { name: 'Back', icon: '💪', description: 'Build back strength' },
  { name: 'Shoulders', icon: '🔥', description: 'Develop strong shoulders' },
  { name: 'Biceps', icon: '💪', description: 'Train your arms' },
  { name: 'Triceps', icon: '⚡', description: 'Build stronger triceps' },
  { name: 'Legs', icon: '🦵', description: 'Build powerful legs' },
  { name: 'Abs', icon: '🎯', description: 'Strengthen your core' },
  { name: 'Forearms', icon: '✊', description: 'Improve grip strength' },
  { name: 'Full Body', icon: '🏃', description: 'Train your whole body' },
];

function CategoryCard({ category }: { category: typeof categories[number] }) {
  return (
    <Link
      href={{
        pathname: '/exercises',
        params: { category: category.name },
      }}
      asChild
    >
      <Pressable
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5EBE6',
          borderRadius: 15,
          padding: 16,
          marginBottom: 12,
          width: '100%',
          cursor: 'pointer',
        }}
      >
        <Text style={{ fontSize: 27, marginBottom: 12 }}>
          {category.icon}
        </Text>

        <Text style={{
          fontSize: 17,
          fontWeight: '700',
          color: '#17231B',
          marginBottom: 5,
        }}>
          {category.name}
        </Text>

        <Text style={{ fontSize: 12, color: '#78857B' }}>
          {category.description}
        </Text>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F7F9F7' }}
      contentContainerStyle={{
        padding: 20,
        width: '100%',
        maxWidth: 850,
        alignSelf: 'center',
      }}
    >
      <View style={{ marginTop: 25, marginBottom: 25 }}>
        <Text style={{ fontSize: 34, fontWeight: '800', color: '#16A34A' }}>
          FitFree
        </Text>
        <Text style={{ fontSize: 15, color: '#78857B', marginTop: 5 }}>
          Your free gym exercise guide
        </Text>
      </View>

      <View style={{
        backgroundColor: '#E9F7ED',
        padding: 28,
        borderRadius: 20,
        marginBottom: 30,
      }}>
        <Text style={{
          fontSize: 27,
          fontWeight: '800',
          color: '#17231B',
          marginBottom: 12,
        }}>
          Train smarter. Get stronger.
        </Text>

        <Text style={{ fontSize: 15, color: '#526357', lineHeight: 24 }}>
          Explore gym exercises with animated demonstrations,
          simple instructions and workout guidance.
        </Text>

        <View style={{
          backgroundColor: '#16A34A',
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 10,
          alignSelf: 'flex-start',
          marginTop: 20,
        }}>
          <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>
            100+ Gym Exercises
          </Text>
        </View>
      </View>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
      }}>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#17231B' }}>
          Explore Categories
        </Text>
        <Text style={{ fontSize: 13, color: '#78857B' }}>
          9 categories
        </Text>
      </View>

      <View nativeID="fitfree-grid">
        {categories.map(category => (
          <CategoryCard key={category.name} category={category} />
        ))}
      </View>

      <Text style={{
        textAlign: 'center',
        color: '#78857B',
        fontSize: 13,
        marginTop: 30,
        marginBottom: 20,
      }}>
        FitFree · Free fitness for everyone
      </Text>
    </ScrollView>
  );
}
