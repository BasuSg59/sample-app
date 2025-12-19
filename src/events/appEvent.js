import { getAnalytics, logEvent } from '@react-native-firebase/analytics';

export const customAppEvent = async (eventName, eventParams = {}) => {
    try {
        await logEvent(getAnalytics(), eventName, eventParams);
        console.log(`Event logged: ${eventName}`, eventParams);
    } catch (error) {
        console.error(`Error logging event: ${eventName}`, error);
    }
}