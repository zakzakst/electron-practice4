import { ipcMain } from 'electron';
// import { ipcSample } from './ipcSample';
import { ClipboardHistory } from '@/types/clipboardHistory';
import { getHistories, saveHistories } from './history';
import { writeClipboard } from './clipboard';
import { getClipboardHistory } from '../startClipboardMonitor';
import { getUserSettings, setUserSettings } from '../userSettings';
import type { UserSettings } from '@/types/userSettings';

export const ipcMainInit = () => {
  // ipcMain.handle('ipc-sample', ipcSample);

  ipcMain.handle('history:get', async () => {
    return await getHistories();
  });

  ipcMain.handle(
    'history:save',
    async (_event, histories: ClipboardHistory[]) => {
      return await saveHistories(histories);
    },
  );

  ipcMain.handle('clipboard:write', async (_event, text: string) => {
    return await writeClipboard(text);
  });

  ipcMain.handle('clipboard-history:get', async () => {
    return await getClipboardHistory();
  });

  ipcMain.handle('user-settings:get', async () => {
    return await getUserSettings();
  });

  ipcMain.handle(
    'user-settings:set',
    async (_event, settings: UserSettings) => {
      return await setUserSettings(settings);
    },
  );
};
