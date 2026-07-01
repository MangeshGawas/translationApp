import "../src/styles/App.css";

function TranslationOutput({ text, clear }) {
    const copyText = async () => {
      if (!text) return;
  
      try {
        await navigator.clipboard.writeText(text);
        alert("Copied to clipboard");
      } catch (error) {
        console.error(error);
      }
    };
  
    const speakText = () => {
      if (!text) return;
  
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = "en-US";
  
      window.speechSynthesis.speak(speech);
    };
  
    return (
      <div className="translation-output">
        <label>Translated Text</label>
  
        <textarea
          rows={8}
          value={text}
          readOnly
        />
  
        <div className="output-buttons">
          <button onClick={copyText}>
            📋 Copy
          </button>
  
          <button onClick={speakText}>
            🔊 Speak
          </button>
  
          <button onClick={clear}>
            🗑 Clear
          </button>
        </div>
      </div>
    );
  }
  
  export default TranslationOutput;