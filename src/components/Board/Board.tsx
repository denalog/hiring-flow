import { useState } from "react";
import Column from "./Column";
import { candidates as initialData } from "../../mocks/candidates";
import { Candidate, Stage } from "../../types/candidate";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import BoardHeader from "../BoardHeader/BoardHeader";
import AddCandidateModal from "./AddCandidateModal";
import "../../styles/board.css";
import AddStageModal from "./AddStageModal";
import EditStageModal from "./EditStageModal";

export default function Board() {
  const [data, setData] = useState<Candidate[]>(initialData);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openAddStageModal, setOpenAddStageModal] = useState(false);
  const [editStageModalOpen, setEditStageModalOpen] = useState(false);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);
  const [editingStageTitle, setEditingStageTitle] = useState("");

  const [columns, setColumns] = useState([
    { id: "applied", title: "지원" },
    { id: "screen-call", title: "스크린콜" },
    { id: "coding-test", title: "코딩테스트" },
    { id: "first-interview", title: "1차 인터뷰" },
    { id: "second-interview", title: "2차 인터뷰" },
    { id: "final", title: "최종 협의" },
    { id: "hired", title: "입사 확정" },
  ]);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    setData((prev) =>
      prev.map((c) =>
        c.id === draggableId
          ? { ...c, stage: destination.droppableId as Stage }
          : c
      )
    );
  };

  const handleDeleteStage = (stageId: string) => {
    setColumns((prev) => prev.filter((col) => col.id !== stageId));
    setData((prev) => prev.filter((c) => c.stage !== stageId));
  };

  const handleStartEditStage = (id: string, title: string) => {
    setEditingStageId(id);
    setEditingStageTitle(title);
    setEditStageModalOpen(true);
  };

  const handleEditStage = (newTitle: string) => {
    if (!editingStageId) return;
    setColumns((prev) =>
      prev.map((col) =>
        col.id === editingStageId ? { ...col, title: newTitle } : col
      )
    );
    setEditStageModalOpen(false);
    setEditStageModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddCandidate = (payload: any) => {
    setData((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: payload.name,
        phone: payload.phone ?? "",
        stage: payload.stage,
        detailUrl: "https://interxlab.career.greetinghr.com/ko/interxlab",
      } as Candidate,
    ]);
    setOpenAddModal(false);
  };

  const handleAddStage = (title: string) => {
    const id = title.toLowerCase().replace(/ /g, "-");

    setColumns((prev) => [...prev, { id, title }]);
    setOpenAddStageModal(false);
  };

  return (
    <div className="board-page">
      <BoardHeader totalCount={data.length} />

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {columns.map((col) => (
            <Column
              key={col.id}
              id={col.id}
              title={col.title}
              candidates={data.filter((c) => c.stage === col.id)}
              onDelete={handleDelete}
              onOpenAddModal={() => setOpenAddModal(true)}
              onDeleteStage={handleDeleteStage}
              onStartEditStage={handleStartEditStage}
            />
          ))}
        </div>
      </DragDropContext>

      <AddCandidateModal
        isOpen={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onAdd={handleAddCandidate}
      />

      <AddStageModal
        isOpen={openAddStageModal}
        onClose={() => setOpenAddStageModal(false)}
        onSubmit={handleAddStage}
      />
      <EditStageModal
        isOpen={editStageModalOpen}
        initialTitle={editingStageTitle}
        onClose={() => setEditStageModalOpen(false)}
        onSubmit={handleEditStage}
      />
    </div>
  );
}
