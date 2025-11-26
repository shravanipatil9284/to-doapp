import React, { useEffect, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import { getTasks } from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    };
    fetchTasks();
  }, []);

  const handleTaskAdded = (task) => setTasks([...tasks, task]);
  const handleTaskUpdated = (updatedTask) =>
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  const handleTaskDeleted = (id) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <div style={{ padding: "20px" }}>
      <h1>To-Do List App</h1>
      <AddTodo onTaskAdded={handleTaskAdded} />
      <TodoList
        tasks={tasks}
        onTaskUpdated={handleTaskUpdated}
        onTaskDeleted={handleTaskDeleted}
      />
    </div>
  );
}

export default App;
