import { ClipboardHistory } from "@/types/clipboardHistory";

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
        <div>{history}</div>
      ))}
    </div>
  );
};
