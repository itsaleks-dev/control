import { AppBootstrap } from "@/app/bootstrap";
import { AppRouter } from "@/app/routes/AppRouter";

export function App() {
  return (
    <AppBootstrap>
      <AppRouter />
    </AppBootstrap>
  );
}

export default App;
