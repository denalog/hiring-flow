import { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import Card from "./Card";
import StageMenu from "./StageMenu";
import { Candidate } from "../../types/candidate";

type Props = {
  id: string;
  title: string;
  candidates: Candidate[];
  onDelete: (id: string) => void;
  onOpenAddModal: (stageId: string) => void;
  onDeleteStage: (stageId: string) => void;
  onStartEditStage: (id: string, title: string) => void;  
};

export default function Column({
  id,
  title,
  candidates,
  onDelete,
  onOpenAddModal,
  onDeleteStage,
  onStartEditStage,
}: Props) {
  const isHired = id === "hired";
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen(prev => !prev);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="column">
      <div className="column-header">
        <span className="column-title">{title}</span>

        {!isHired && (
          <div className="column-actions" style={{ position: "relative" }}>
            <button className="column-btn" onClick={() => onOpenAddModal(id)}>
              +
            </button>
            <button className="column-btn" onClick={toggleMenu}>⋯</button>

            {menuOpen && (
              <div
                className="stage-menu-wrapper"
                style={{
                  position: "absolute",
                  top: "28px",
                  right: 0,
                  zIndex: 20,
                }}
              >
                <StageMenu
                  onEdit={() => {
                    onStartEditStage(id, title);     // Board로 전달
                    closeMenu();
                  }}
                  onDelete={() => {
                    onDeleteStage(id);
                    closeMenu();
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <Droppable droppableId={id}>
        {(provided) => (
          <div
            className="column-body"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {candidates.length === 0 ? (
              <div className="column-empty">
                <span>지원자 없음</span>
                {!isHired && (
                  <button
                    className="empty-add-btn"
                    onClick={() => onOpenAddModal(id)}
                  >
                    +
                  </button>
                )}
              </div>
            ) : (
              candidates.map((c, index) => (
                <Card
                  key={c.id}
                  candidate={c}
                  index={index}
                  onDelete={onDelete}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
