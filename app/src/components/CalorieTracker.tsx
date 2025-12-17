import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFitness } from '../context/FitnessContext';

export default function CalorieTracker() {
  const { addMeal } = useFitness();
  const [food, setFood] = useState('');
  const [calories, setCalories] = useState('');
  
  const handleAdd = () => {
    if (food && calories) {
      addMeal({ food, calories: parseInt(calories) });
      setFood('');
      setCalories('');
    }
  };

  return (
    <View className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
       <View className="flex-row items-center justify-between mb-4">
        <Text className="font-semibold text-gray-700 dark:text-gray-200 text-base">Quick Add</Text>
        <Ionicons name="scan-outline" size={20} color="#9CA3AF" />
      </View>

      <View className="flex-row gap-3 mb-3">
        <TextInput 
            placeholder="What did you eat?" 
            placeholderTextColor="#9ca3af"
            className="flex-1 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl text-gray-900 dark:text-white font-medium"
            value={food}
            onChangeText={setFood}
        />
        <TextInput 
            placeholder="kcal" 
            placeholderTextColor="#9ca3af"
            keyboardType="numeric"
            className="w-24 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl text-gray-900 dark:text-white font-medium text-center"
            value={calories}
            onChangeText={setCalories}
        />
      </View>
      <TouchableOpacity 
        onPress={handleAdd}
        className="bg-black dark:bg-white p-4 rounded-2xl items-center"
      >
        <Text className="text-white dark:text-black font-semibold">Log Meal</Text>
      </TouchableOpacity>
    </View>
  );
}
