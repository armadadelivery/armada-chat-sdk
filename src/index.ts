/**
 * Armada Chat SDK
 * A React Native chat SDK for Armada applications
 */

// Export hooks
export * from './hooks';

// Export utils
export * from './utils';
// Export components (excluding File type to avoid conflicts)
export { Chat, ChatWrapper, AudioAccessoryItem, AudioMessageItem, AudioWaveform, LiveAudioRecorder, SimpleAudioPlayer } from './components';

// Export types
export type { IMessage } from 'react-native-gifted-chat';
