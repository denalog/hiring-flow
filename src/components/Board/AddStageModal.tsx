import { useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
};

export default function AddStageModal({ isOpen, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSubmit(title.trim());
  };

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <div className="modal-header">
          <span>단계 추가</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <input
          className="modal-input"
          placeholder="전형 이름"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className="modal-submit" onClick={handleSubmit}>
          추가
        </button>
      </div>
    </div>
  );
}
