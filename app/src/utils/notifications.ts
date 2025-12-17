import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
        priority: Notifications.AndroidNotificationPriority.MAX,
    }),
});

export async function registerForPushNotificationsAsync() {
    let token;

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF231F7C',
        });
    }

    if (Device.isDevice) {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        if (finalStatus !== 'granted') {
            alert('Failed to get push token for push notification!');
            return;
        }
    } else {
        alert('Must use physical device for Push Notifications');
    }

    return token;
}

export async function cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function scheduleWaterReminder(intervalMinutes: number) {
    if (intervalMinutes <= 0) return;

    await Notifications.scheduleNotificationAsync({
        content: {
            title: "💧 Time to Hydrate!",
            body: "Keep up with your water intake goals.",
            sound: true,
        },
        trigger: {
            seconds: intervalMinutes * 60,
            repeats: true,
        } as any,
    });
}

export async function scheduleWorkoutReminder(timeString: string) {
    if (!timeString) return;

    const [hours, minutes] = timeString.split(':').map(Number);
    if (isNaN(hours) || isNaN(minutes)) return;

    await Notifications.scheduleNotificationAsync({
        content: {
            title: "🏋️ Workout Time!",
            body: "It's time to crush your daily workout goals.",
            sound: true,
        },
        trigger: {
            hour: hours,
            minute: minutes,
            repeats: true,
        } as any,
    });
}

export async function refreshNotifications(waterInterval?: number, workoutTime?: string) {
    await cancelAllNotifications();

    if (waterInterval && waterInterval > 0) {
        await scheduleWaterReminder(waterInterval);
    }

    if (workoutTime) {
        await scheduleWorkoutReminder(workoutTime);
    }
}
