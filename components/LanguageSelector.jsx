import "../src/styles/App.css";

const languages = [
    { code: "auto", name: "🌐 Auto Detect" },
    { code: "en", name: "🇺🇸 English" },
    { code: "hi", name: "🇮🇳 Hindi" },
    { code: "mr", name: "🇮🇳 Marathi" },
    { code: "fr", name: "🇫🇷 French" },
    { code: "de", name: "🇩🇪 German" },
    { code: "es", name: "🇪🇸 Spanish" },
    { code: "it", name: "🇮🇹 Italian" },
    { code: "pt", name: "🇵🇹 Portuguese" },
    { code: "ru", name: "🇷🇺 Russian" },
    { code: "zh", name: "🇨🇳 Chinese" },
    { code: "ja", name: "🇯🇵 Japanese" },
    { code: "ko", name: "🇰🇷 Korean" },
    { code: "ar", name: "🇸🇦 Arabic" },
    { code: "tr", name: "🇹🇷 Turkish" },
    { code: "nl", name: "🇳🇱 Dutch" },
    { code: "pl", name: "🇵🇱 Polish" },
  ];
  
  function LanguageSelector({ label, value, onChange }) {
    return (
      <div className="language-selector">
        <label>{label}</label>
  
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {languages.map((language) => (
            <option
              key={language.code}
              value={language.code}
            >
              {language.name}
            </option>
          ))}
        </select>
      </div>
    );
  }
  
  export default LanguageSelector;