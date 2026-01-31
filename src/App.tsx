import Home from "./components/Home";
import { TaskProvider } from "./tasks/TaskContext";

function App() {
  return (
    <TaskProvider>
      <Home />
    </TaskProvider>
  );
}

export default App;
