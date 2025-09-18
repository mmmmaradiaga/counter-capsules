import { Button } from "@/components/ui/button";
import { ThemeProvider } from "./providers/theme-provider/ThemeProvider";
import { Header } from "./components/header/Header";
import { Countdown } from "./components/countdown/CountdownItem";
import { useState } from "react";

function App() {
  // Just track number of countdowns
  const [count, setCount] = useState(0);

  const handleAddCountdown = () => {
    setCount(prev => prev + 1);
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Header />

      <main className="flex min-h-svh flex-col items-center justify-center">
        <Button onClick={handleAddCountdown}>Add Countdown</Button>
        <div className="flex flex-col gap-2 w-full items-center mt-4">
          {Array.from({ length: count }).map((_, index) => (
            <Countdown key={index} duration={300} />
          ))}
        </div>
      </main>
    </ThemeProvider>
  );
}

export default App;
