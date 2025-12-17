import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFitness } from '../context/FitnessContext';
import { UserProfile } from '../types';

export default function EditProfileScreen() {
    const router = useRouter();
    const { userProfile, setUserProfile, updateGoals } = useFitness();
    
    const [name, setName] = useState(userProfile?.name || '');
    const [age, setAge] = useState(userProfile?.age?.toString() || '');
    const [weight, setWeight] = useState(userProfile?.weight?.toString() || '');
    const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>(userProfile?.gender || '');
    const [waterReminderInterval, setWaterReminderInterval] = useState(useFitness().userGoals.waterReminderInterval?.toString() || '60');
    const [workoutReminderTime, setWorkoutReminderTime] = useState(useFitness().userGoals.workoutReminderTime || '');

    const handleSave = () => {
        if (!name || !age || !weight || !gender) {
            Alert.alert("Missing Info", "Please fill in all fields to save.");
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
            waterReminderInterval: parseInt(waterReminderInterval) || 60,
            workoutReminderTime: workoutReminderTime || undefined
        });
        Alert.alert('Success', 'Profile updated!', [
            { text: 'OK', onPress: () => router.back() }
        ]);
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-black">
            <ScrollView className="p-6">
                <Text className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 mt-4">Edit Profile</Text>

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
                                    className={`flex-1 p-4 rounded-xl border ${
                                        gender === g 
                                        ? 'bg-indigo-50 border-indigo-500 dark:bg-indigo-950 dark:border-indigo-400' 
                                        : 'bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-800'
                                    }`}
                                >
                                    <Text className={`text-center capitalize font-semibold ${
                                        gender === g 
                                        ? 'text-indigo-600 dark:text-indigo-400' 
                                        : 'text-gray-500 dark:text-gray-400'
                                    }`}>
                                        {g}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Reminders</Text>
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
                    onPress={handleSave}
                    className="mt-12 bg-indigo-600 p-5 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                    <Text className="text-white text-center font-bold text-xl">Save Changes</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    onPress={() => router.back()}
                    className="mt-4 p-4 rounded-xl"
                >
                    <Text className="text-gray-500 dark:text-gray-400 text-center font-semibold text-lg">Cancel</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}
