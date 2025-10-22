import { firebase } from '@react-native-firebase/database';

/**
 * Check if a user is currently active in a specific chat
 * @param chatId - The chat ID to check
 * @param userId - The user ID to check presence for
 * @returns Promise<boolean> - true if user is active, false otherwise
 */
export const checkUserPresence = async (chatId: string, userId: string): Promise<boolean> => {
    try {
        const databaseRef = firebase
            .app()
            .database('https://armadanow-2b250-default-rtdb.firebaseio.com')
            .ref(`/chats/${chatId}/presence/${userId}`);

        const snapshot = await databaseRef.once('value');
        const presenceData = snapshot.val();

        if (!presenceData) {
            return false;
        }

        // Check if user is active and presence data is recent (within last 5 minutes)
        const isActive = presenceData.isActive === true;
        const lastSeen = presenceData.lastSeen;
        const fiveMinutesAgo = Date.now() - (5 * 60 * 1000);

        return isActive && lastSeen > fiveMinutesAgo;
    } catch (error) {
        // In case of error, assume user is not present to avoid missing notifications
        console.warn('Error checking user presence:', error);
        return false;
    }
};

/**
 * Get presence data for all users in a chat
 * @param chatId - The chat ID to get presence data for
 * @returns Promise<Record<string, {isActive: boolean, lastSeen: number}>> - presence data for all users
 */
export const getChatPresenceData = async (chatId: string): Promise<Record<string, { isActive: boolean, lastSeen: number, userId: string }>> => {
    try {
        const databaseRef = firebase
            .app()
            .database('https://armadanow-2b250-default-rtdb.firebaseio.com')
            .ref(`/chats/${chatId}/presence`);

        const snapshot = await databaseRef.once('value');
        const presenceData = snapshot.val() || {};

        const result: Record<string, { isActive: boolean, lastSeen: number, userId: string }> = {};

        Object.entries(presenceData).forEach(([userId, data]: [string, any]) => {
            result[userId] = {
                isActive: data.isActive || false,
                lastSeen: data.lastSeen || 0,
                userId,
            };
        });

        return result;
    } catch (error) {
        console.warn('Error getting chat presence data:', error);
        return {};
    }
};