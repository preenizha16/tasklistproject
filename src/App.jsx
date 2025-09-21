
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/addtask" style={{ marginRight: "15px" }}>Add Task ||</Link>
          <Link to="/listtask">List Task</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Navigate to="/listtask" replace />} />
          <Route path="/addtask" element={<AddTask />} />
          <Route path="/listtask" element={<ListTask />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
