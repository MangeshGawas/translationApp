import "../src/styles/App.css";

function TranslationInput({ value, onChange }) {
  return (
    <div className="translation-input">
      <label>Enter Text</label>

      <textarea
        placeholder="Type something to translate..."
        rows={8}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="character-count">
        Characters: {value.length}
      </div>
    </div>
  );
}

export default TranslationInput;