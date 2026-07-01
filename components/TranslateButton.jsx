import "../src/styles/App.css";

function TranslateButton({ onClick }) {
    return (
      <button
        className="translate-btn"
        onClick={onClick}
      >
        🌍 Translate
      </button>
    );
  }
  
  export default TranslateButton;