import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFitness } from '../context/FitnessContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const { userGoals, updateGoals, resetDay, clearAllData, userProfile } = useFitness();
  const [localGoals, setLocalGoals] = useState({
    calorieGoal: userGoals.calorieGoal.toString(),
    waterGoal: userGoals.waterGoal.toString(),
  });

  useEffect(() => {
    setLocalGoals({
        calorieGoal: userGoals.calorieGoal.toString(),
        waterGoal: userGoals.waterGoal.toString(),
    });
  }, [userGoals]);

  const handleSave = () => {
    const c = parseInt(localGoals.calorieGoal);
    const w = parseInt(localGoals.waterGoal);
    if (isNaN(c) || isNaN(w)) {
      Alert.alert('Invalid Input', 'Please enter valid numbers for goals');
      return;
    }
    updateGoals({ calorieGoal: c, waterGoal: w });
    Alert.alert('Success', 'Goals updated successfully!');
  };

  const handleReset = () => {
      Alert.alert(
          "Reset Today's Data?",
          "This will clear all trackers for today. This cannot be undone.",
          [
              { text: "Cancel", style: "cancel" },
              { text: "Reset", style: "destructive", onPress: () => {
                  resetDay();
                  Alert.alert("Reset Complete", "Today's data has been cleared.");
              }}
          ]
      )
  }

  const handleDeleteAll = () => {
    Alert.alert(
        "Delete All Data?",
        "This will wipe all your history, profile, and goals. You will be returned to the Onboarding screen. This cannot be undone.",
        [
            { text: "Cancel", style: "cancel" },
            { text: "Delete Everything", style: "destructive", onPress: async () => {
                await clearAllData();
                router.replace('/onboarding'); 
            }}
        ]
    )
  }

  return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
      <ScrollView className="px-4 pb-4 pt-10">
        <Text className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Profile & Goals</Text>

        <LinearGradient
            colors={['#EC4899', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="p-6 rounded-3xl mb-8 flex-row items-center justify-between"
        >
            <View>
                <Text className="text-3xl font-bold text-white tracking-tight">{userProfile?.name || 'User'}</Text>
                <Text className="text-pink-100 font-medium">Keep moving forward!</Text>
            </View>
            <TouchableOpacity 
                onPress={() => router.push('/edit-profile')}
                className="bg-white/20 w-12 h-12 rounded-full items-center justify-center border border-white/30"
            >
                <Ionicons name="person" size={20} color="#fff" />
            </TouchableOpacity>
        </LinearGradient>

        <View className="gap-4 mb-8">
            <View className="bg-white dark:bg-gray-900 p-5 rounded-3xl flex-row items-center justify-between shadow-sm border border-gray-100 dark:border-gray-800">
                <View className="flex-row items-center gap-4">
                    <View className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center">
                        <Ionicons name="moon" size={20} color={colorScheme === 'dark' ? '#fff' : '#000'} />
                    </View>
                    <Text className="text-base font-semibold text-gray-900 dark:text-white">Dark Mode</Text>
                </View>
                <Switch 
                    value={colorScheme === 'dark'} 
                    onValueChange={toggleColorScheme}
                    trackColor={{ false: '#e5e7eb', true: '#18181b' }}
                    thumbColor={'#fff'}
                    ios_backgroundColor="#e5e7eb"
                />
            </View>

            <View className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
                <Text className="text-base font-semibold text-gray-900 dark:text-white mb-6">Daily Goals</Text>
                
                <View className="gap-6">
                    <View>
                        <Text className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wider">Calories</Text>
                        <View className="flex-row items-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl px-4">
                            <Text className="text-gray-400 font-bold mr-2">🔥</Text>
                            <TextInput
                                value={localGoals.calorieGoal}
                                onChangeText={(t) => setLocalGoals(p => ({...p, calorieGoal: t}))}
                                keyboardType="numeric"
                                className="flex-1 p-4 font-bold text-lg text-gray-900 dark:text-white"
                            />
                            <Text className="text-gray-400 font-medium text-xs">kcal</Text>
                        </View>
                    </View>

                    <View>
                        <Text className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wider">Hydration</Text>
                        <View className="flex-row items-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl px-4">
                            <Text className="text-gray-400 font-bold mr-2">💧</Text>
                            <TextInput
                                value={localGoals.waterGoal}
                                onChangeText={(t) => setLocalGoals(p => ({...p, waterGoal: t}))}
                                keyboardType="numeric"
                                className="flex-1 p-4 font-bold text-lg text-gray-900 dark:text-white"
                            />
                            <Text className="text-gray-400 font-medium text-xs">ml</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity 
                    onPress={handleSave}
                    className="mt-6 bg-black dark:bg-white p-4 rounded-2xl items-center"
                >
                    <Text className="text-white dark:text-black font-bold">Update Goals</Text>
                </TouchableOpacity>
            </View>
        </View>

            <TouchableOpacity 
                onPress={handleReset}
                className="mb-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl items-center flex-row justify-center gap-2 border border-gray-100 dark:border-gray-700"
            >
                <Ionicons name="refresh" size={18} color="#6B7280" />
                <Text className="text-gray-600 dark:text-gray-400 font-semibold text-sm">Reset Today's Data</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                onPress={handleDeleteAll}
                className="mb-10 bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl items-center flex-row justify-center gap-2 border border-red-100 dark:border-red-900/30"
            >
                <Ionicons name="trash" size={18} color="#EF4444" />
                <Text className="text-red-500 dark:text-red-400 font-semibold text-sm">Delete All Data</Text>
            </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
