
import { ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ExercisesScreen() {
  const { category } = useLocalSearchParams<{ category?: string }>();
  const router = useRouter();

  return (
    <ScrollView style={{
      flex: 1,
      backgroundColor: '#F7F9F7',
    }}>
      <View style={{ padding: 24 }}>
        <Text
          onPress={() => router.back()}
          style={{
            color: '#16A34A',
            fontSize: 15,
            fontWeight: '700',
            marginBottom: 25,
          }}
        >
          ← Back
        </Text>

        <Text style={{
          fontSize: 28,
          fontWeight: '800',
          color: '#17231B',
        }}>
          {category || 'Gym Exercises'}
        </Text>

        <Text style={{
          fontSize: 15,
          color: '#78857B',
          marginTop: 8,
        }}>
          Explore {category || 'gym'} exercises.
        </Text>

        <View style={{
          backgroundColor: '#E9F7ED',
          padding: 20,
          borderRadius: 15,
          marginTop: 25,
        }}>
          <Text style={{
            color: '#17231B',
            fontSize: 16,
            fontWeight: '700',
          }}>
            Exercise library coming next
          </Text>

          <Text style={{
            color: '#78857B',
            marginTop: 8,
            lineHeight: 22,
          }}>
            We'll add exercises, GIF demonstrations and instructions here.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
