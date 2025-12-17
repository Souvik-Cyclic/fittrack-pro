import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFitness } from '../context/FitnessContext';

export default function WorkoutList() {
    const { dailyData, addWorkout } = useFitness();
    const [type, setType] = useState('');
    const [duration, setDuration] = useState('');
    const [calories, setCalories] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAdd = () => {
        if (type && duration && calories) {
            addWorkout({ 
                type, 
                duration: parseInt(duration), 
                calories: parseInt(calories) 
            });
            setType('');
            setDuration('');
            setCalories('');
            setIsAdding(false);
        }
    };

    return (
        <View className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 mb-20">
            <View className="flex-row items-center justify-between mb-4">
                <Text className="font-semibold text-gray-700 dark:text-gray-200">Workouts</Text>
                <TouchableOpacity onPress={() => setIsAdding(!isAdding)}>
                    <Ionicons name={isAdding ? "close-circle" : "add-circle"} size={24} color={isAdding ? "#EF4444" : "#10B981"} />
                </TouchableOpacity>
            </View>

            {isAdding && (
                <View className="mb-4 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl">
                    <TextInput 
                        placeholder="Workout (e.g., Running)" 
                        placeholderTextColor="#9ca3af"
                        className="bg-white dark:bg-gray-700 p-3 rounded-xl border border-gray-200 dark:border-gray-600 mb-2 text-gray-900 dark:text-white"
                        value={type}
                        onChangeText={setType}
                    />
                    <View className="flex-row gap-2 mb-2">
                         <TextInput 
                            placeholder="Mins" 
                            placeholderTextColor="#9ca3af"
                            keyboardType="numeric"
                            className="flex-1 bg-white dark:bg-gray-700 p-3 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                            value={duration}
                            onChangeText={setDuration}
                        />
                        <TextInput 
                            placeholder="Kcal" 
                            placeholderTextColor="#9ca3af"
                            keyboardType="numeric"
                            className="flex-1 bg-white dark:bg-gray-700 p-3 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                            value={calories}
                            onChangeText={setCalories}
                        />
                    </View>
                    <TouchableOpacity 
                        onPress={handleAdd}
                        className="bg-emerald-500 p-3 rounded-xl items-center"
                    >
                        <Text className="text-white font-semibold">Log Workout</Text>
                    </TouchableOpacity>
                </View>
            )}

            {dailyData.workouts.length === 0 ? (
                <Text className="text-gray-400 italic text-center py-4">No workouts today</Text>
            ) : (
                dailyData.workouts.map((workout) => (
                    <View key={workout.id} className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <View className="flex-row items-center gap-3">
                            <View className="bg-emerald-100 dark:bg-emerald-900/40 p-2 rounded-full">
                                <Ionicons name="barbell" size={16} color="#059669" />
                            </View>
                            <View>
                                <Text className="font-medium text-gray-800 dark:text-gray-200">{workout.type}</Text>
                                <Text className="text-xs text-gray-500 dark:text-gray-400">{workout.duration} mins</Text>
                            </View>
                        </View>
                        <Text className="font-semibold text-emerald-600">+{workout.calories} kcal</Text>
                    </View>
                ))
            )}
        </View>
    );
}
