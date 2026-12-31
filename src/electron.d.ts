import { ClipboardHistory } from './types/clipboardHistory';

export {};

declare global {
  interface Window {
    ipc: {
      // ipcSample: () => Promise<string>;
      getHistories: () => Promise<ClipboardHistory[]>;
      saveHistories: (histories: ClipboardHistory[]) => Promise<void>;
      writeClipboard: (text: string) => Promise<void>;
    };
  }
}
