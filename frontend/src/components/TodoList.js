import React from "react";

const TodoList = ({ tasks, onTaskUpdated, onTaskDeleted }) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No tasks added yet</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className={`task ${task.status === "Completed" ? "completed" : ""}`}
          >
            <div className="task-details">
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p>Due: {task.dueDate}</p>
              <p className={`priority-${task.priority.toLowerCase()}`}>
                Priority: {task.priority}
              </p>
              <p>Status: {task.status}</p>
            </div>
            <div>
              {task.status !== "Completed" && (
                <button onClick={() => onTaskUpdated({ ...task, status: "Completed" })}>
                  Mark Completed
                </button>
              )}
              <button onClick={() => onTaskDeleted(task.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoList;
