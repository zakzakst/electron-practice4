import { contextBridge, ipcRenderer } from 'electron';
import { ClipboardHistory } from './types/clipboardHistory';

contextBridge.exposeInMainWorld('ipc', {
  // ipcSample: () => {
  //   return ipcRenderer.invoke('ipc-sample');
  // },

  getHistories: () => ipcRenderer.invoke('history:get'),

  saveHistories: (histories: ClipboardHistory[]) =>
    ipcRenderer.invoke('history:save', histories),

  writeClipboard: (text: string) => ipcRenderer.invoke('clipboard:write', text),
});
