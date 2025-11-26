import { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (payload: any) => void;
}

export default function AddCandidateModal({ isOpen, onClose, onAdd }: Props) {
  const [tab, setTab] = useState<'create' | 'select'>('create');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    onAdd({ name, phone, stage });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <div className="modal-header">
          <span>지원자 추가</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-tabs">
          <button
            className={tab === 'create' ? 'active' : ''}
            onClick={() => setTab('create')}
          >
            직접 입력
          </button>
          <button
            className={tab === 'select' ? 'active' : ''}
            onClick={() => setTab('select')}
          >
            불러오기
          </button>
        </div>

        {tab === 'create' && (
          <div className="modal-section">
            <input
              placeholder="이름"
              value={name}
              onChange={e => setName(e.target.value)}
              className="modal-input"
            />
            <input
              placeholder="연락처"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="modal-input"
            />
            <select
              className="modal-select"
              value={stage}
              onChange={e => setStage(e.target.value)}
            >
              <option value="">전형 선택</option>
              <option value="applied">지원</option>
              <option value="screen-call">스크린콜</option>
              <option value="coding-test">코딩테스트</option>
              <option value="first-interview">1차 인터뷰</option>
              <option value="second-interview">2차 인터뷰</option>
              <option value="final">최종 협의</option>
            </select>

            <button className="modal-submit" onClick={handleSubmit}>
              저장
            </button>
          </div>
        )}

        {tab === 'select' && (
          <div className="modal-section">
            <div className="empty-select">
              기존 지원자 목록 연결 예정
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
