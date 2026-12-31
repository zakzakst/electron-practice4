import { contextBridge, ipcRenderer } from 'electron';
import { ClipboardHistory } from './types/clipboardHistory';
import { ClipboardHistoryItem } from './main/startClipboardMonitor';
import type { UserSettings } from '@/types/userSettings';

contextBridge.exposeInMainWorld('ipc', {
  // ipcSample: () => {
  //   return ipcRenderer.invoke('ipc-sample');
  // },

  getHistories: () => ipcRenderer.invoke('history:get'),

  saveHistories: (histories: ClipboardHistory[]) =>
    ipcRenderer.invoke('history:save', histories),

  writeClipboard: (text: string) => ipcRenderer.invoke('clipboard:write', text),

  getClipboardHistory: () => ipcRenderer.invoke('clipboard-history:get'),

  onClipboardHistoryNew: (callback: (item: ClipboardHistoryItem) => void) => {
    const listener = (
      _event: Electron.IpcRendererEvent,
      item: ClipboardHistoryItem,
    ) => {
      callback(item);
    };

    ipcRenderer.on('clipboard-history:new', listener);

    // 購読解除用の関数
    return () => {
      ipcRenderer.removeListener('clipboard-history:new', listener);
    };
  },

  getUserSettings: () => ipcRenderer.invoke('user-settings:get'),

  setUserSettings: (settings: UserSettings) =>
    ipcRenderer.invoke('user-settings:set', settings),
});
