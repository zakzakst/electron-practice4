import { ipcMain } from 'electron';
// import { ipcSample } from './ipcSample';
import { ClipboardHistory } from '@/types/clipboardHistory';
import { getHistories, saveHistories } from './history';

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
};
