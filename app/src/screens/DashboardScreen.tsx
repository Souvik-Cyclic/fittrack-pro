import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CalorieTracker from '../components/CalorieTracker';
import WaterTracker from '../components/WaterTracker';
import WorkoutList from '../components/WorkoutList';
import { useFitness } from '../context/FitnessContext';

export default function DashboardScreen() {
  const { dailyData, userGoals, userProfile } = useFitness();

  const caloriesRemaining = userGoals.calorieGoal - dailyData.caloriesConsumed + dailyData.caloriesBurned;
  const progress = Math.min(Math.max(dailyData.caloriesConsumed / userGoals.calorieGoal, 0), 1);

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
      <ScrollView className="px-4 pb-4 pt-10">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-800 dark:text-gray-100">Hello, {userProfile?.name?.split(' ')[0] || 'User'}!</Text>
          <Text className="text-gray-500 dark:text-gray-400">Let's crush your goals today.</Text>
        </View>

        <LinearGradient
          colors={['#4F46E5', '#7C3AED']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="rounded-3xl p-6 mb-8 shadow-sm"
          style={{ shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 10 }}
        >
          <View className="flex-row justify-between items-start mb-6">
            <View>
              <Text className="text-indigo-100 text-sm font-medium mb-1">Calories Remaining</Text>
              <Text className="text-white text-5xl font-bold tracking-tight">{Math.round(caloriesRemaining)}</Text>
            </View>
            <View className="bg-white/20 px-3 py-1.5 rounded-full border border-white/20">
                <Text className="text-white font-semibold text-xs">{Math.round((dailyData.caloriesConsumed / userGoals.calorieGoal) * 100)}% of Goal</Text>
            </View>
          </View>
          
          <View className="flex-row justify-between pt-6 border-t border-white/20">
            <View>
              <Text className="text-indigo-100 text-xs mb-1">Eaten</Text>
              <Text className="text-white font-semibold text-lg">{dailyData.caloriesConsumed}</Text>
            </View>
            <View>
              <Text className="text-indigo-100 text-xs mb-1">Burned</Text>
              <Text className="text-white font-semibold text-lg">{dailyData.caloriesBurned}</Text>
            </View>
            <View>
              <Text className="text-indigo-100 text-xs mb-1">Goal</Text>
              <Text className="text-white font-semibold text-lg">{userGoals.calorieGoal}</Text>
            </View>
          </View>
        </LinearGradient>

        <Text className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">Daily Trackers</Text>
        
        <View className="flex-row gap-4 mb-4">
            <WaterTracker />
        </View>

        <CalorieTracker />
        
        <WorkoutList />

      </ScrollView>
    </SafeAreaView>
  );
}
