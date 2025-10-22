"use strict";
/**
 * Armada Chat SDK
 * A React Native chat SDK for Armada applications
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleAudioPlayer = exports.LiveAudioRecorder = exports.AudioWaveform = exports.AudioMessageItem = exports.AudioAccessoryItem = exports.ChatWrapper = exports.Chat = void 0;
// Export hooks
__exportStar(require("./hooks"), exports);
// Export utils
__exportStar(require("./utils"), exports);
// Export components (excluding File type to avoid conflicts)
var components_1 = require("./components");
Object.defineProperty(exports, "Chat", { enumerable: true, get: function () { return components_1.Chat; } });
Object.defineProperty(exports, "ChatWrapper", { enumerable: true, get: function () { return components_1.ChatWrapper; } });
Object.defineProperty(exports, "AudioAccessoryItem", { enumerable: true, get: function () { return components_1.AudioAccessoryItem; } });
Object.defineProperty(exports, "AudioMessageItem", { enumerable: true, get: function () { return components_1.AudioMessageItem; } });
Object.defineProperty(exports, "AudioWaveform", { enumerable: true, get: function () { return components_1.AudioWaveform; } });
Object.defineProperty(exports, "LiveAudioRecorder", { enumerable: true, get: function () { return components_1.LiveAudioRecorder; } });
Object.defineProperty(exports, "SimpleAudioPlayer", { enumerable: true, get: function () { return components_1.SimpleAudioPlayer; } });
