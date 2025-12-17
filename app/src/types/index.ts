export interface Workout {
    id: string;
    type: string;
    duration: number;
    calories: number;
    timestamp?: number;
}

export interface Meal {
    id: string;
    food: string;
    calories: number;
    timestamp: number;
}

export interface UserGoals {
    waterGoal: number;
    calorieGoal: number;
    waterReminderInterval?: number;
    workoutReminderTime?: string;
}

export interface DailyData {
    date: string;
    waterIntake: number;
    caloriesConsumed: number;
    caloriesBurned: number;
    workouts: Workout[];
    meals: Meal[];
}

export interface UserProfile {
    name: string;
    age: number;
    weight: number;
    gender: 'male' | 'female' | 'other';
}

export interface FitnessContextType {
    dailyData: DailyData;
    history: DailyData[];
    userGoals: UserGoals;
    userProfile: UserProfile | null;
    isLoading: boolean;
    addWater: (amount: number) => void;
    addMeal: (meal: Omit<Meal, 'id' | 'timestamp'>) => void;
    addWorkout: (workout: Omit<Workout, 'id'>) => void;
    updateGoals: (goals: Partial<UserGoals>) => void;
    setUserProfile: (profile: UserProfile) => void;
    resetDay: () => Promise<void>;
    clearAllData: () => Promise<void>;
}
