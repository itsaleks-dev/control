import { AppBootstrap } from "@/app/bootstrap";
import { AppRouter } from "@/app/routes/AppRouter";
import { ScrollManager } from "./routing";

export function App() {
  return (
    <AppBootstrap>
      <ScrollManager />
      <AppRouter />
    </AppBootstrap>
  );
}

export default App;
