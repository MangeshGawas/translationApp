import { useState } from "react";
import Navbar from "../components/Navbar";
import LanguageSelector from "../components/LanguageSelector";
import TranslationInput from "../components/TranslationInput";
import TranslationOutput from "../components/TranslationOutput";
import TranslateButton from "../components/TranslateButton";
import History from "../components/History";
import ThemeToggle from "../components/ThemeToggle";
import Loader from "../components/Loader";
import VoiceButton from "../components/VoiceButton";

import { translateText } from "./services/translateApi";

import "./styles/App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");

  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("fr");

  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]);

  const translate = async () => {
    if (!inputText.trim()) return;

    try {
      setLoading(true);

      const result = await translateText(
        inputText,
        sourceLanguage,
        targetLanguage
      );

      setTranslatedText(result);

      setHistory((prev) => [
        {
          input: inputText,
          output: result,
        },
        ...prev,
      ]);
    } catch (error) {
      console.error(error);
      alert("Translation Failed");
    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);

    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const clearAll = () => {
    setInputText("");
    setTranslatedText("");
  };

  return (
    <div className="app">

      <Navbar />

      <ThemeToggle />

      <div className="translator-container">

        <LanguageSelector
          label="Source Language"
          value={sourceLanguage}
          onChange={setSourceLanguage}
        />

        <TranslationInput
          value={inputText}
          onChange={setInputText}
        />

        <VoiceButton
          setText={setInputText}
        />

        <button
          className="swap-btn"
          onClick={swapLanguages}
        >
          ⇅ Swap Languages
        </button>

        <LanguageSelector
          label="Target Language"
          value={targetLanguage}
          onChange={setTargetLanguage}
        />

        <TranslateButton
          onClick={translate}
        />

        {loading && <Loader />}

        <TranslationOutput
          text={translatedText}
          clear={clearAll}
        />

        <History
          history={history}
        />

      </div>

    </div>
  );
}

export default App;