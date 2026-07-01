import "../src/styles/App.css";

function History({ history }) {
    if (history.length === 0) {
      return (
        <div className="history">
          <h2>Translation History</h2>
  
          <p>No translations yet.</p>
        </div>
      );
    }
  
    return (
      <div className="history">
        <h2>Translation History</h2>
  
        {history.map((item, index) => (
          <div
            key={index}
            className="history-card"
          >
            <p>
              <strong>Input:</strong>
            </p>
  
            <p>{item.input}</p>
  
            <p>
              <strong>Output:</strong>
            </p>
  
            <p>{item.output}</p>
          </div>
        ))}
      </div>
    );
  }
  
  export default History;