import "../src/styles/App.css";

function VoiceButton({ setText }) {

    const startRecording = () => {
  
      if (!("webkitSpeechRecognition" in window)) {
        alert("Speech Recognition is not supported in your browser.");
        return;
      }
  
      const recognition = new window.webkitSpeechRecognition();
  
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;
  
      recognition.start();
  
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setText(transcript);
      };
  
      recognition.onerror = (event) => {
        console.log(event.error);
      };
    };
  
    return (
      <button
        className="voice-btn"
        onClick={startRecording}
      >
        🎤 Speak
      </button>
    );
  }
  
  export default VoiceButton;