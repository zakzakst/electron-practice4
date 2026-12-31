import { ClipboardHistory } from '@/types/clipboardHistory';
import { Button } from './ui/button';
import { Copy, SquarePen, Trash } from 'lucide-react';

type Props = {
  histories: ClipboardHistory[];
  onClickHistory: (history: ClipboardHistory) => void;
  onClickEdit: (history: ClipboardHistory) => void;
  onClickDelete: (history: ClipboardHistory) => void;
};

export const HistoryList = ({
  histories,
  onClickHistory,
  onClickEdit,
  onClickDelete,
}: Props) => {
  if (!histories.length) {
    return <div>履歴データがありません</div>;
  }

  return (
    <div className="border">
      {histories.map((history) => (
        <div
          key={history}
          className="grid grid-cols-[1fr_max-content_max-content_max-content] gap-1 items-center px-2 py-1"
        >
          <p>{history}</p>
          <Button onClick={() => onClickHistory(history)}>
            <Copy className="w-4 h-4" />
          </Button>
          <Button onClick={() => onClickEdit(history)}>
            <SquarePen className="w-4 h-4" />
          </Button>
          <Button onClick={() => onClickDelete(history)}>
            <Trash className="w-4 h-4" />
          </Button>
        </div>
      ))}
    </div>
  );
};
