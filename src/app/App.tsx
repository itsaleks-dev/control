import { ThemeProvider } from "@/app/providers/ThemeProvider/ThemeProvider";
import { GlobalStyles } from "@/shared/styles/GlobalStyles";

export function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
    </ThemeProvider>
  );
}

export default App;
