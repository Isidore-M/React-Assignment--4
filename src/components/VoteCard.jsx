const VoteCard = ({ name, count, onVote, isWinner }) => {
  return (
    <div className={`card ${isWinner ? 'winner' : ''}`}>
      {isWinner && <div style={{ fontSize: '20px' }}>👑 Champion</div>}
      <h3>{name}</h3>
      <p>Score: <strong>{count}</strong></p>
      <button onClick={onVote}>+1 Vote</button>
      
      <style>{`
        .card {
          border: 2px solid #61dafb;
          border-radius: 12px;
          padding: 20px;
          margin: 10px;
          width: 150px;
          transition: all 0.3s ease;
        }
        .winner {
          border-color: #f1c40f;
          background-color: #fef9e7;
          transform: scale(1.1);
          box-shadow: 0 10px 20px rgba(241, 196, 15, 0.3);
        }
        button {
          background-color: #61dafb;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default VoteCard;