import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFitness } from '../context/FitnessContext';
import { UserProfile } from '../types';

export default function OnboardingScreen() {
    const router = useRouter();
    const { setUserProfile, updateGoals } = useFitness();
    
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [weight, setWeight] = useState('');
    const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>('');
    const [calorieGoal, setCalorieGoal] = useState('');
    const [waterGoal, setWaterGoal] = useState('');
    const [waterReminderInterval, setWaterReminderInterval] = useState('60');
    const [workoutReminderTime, setWorkoutReminderTime] = useState('');

    const handleSubmit = () => {
        if (!name || !age || !weight || !gender || !calorieGoal || !waterGoal) {
            Alert.alert("Missing Info", "Please fill in all fields to continue.");
            return;
        }

        const cal = parseFloat(calorieGoal);
        const water = parseFloat(waterGoal);

        if (!Number.isInteger(cal) || cal <= 0) {
             Alert.alert("Invalid Input", "Calorie goal must be a positive integer.");
             return;
        }

        if (!Number.isInteger(water) || water <= 0) {
            Alert.alert("Invalid Input", "Water goal must be a positive integer.");
            return;
        }

        const profile: UserProfile = {
            name,
            age: parseInt(age),
            weight: parseFloat(weight),
            gender: gender as 'male' | 'female' | 'other'
        };

        setUserProfile(profile);
        updateGoals({ 
            calorieGoal: cal, 
            waterGoal: water,
            waterReminderInterval: parseInt(waterReminderInterval) || 60,
            workoutReminderTime: workoutReminderTime || undefined
        });
        
        router.replace('/(tabs)');
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-black">
            <ScrollView className="p-6">
                <View className="mt-10 mb-8">
                    <Text className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Welcome!</Text>
                    <Text className="text-lg text-gray-500 dark:text-gray-400">Let's get to know you better to personalize your fitness journey.</Text>
                </View>

                <View className="gap-6">
                    <View>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Name</Text>
                        <TextInput 
                            value={name}
                            onChangeText={setName}
                            placeholder="Your Name"
                            placeholderTextColor="#9ca3af"
                            className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                        />
                    </View>

                    <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Age</Text>
                            <TextInput 
                                value={age}
                                onChangeText={setAge}
                                placeholder="Age"
                                placeholderTextColor="#9ca3af"
                                keyboardType="number-pad"
                                className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Weight (kg)</Text>
                            <TextInput 
                                value={weight}
                                onChangeText={setWeight}
                                placeholder="Weight"
                                placeholderTextColor="#9ca3af"
                                keyboardType="decimal-pad"
                                className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                            />
                        </View>
                    </View>

                    <View>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Gender</Text>
                        <View className="flex-row gap-4">
                            {['male', 'female', 'other'].map((g) => (
                                <TouchableOpacity 
                                    key={g}
                                    onPress={() => setGender(g as any)}
                                    className={`flex-1 p-4 rounded-xl border ${gender === g ? 'bg-indigo-50 border-indigo-500 dark:bg-indigo-950 dark:border-indigo-400' : 'bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-800'}`}
                                >
                                    <Text className={`text-center capitalize font-semibold ${gender === g ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                        {g}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Daily Goals</Text>
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-xs text-gray-500 dark:text-gray-400 mb-1">Calories (kcal)</Text>
                                <TextInput 
                                    value={calorieGoal}
                                    onChangeText={setCalorieGoal}
                                    placeholder="2000"
                                    placeholderTextColor="#9ca3af"
                                    keyboardType="number-pad"
                                    className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                                />
                            </View>
                            <View className="flex-1">
                                <Text className="text-xs text-gray-500 dark:text-gray-400 mb-1">Water (ml)</Text>
                                <TextInput 
                                    value={waterGoal}
                                    onChangeText={setWaterGoal}
                                    placeholder="2000"
                                    placeholderTextColor="#9ca3af"
                                    keyboardType="number-pad"
                                    className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                                />
                            </View>
                        </View>
                    </View>

                    <View>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Reminders (Optional)</Text>
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-xs text-gray-500 dark:text-gray-400 mb-1">Water Interval (min)</Text>
                                <TextInput 
                                    value={waterReminderInterval}
                                    onChangeText={setWaterReminderInterval}
                                    placeholder="60"
                                    placeholderTextColor="#9ca3af"
                                    keyboardType="number-pad"
                                    className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                                />
                            </View>
                            <View className="flex-1">
                                <Text className="text-xs text-gray-500 dark:text-gray-400 mb-1">Workout Time (HH:MM)</Text>
                                <TextInput 
                                    value={workoutReminderTime}
                                    onChangeText={setWorkoutReminderTime}
                                    placeholder="07:00"
                                    placeholderTextColor="#9ca3af"
                                    className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl text-lg text-gray-900 dark:text-white"
                                />
                            </View>
                        </View>
                    </View>
                </View>

                <TouchableOpacity 
                    onPress={handleSubmit}
                    className="mt-12 bg-indigo-600 p-5 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none mb-10"
                >
                    <Text className="text-white text-center font-bold text-xl">Get Started</Text>
                </TouchableOpacity>

                <View className="flex-row items-center justify-center mt-4 pb-8">
                    <Text className="text-gray-500 dark:text-gray-400 font-medium mr-2">Made by Souvik</Text>
                    <Ionicons name="heart" size={16} color="#ef4444" />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
