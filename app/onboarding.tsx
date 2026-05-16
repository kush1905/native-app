import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function OnboardingScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold text-primary">Onboarding Screen</Text>
      <Link href="/" className="mt-4 text-accent font-bold">Go back Home</Link>
    </View>
  );
}
