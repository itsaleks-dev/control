import { AppBootstrap } from "@/app/bootstrap";
import { AppRoutes } from "@/app/routes/AppRoutes";
import { ScrollManager } from "./routing";

export function App() {
  return (
    <AppBootstrap>
      <ScrollManager />
      <AppRoutes />
    </AppBootstrap>
  );
}

export default App;
