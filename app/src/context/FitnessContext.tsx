import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { DailyData, FitnessContextType, Meal, UserGoals, UserProfile, Workout } from '../types';
import { refreshNotifications, registerForPushNotificationsAsync } from '../utils/notifications';
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage';

const defaultGoals: UserGoals = {
  waterGoal: 2000,
  calorieGoal: 2000,
  waterReminderInterval: 60,
  workoutReminderTime: undefined,
};

const defaultDailyData: DailyData = {
  date: new Date().toISOString().split('T')[0],
  waterIntake: 0,
  caloriesConsumed: 0,
  caloriesBurned: 0,
  workouts: [],
  meals: [],
};

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dailyData, setDailyData] = useState<DailyData>(defaultDailyData);
  const [history, setHistory] = useState<DailyData[]>([]);
  const [userGoals, setUserGoals] = useState<UserGoals>(defaultGoals);
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
    registerForPushNotificationsAsync();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveData(STORAGE_KEYS.DAILY_DATA, dailyData);
    }
  }, [dailyData, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      saveData('history', history);
    }
  }, [history, isLoading]);

  useEffect(() => {
    if (!isLoading && userProfile) {
      saveData('user_profile', userProfile);
    }
  }, [userProfile, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      saveData(STORAGE_KEYS.USER_GOALS, userGoals);
      refreshNotifications(userGoals.waterReminderInterval, userGoals.workoutReminderTime);
    }
  }, [userGoals, isLoading]);

  const loadInitialData = async () => {
    try {
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Data load timeout")), 5000)
      );

      const loadPromise = async () => {
         const savedGoals = await loadData<UserGoals>(STORAGE_KEYS.USER_GOALS);
         const savedDaily = await loadData<DailyData>(STORAGE_KEYS.DAILY_DATA);
         const savedHistory = await loadData<DailyData[]>('history');
         const savedProfile = await loadData<UserProfile>('user_profile');
         
         if (savedGoals) setUserGoals(savedGoals);
         if (savedProfile) setUserProfileState(savedProfile);
         if (savedHistory) setHistory(savedHistory);
         
         const today = new Date().toISOString().split('T')[0];
         if (savedDaily && savedDaily.date === today) {
           setDailyData(savedDaily);
         } else if (savedDaily && savedDaily.date !== today) {
           setHistory(prev => [...prev, savedDaily]);
           setDailyData({ ...defaultDailyData, date: today });
         } else {
           setDailyData({ ...defaultDailyData, date: today });
         }
      };

      await Promise.race([loadPromise(), timeoutPromise]);
      
    } catch (e) {
      console.error("Failed to load data or timeout", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
     const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
        if (nextAppState === 'active') {
            const today = new Date().toISOString().split('T')[0];
            setDailyData(current => {
                if (current.date !== today) {
                    setHistory(prev => [...prev, current]);
                    return { ...defaultDailyData, date: today };
                }
                return current;
            });
        }
     });

     return () => {
         subscription.remove();
     }
  }, []);

  const addWater = (amount: number) => {
    setDailyData(prev => ({ ...prev, waterIntake: prev.waterIntake + amount }));
  };

  const addMeal = (meal: Omit<Meal, 'id' | 'timestamp'>) => {
    const newMeal: Meal = {
      ...meal,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    setDailyData(prev => ({
      ...prev,
      meals: [...prev.meals, newMeal],
      caloriesConsumed: prev.caloriesConsumed + meal.calories,
    }));
  };

  const addWorkout = (workout: Omit<Workout, 'id'>) => {
    const newWorkout: Workout = {
      ...workout,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    setDailyData(prev => ({
      ...prev,
      workouts: [...prev.workouts, newWorkout],
      caloriesBurned: prev.caloriesBurned + workout.calories,
    }));
  };

  const updateGoals = (goals: Partial<UserGoals>) => {
    setUserGoals(prev => ({ ...prev, ...goals }));
  };

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
  };

  const resetDay = async () => {
    const today = new Date().toISOString().split('T')[0];
    setHistory(prev => [...prev, dailyData]);
    setDailyData({ ...defaultDailyData, date: today });
  };

  const clearAllData = async () => {
      try {
          await AsyncStorage.clear(); 
          
          setDailyData(defaultDailyData);
          setHistory([]);
          setUserGoals(defaultGoals);
          setUserProfileState(null);
      } catch(e) {
          console.error("Error clearing data", e);
      }
  };

  return (
    <FitnessContext.Provider
      value={{
        dailyData,
        history,
        userGoals,
        isLoading,
        addWater,
        addMeal,
        addWorkout,
        updateGoals,
        userProfile,
        setUserProfile,
        resetDay,
        clearAllData,
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (!context) {
    throw new Error('useFitness must be used within a FitnessProvider');
  }
  return context;
};
