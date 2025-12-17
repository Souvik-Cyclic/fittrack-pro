import { Redirect } from "expo-router";
import { ActivityIndicator, View } from 'react-native';
import { useFitness } from './src/context/FitnessContext';

export default function Index() {
  const { userProfile, isLoading } = useFitness();

  if (isLoading) {
      return (
          <View className="flex-1 items-center justify-center bg-white">
              <ActivityIndicator size="large" color="#4F46E5" />
          </View>
      );
  }

  if (!userProfile) {
      return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}