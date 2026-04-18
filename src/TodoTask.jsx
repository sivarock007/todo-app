import React, { useState } from "react";

const TodoTask = () => {
  const [tasks, setTasks] = useState([]);
  const [inputtask, setInputtask] = useState("");

  const [totalcount, setTotalcount] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [pending, setPending] = useState(0);

  const addTask = () => {
    if (inputtask.trim() === "") return;

    const newTask = {
      id: Date.now(),
      taskname: inputtask,
      isCompleted: false,
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);

    setTotalcount(updatedTasks.length);
    setPending(updatedTasks.length - completed);

    setInputtask("");
  };

  const completedTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id && !task.isCompleted) {
        setCompleted((prev) => prev + 1);
        setPending((prev) => prev - 1);
        return { ...task, isCompleted: true };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find((t) => t.id === id);

    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);
    setTotalcount(updatedTasks.length);

    if (taskToDelete?.isCompleted) {
      setCompleted((prev) => prev - 1);
    } else {
      setPending((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex flex-col items-center justify-center p-6">
      
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 w-full max-w-2xl border border-white/30">
        
        <h1 className="text-4xl font-extrabold text-center mb-6 text-gray-800 tracking-tight">
          ✨ Todo App
        </h1>

        {/* Stats */}
        <div className="flex justify-between mb-6 text-sm font-semibold bg-gray-100 px-4 py-2 rounded-lg shadow-inner">
          <p>Total: {totalcount}</p>
          <p className="text-green-600">Completed: {completed}</p>
          <p className="text-red-500">Pending: {pending}</p>
        </div>

        {/* Input */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={inputtask}
            onChange={(e) => setInputtask(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent shadow-sm"
          />
          <button
            onClick={addTask}
            className="bg-purple-500 text-white px-5 py-2 rounded-xl hover:bg-purple-600 transition shadow-md hover:shadow-lg"
          >
            Add
          </button>
        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse overflow-hidden rounded-xl">
          <thead>
            <tr className="bg-gradient-to-r from-purple-400 to-indigo-400 text-white">
              <th className="p-3">#</th>
              <th className="p-3">Task</th>
              <th className="p-3">Status</th>
              <th className="p-3">Delete</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-6 text-gray-500">
                  No tasks yet
                </td>
              </tr>
            ) : (
              tasks.map((task, index) => (
                <tr
                  key={task.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-medium">{index + 1}</td>

                  <td
                    className={`p-3 ${
                      task.isCompleted
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {task.taskname}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => completedTask(task.id)}
                      disabled={task.isCompleted}
                      className={`px-4 py-1 rounded-lg text-sm font-medium transition ${
                        task.isCompleted
                          ? "bg-gray-400 cursor-not-allowed text-white"
                          : "bg-green-500 hover:bg-green-600 text-white shadow-sm"
                      }`}
                    >
                      {task.isCompleted ? "Done" : "Complete"}
                    </button>
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg shadow-sm hover:shadow-md transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodoTask;