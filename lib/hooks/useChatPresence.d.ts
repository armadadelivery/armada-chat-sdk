interface PresenceData {
    isActive: boolean;
    lastSeen: number;
    userId: string;
}
interface UseChatPresenceOptions {
    chatId: string;
    userId: string;
    enabled?: boolean;
}
interface UseChatPresenceReturn {
    isActive: boolean;
    otherUsersPresence: Record<string, PresenceData>;
    setPresence: (active: boolean) => void;
}
/**
 * Hook to manage chat presence (screen visibility) for a specific chat.
 * Tracks when users are actively viewing the chat screen and provides
 * real-time presence data for other users in the chat.
 *
 * @param options - Configuration options
 * @returns Presence state and controls
 */
export declare const useChatPresence: ({ chatId, userId, enabled, }: UseChatPresenceOptions) => UseChatPresenceReturn;
export {};
