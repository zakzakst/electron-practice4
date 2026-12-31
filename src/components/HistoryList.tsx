import { ClipboardHistory } from "@/types/clipboardHistory";
import { Button } from "./ui/button";

type Props = {
  histories: ClipboardHistory[];
  onClickHistory: (history: ClipboardHistory) => void;
  onClickEdit: (history: ClipboardHistory) => void;
};

export const HistoryList = ({
  histories,
  onClickHistory,
  onClickEdit,
}: Props) => {
  if (!histories.length) {
    return <div>履歴データがありません</div>;
  }

  return (
    <div>
      {histories.map((history) => (
        <div>
          <p>{history}</p>
          <div>
            <Button onClick={() => onClickHistory(history)}>
              クリップボードにコピー
            </Button>
            <Button onClick={() => onClickEdit(history)}>編集</Button>
          </div>
        </div>
      ))}
    </div>
  );
};
