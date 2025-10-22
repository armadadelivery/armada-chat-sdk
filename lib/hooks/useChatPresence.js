"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useChatPresence = void 0;
const react_1 = require("react");
const react_native_1 = require("react-native");
const database_1 = require("@react-native-firebase/database");
/**
 * Hook to manage chat presence (screen visibility) for a specific chat.
 * Tracks when users are actively viewing the chat screen and provides
 * real-time presence data for other users in the chat.
 *
 * @param options - Configuration options
 * @returns Presence state and controls
 */
const useChatPresence = ({ chatId, userId, enabled = true, }) => {
    const [isActive, setIsActive] = (0, react_1.useState)(false);
    const [otherUsersPresence, setOtherUsersPresence] = (0, react_1.useState)({});
    const appStateRef = (0, react_1.useRef)(react_native_1.AppState.currentState);
    const presenceRef = (0, react_1.useRef)(null);
    // Initialize databaseRef
    const databaseRef = (0, react_1.useCallback)((path) => {
        return database_1.firebase
            .app()
            .database('https://armadanow-2b250-default-rtdb.firebaseio.com')
            .ref(path);
    }, []);
    // Update presence in Firebase
    const updatePresence = (0, react_1.useCallback)((active) => {
        if (!enabled || !chatId || !userId)
            return;
        const presenceData = {
            isActive: active,
            lastSeen: Date.now(),
            userId,
        };
        databaseRef(`/chats/${chatId}/presence/${userId}`).set(presenceData);
        setIsActive(active);
    }, [chatId, userId, enabled, databaseRef]);
    // Set presence manually
    const setPresence = (0, react_1.useCallback)((active) => {
        updatePresence(active);
    }, [updatePresence]);
    // Listen for other users' presence
    (0, react_1.useEffect)(() => {
        if (!enabled || !chatId)
            return;
        const presenceRef = databaseRef(`/chats/${chatId}/presence`);
        const onPresenceChange = presenceRef.on('value', (snapshot) => {
            const presenceData = snapshot.val() || {};
            // Filter out current user and format data
            const otherUsers = {};
            Object.entries(presenceData).forEach(([uid, data]) => {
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
    (0, react_1.useEffect)(() => {
        if (!enabled)
            return;
        const handleAppStateChange = (nextAppState) => {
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
        const subscription = react_native_1.AppState.addEventListener('change', handleAppStateChange);
        return () => {
            subscription.remove();
        };
    }, [enabled, updatePresence, isActive]);
    // Cleanup presence on unmount
    (0, react_1.useEffect)(() => {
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
exports.useChatPresence = useChatPresence;
