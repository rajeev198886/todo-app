import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  return (
    <div className="container">

      <div className="todo-card">

        <h1>📝 To-Do List</h1>

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button
            className="add-btn"
            onClick={addTask}
          >
            Add
          </button>

        </div>

        {tasks.length > 0 && (
          <button
            className="clear-btn"
            onClick={clearAllTasks}
          >
            Clear All Tasks
          </button>
        )}

        <ul>

          {tasks.map((item, index) => (

            <li key={index}>

              <span>
                {index + 1}. {item}
              </span>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteTask(index)
                }
              >
                Delete
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

export default App;