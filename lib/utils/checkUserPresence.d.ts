/**
 * Check if a user is currently active in a specific chat
 * @param chatId - The chat ID to check
 * @param userId - The user ID to check presence for
 * @returns Promise<boolean> - true if user is active, false otherwise
 */
export declare const checkUserPresence: (chatId: string, userId: string) => Promise<boolean>;
/**
 * Get presence data for all users in a chat
 * @param chatId - The chat ID to get presence data for
 * @returns Promise<Record<string, {isActive: boolean, lastSeen: number}>> - presence data for all users
 */
export declare const getChatPresenceData: (chatId: string) => Promise<Record<string, {
    isActive: boolean;
    lastSeen: number;
    userId: string;
}>>;
