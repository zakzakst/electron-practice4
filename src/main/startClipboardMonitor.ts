import { app, clipboard, BrowserWindow } from 'electron';
import fs from 'node:fs/promises';
import path from 'node:path';

export type ClipboardHistoryItem = {
  id: string;
  text: string;
  createdAt: string;
};

const historyPath = path.join(
  app.getPath('userData'),
  'clipboard-history.json',
);

const MAX_HISTORY = 100;

let previousText = '';
let timer: ReturnType<typeof setInterval> | null = null;

export const getClipboardHistory = async (): Promise<
  ClipboardHistoryItem[]
> => {
  try {
    const data = await fs.readFile(historyPath, 'utf-8');
    return JSON.parse(data) as ClipboardHistoryItem[];
  } catch {
    return [];
  }
};

const saveClipboardHistory = async (
  history: ClipboardHistoryItem[],
): Promise<void> => {
  await fs.writeFile(historyPath, JSON.stringify(history, null, 2), 'utf-8');
};

const addClipboardHistory = async (text: string): Promise<void> => {
  const history = await getClipboardHistory();

  const item: ClipboardHistoryItem = {
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
  };

  const updatedHistory = [item, ...history].slice(0, MAX_HISTORY);

  await saveClipboardHistory(updatedHistory);

  // Rendererに新しい履歴を通知
  for (const window of BrowserWindow.getAllWindows()) {
    if (!window.isDestroyed()) {
      window.webContents.send('clipboard-history:new', item);
    }
  }
};

const checkClipboard = async (): Promise<void> => {
  try {
    const currentText = await clipboard.readText();

    // 空文字列や前回と同じ内容は無視
    if (!currentText || currentText === previousText) {
      return;
    }

    previousText = currentText;

    await addClipboardHistory(currentText);
  } catch (error) {
    console.error('Clipboard monitoring error:', error);
  }
};

export const startClipboardMonitor = async () => {
  if (timer) return;

  // 起動時点の内容は履歴に追加しない
  previousText = await clipboard.readText();

  timer = setInterval(() => {
    void checkClipboard();
  }, 500);
};

export const stopClipboardMonitor = (): void => {
  if (!timer) return;

  clearInterval(timer);
  timer = null;
};
