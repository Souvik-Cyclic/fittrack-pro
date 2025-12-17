import { useColorScheme } from 'nativewind';
import React from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFitness } from '../context/FitnessContext';
import { LinearGradient } from 'expo-linear-gradient';

export default function ReportScreen() {
    const { colorScheme } = useColorScheme();
    const { history, dailyData } = useFitness();
    
    const allData = [...history, dailyData]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-7);

    const labels = allData.length > 0 ? allData.map(d => d.date.slice(5)) : ["Today"]; // MM-DD
    const calorieData = allData.length > 0 ? allData.map(d => d.caloriesConsumed) : [0];
    const waterData = allData.length > 0 ? allData.map(d => d.waterIntake) : [0];

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
      <ScrollView className="px-4 pb-4 pt-10">
        <Text className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Weekly Report</Text>

        <View className="mb-8">
            <LinearGradient
                colors={['#818cf8', '#6366f1']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="rounded-2xl p-4 mb-6"
            >
                <Text className="text-white font-medium text-sm">
                    Showing your progress for the last {allData.length} active day(s).
                </Text>
            </LinearGradient>

            <Text className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 pl-2">Calorie Trends</Text>
            <View className="bg-white dark:bg-gray-900 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 items-center overflow-hidden">
                <LineChart
                    data={{
                    labels: labels,
                    datasets: [
                        {
                        data: calorieData
                        }
                    ]
                    }}
                    width={Dimensions.get("window").width - 64}
                    height={220}
                    yAxisLabel=""
                    yAxisSuffix=" kcal"
                    yAxisInterval={1}
                    chartConfig={{
                    backgroundColor: "transparent",
                    backgroundGradientFrom: colorScheme === 'dark' ? "#111827" : "#ffffff",
                    backgroundGradientTo: colorScheme === 'dark' ? "#111827" : "#ffffff",
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
                    labelColor: (opacity = 1) => colorScheme === 'dark' ? `rgba(229, 231, 235, ${opacity})` : `rgba(55, 65, 81, ${opacity})`,
                    style: {
                        borderRadius: 16
                    },
                    propsForDots: {
                        r: "5",
                        strokeWidth: "2",
                        stroke: "#6366f1"
                    }
                    }}
                    bezier
                    style={{
                        marginVertical: 8,
                        borderRadius: 16
                    }}
                />
            </View>
        </View>

        <View className="mb-20">
            <Text className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 pl-2">Hydration Trends</Text>
            <View className="bg-white dark:bg-gray-900 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 items-center overflow-hidden">
                <LineChart
                    data={{
                    labels: labels,
                    datasets: [
                        {
                        data: waterData
                        }
                    ]
                    }}
                    width={Dimensions.get("window").width - 64}
                    height={220}
                    yAxisLabel=""
                    yAxisSuffix=" ml"
                    chartConfig={{
                    backgroundColor: "transparent",
                    backgroundGradientFrom: colorScheme === 'dark' ? "#111827" : "#ffffff",
                    backgroundGradientTo: colorScheme === 'dark' ? "#111827" : "#ffffff",
                    decimalPlaces: 0, 
                    color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
                    labelColor: (opacity = 1) => colorScheme === 'dark' ? `rgba(229, 231, 235, ${opacity})` : `rgba(55, 65, 81, ${opacity})`,
                    style: {
                        borderRadius: 16
                    },
                    propsForDots: {
                        r: "5",
                        strokeWidth: "2",
                        stroke: "#0ea5e9"
                    }
                    }}
                    bezier
                    style={{
                        marginVertical: 8,
                        borderRadius: 16
                    }}
                />
            </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
