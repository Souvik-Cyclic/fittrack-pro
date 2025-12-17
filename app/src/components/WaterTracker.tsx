import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useFitness } from '../context/FitnessContext';

export default function WaterTracker() {
  const { dailyData, userGoals, addWater } = useFitness();
  const percentage = Math.min((dailyData.waterIntake / userGoals.waterGoal) * 100, 100);

  return (
    <View className="flex-1 bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center gap-2">
            <Ionicons name="water" size={18} color="#3B82F6" />
            <Text className="font-semibold text-gray-700 dark:text-gray-200 text-base">Hydration</Text>
        </View>
        <Text className="text-blue-500 font-bold text-sm">{Math.round(percentage)}%</Text>
      </View>
      
      <View className="flex-row items-baseline gap-1 mb-3">
        <Text className="text-3xl font-bold text-gray-900 dark:text-white">{dailyData.waterIntake}</Text>
        <Text className="text-xs text-gray-400 dark:text-gray-500 font-medium">/ {userGoals.waterGoal}ml</Text>
      </View>
      
      <View className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full mb-4 overflow-hidden">
        <View className="h-full bg-blue-500 rounded-full" style={{ width: `${percentage}%` }} />
      </View>

      <TouchableOpacity 
          onPress={() => addWater(250)}
          className="bg-blue-50 dark:bg-blue-900/20 py-3 rounded-2xl items-center flex-row justify-center gap-2"
      >
          <Ionicons name="add" size={16} color="#3B82F6" />
          <Text className="text-sm text-blue-600 dark:text-blue-400 font-semibold">250ml</Text>
      </TouchableOpacity>
    </View>
  );
}
