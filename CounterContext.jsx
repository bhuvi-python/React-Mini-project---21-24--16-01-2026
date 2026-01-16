import { createContext, useState } from "react";

export const CounterContext = createContext();

export function CounterProvider({ children }) {
  const [count, setCount] = useState(0);
  const inc = () => setCount((c) => c + 1);

  return (
    <CounterContext.Provider value={{ count, inc }}>
      {children}
    </CounterContext.Provider>
  );
}