import { Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F7F9F7', padding: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>
        About FitFree
      </Text>
      <Text style={{ marginTop: 12 }}>
        Your free offline gym exercise guide.
      </Text>
    </View>
  );
}