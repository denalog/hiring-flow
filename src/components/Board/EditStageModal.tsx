import { useState } from "react";

type Props = {
  isOpen: boolean;
  initialTitle: string;
  onClose: () => void;
  onSubmit: (newTitle: string) => void;
};

export default function EditStageModal({
  isOpen,
  initialTitle,
  onClose,
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initialTitle);

  if (!isOpen) return null;

  const handleSave = () => {
    onSubmit(title);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <div className="modal-header">
          <span>전형명 변경</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <input
          className="modal-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="전형명 입력"
        />

        <button className="modal-submit" onClick={handleSave}>
          저장
        </button>
      </div>
    </div>
  );
}
