import fs from 'node:fs/promises';
import path from 'node:path';
import { app } from 'electron';

import { ClipboardHistory } from '@/types/clipboardHistory';

const historyPath = path.join(app.getPath('userData'), 'histories.json');

// 設定を読み込む
export const getHistories = async (): Promise<ClipboardHistory[]> => {
  try {
    const data = await fs.readFile(historyPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    // ファイルが存在しない場合は空の配列を返す
    return ['test'];
  }
};

// 設定を保存する
export const saveHistories = async (
  histories: ClipboardHistory[],
): Promise<void> => {
  await fs.writeFile(historyPath, JSON.stringify(histories, null, 2), 'utf-8');
};
