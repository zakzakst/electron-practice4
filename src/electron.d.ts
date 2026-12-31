import { ClipboardHistory } from './types/clipboardHistory';
import { ClipboardHistoryItem } from './main/startClipboardMonitor';
import type { UserSettings } from '@/types/userSettings';

declare global {
  interface Window {
    ipc: {
      // ipcSample: () => Promise<string>;
      getHistories: () => Promise<ClipboardHistory[]>;
      saveHistories: (histories: ClipboardHistory[]) => Promise<void>;
      writeClipboard: (text: string) => Promise<void>;
      getClipboardHistory: () => Promise<ClipboardHistoryItem[]>;
      onClipboardHistoryNew: (
        callback: (item: ClipboardHistoryItem) => void,
      ) => () => void;
      getUserSettings: () => Promise<UserSettings>;
      setUserSettings: (settings: UserSettings) => Promise<void>;
    };
  }
}

export {};
