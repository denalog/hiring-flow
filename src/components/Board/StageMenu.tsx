import React from "react";

type Props = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function StageMenu({ onEdit, onDelete }: Props) {
  return (
    <div className="stage-menu">
      <button className="stage-menu-item" onClick={onEdit}>
        전형명 변경
      </button>
      <button className="stage-menu-item delete" onClick={onDelete}>
        전형 삭제
      </button>
    </div>
  );
}
