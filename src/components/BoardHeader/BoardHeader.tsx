type Props = {
    totalCount: number;
  };
  
  export default function BoardHeader({ totalCount }: Props) {
    return (
      <div className="board-header">
        <div className="board-header-left">
          <div className="board-title">Hiring Flow</div>
          <div className="board-subtitle">지원자 {totalCount}명</div>
        </div>
        <div className="board-header-right">
          <select className="board-select">
            <option>평가 대상</option>
          </select>
          <input
            className="board-search"
            placeholder="이름, 이메일, 전화번호로 검색"
          />
        </div>
      </div>
    );
  }
  