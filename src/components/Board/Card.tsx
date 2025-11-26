import { Candidate } from '../../types/candidate';
import { Draggable } from '@hello-pangea/dnd';

interface Props {
  candidate: Candidate;
  index: number;
  onDelete: (id: string) => void;
}

export default function Card({ candidate, index, onDelete }: Props) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(candidate.id);
  };

  const openDetail = () => {
    window.open(candidate.detailUrl, '_blank');
  };

  return (
    <Draggable draggableId={candidate.id} index={index}>
      {provided => (
        <div
          className="card"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={openDetail}
        >
          <span>{candidate.name}</span>
          <button className="delete-btn" onClick={handleDelete}>×</button>
        </div>
      )}
    </Draggable>
  );
}
