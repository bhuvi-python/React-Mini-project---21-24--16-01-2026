import { createContext, useState } from "react";
export const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");

  const texts = {
    en: "Hello! Welcome",
    fr: "Bonjour! Bienvenue"
  };

  return (
    <LangContext.Provider value={{ lang, setLang, texts }}>
      {children}
    </LangContext.Provider>
  );
}