import { clipboard } from "electron";

let previousText = "";
let timer: ReturnType<typeof setInterval> | null = null;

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
    console.error("Clipboard monitoring error:", error);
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
