import axios from "axios";
const API_URL = "https://libretranslate.com/translate"

export const translateText = async(text, source, target)=>{
    try{
        const response = await axios.post(
            API_URL,
            {
                q: text,
                source,
                target,
                format: "text",
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
        )
        return response.data.translateText
    }
    catch(error){
        console.error("Translation Error:", error);

        throw new Error("Unable to translate text.");
    }
}