import { useEffect, useState } from "react";

function ListTask() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(savedTasks);
    console.log("time updateed:",tasks);
  }, []);
  const save = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };
  const handleDelete = (id) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    save(newTasks);
  };
  const handleEdit = (id) =>{
    const title = prompt("Enter New Title");
    const description = prompt("Enter New Description");
    if (!title) return;
    const newTasks = tasks.map((t) =>
      t.id === id ? { ...t, title, description } : t
    );
    save(newTasks);
  };
   return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "1.5rem",
        fontWeight: "bolder",
        padding: "20px",
      }}
    >
      <h2>Task List</h2>
      {tasks.length === 0 && <p>No tasks available</p>}
      <ul style={{ listStyle: "none", padding: 0, width: "100%", maxWidth: 600 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
               }}
          >
            <p>ID: {t.id}</p>
            <strong>Title: {t.title}</strong>
            <p>Description: {t.description}</p>
            <button onClick={() => handleEdit(t.id)} style={{ marginRight: "10px" }}>
              Edit
            </button>
            <button onClick={() => handleDelete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
     );
}

export default ListTask;

