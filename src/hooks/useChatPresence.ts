import { useEffect, useState, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { firebase } from '@react-native-firebase/database';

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
export const useChatPresence = ({
    chatId,
    userId,
    enabled = true,
}: UseChatPresenceOptions): UseChatPresenceReturn => {
    const [isActive, setIsActive] = useState(false);
    const [otherUsersPresence, setOtherUsersPresence] = useState<Record<string, PresenceData>>({});
    const appStateRef = useRef<AppStateStatus>(AppState.currentState);
    const presenceRef = useRef<any>(null);

    // Initialize databaseRef
    const databaseRef = useCallback((path: string) => {
        return firebase
            .app()
            .database('https://armadanow-2b250-default-rtdb.firebaseio.com')
            .ref(path);
    }, []);

    // Update presence in Firebase
    const updatePresence = useCallback(
        (active: boolean) => {
            if (!enabled || !chatId || !userId) return;

            const presenceData = {
                isActive: active,
                lastSeen: Date.now(),
                userId,
            };

            databaseRef(`/chats/${chatId}/presence/${userId}`).set(presenceData);
            setIsActive(active);
        },
        [chatId, userId, enabled, databaseRef]
    );

    // Set presence manually
    const setPresence = useCallback(
        (active: boolean) => {
            updatePresence(active);
        },
        [updatePresence]
    );

    // Listen for other users' presence
    useEffect(() => {
        if (!enabled || !chatId) return;

        const presenceRef = databaseRef(`/chats/${chatId}/presence`);

        const onPresenceChange = presenceRef.on('value', (snapshot: any) => {
            const presenceData = snapshot.val() || {};

            // Filter out current user and format data
            const otherUsers: Record<string, PresenceData> = {};
            Object.entries(presenceData).forEach(([uid, data]: [string, any]) => {
                if (uid !== userId) {
                    otherUsers[uid] = {
                        ...data,
                        userId: uid,
                    };
                }
            });

            setOtherUsersPresence(otherUsers);
        });

        return () => {
            presenceRef.off('value', onPresenceChange);
        };
    }, [chatId, userId, enabled, databaseRef]);

    // Handle app state changes
    useEffect(() => {
        if (!enabled) return;

        const handleAppStateChange = (nextAppState: AppStateStatus) => {
            const previousAppState = appStateRef.current;
            appStateRef.current = nextAppState;

            // If app goes to background, mark as inactive
            if (previousAppState === 'active' && nextAppState === 'background') {
                updatePresence(false);
            }
            // If app comes back to foreground and we were previously active, mark as active
            else if (previousAppState === 'background' && nextAppState === 'active' && isActive) {
                updatePresence(true);
            }
        };

        const subscription = AppState.addEventListener('change', handleAppStateChange);

        return () => {
            subscription.remove();
        };
    }, [enabled, updatePresence, isActive]);

    // Cleanup presence on unmount
    useEffect(() => {
        return () => {
            if (enabled && chatId && userId) {
                databaseRef(`/chats/${chatId}/presence/${userId}`).set({
                    isActive: false,
                    lastSeen: Date.now(),
                    userId,
                });
            }
        };
    }, [chatId, userId, enabled, databaseRef]);

    return {
        isActive,
        otherUsersPresence,
        setPresence,
    };
};