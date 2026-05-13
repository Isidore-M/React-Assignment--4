import { useState } from 'react';
import './App.css'; // This connects your CSS!

function App() {
  const [view, setView] = useState('list');
  const [polls, setPolls] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptions, setNewOptions] = useState(["", "", "", ""]);

  const handleSavePoll = () => {
    if (!newQuestion || newOptions.some(opt => !opt)) return alert("Please fill in all options!");
    const newPoll = {
      id: Date.now(),
      question: newQuestion,
      options: newOptions.map(name => ({ name, votes: 0 }))
    };
    setPolls([newPoll, ...polls]);
    setView('list');
    setNewQuestion("");
    setNewOptions(["", "", "", ""]);
  };

  const handleVote = (pollId, optionIndex) => {
    setPolls(polls.map(poll => {
      if (poll.id === pollId) {
        const updatedOptions = [...poll.options];
        updatedOptions[optionIndex].votes += 1;
        return { ...poll, options: updatedOptions };
      }
      return poll;
    }));
  };

  return (
    <div className="container">
      <nav className="nav">
        <h1 className="logo">PollQuick</h1>
        <button 
          onClick={() => setView(view === 'list' ? 'create' : 'list')}
          className={view === 'list' ? 'btn-primary' : 'btn-secondary'}
        >
          {view === 'list' ? 'Create A Poll' : 'Cancel'}
        </button>
      </nav>

      {view === 'create' && (
        <div className="card">
          <h2 style={{ color: '#171717'}}>New Poll</h2>
          <p style={{ color: '#86868b', marginBottom: '24px' }}>What would you like to ask?</p>
          <input 
            className="input-field"
            placeholder="Your question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
          />
          <div className="options-grid">
            {newOptions.map((opt, i) => (
              <input 
                key={i}
                className="input-small"
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => {
                  const copy = [...newOptions];
                  copy[i] = e.target.value;
                  setNewOptions(copy);
                }}
              />
            ))}
          </div>
          <button onClick={handleSavePoll} className="btn-action">Publish Poll</button>
        </div>
      )}

      {view === 'list' && (
        <div className="poll-list">
          {polls.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', color: '#bdbdbd' }}>
              <p>No polls available yet.</p>
            </div>
          ) : (
            polls.map(poll => (
              <div key={poll.id} className="card">
                <h2 className="poll-question">{poll.question}</h2>
                {poll.options.map((opt, i) => {
                  const total = poll.options.reduce((sum, o) => sum + o.votes, 0);
                  const percent = total === 0 ? 0 : ((opt.votes / total) * 100).toFixed(0);
                  return (
                    <div key={i} style={{ marginBottom: '18px' }}>
                      <button onClick={() => handleVote(poll.id, i)} className="vote-btn">
                        {opt.name}
                      </button>
                      <div className="stat-box">
                        <div className="bar-container">
                          <div className="bar" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="percent-text">{percent}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;