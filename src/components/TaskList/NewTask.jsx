import React from "react";

const NewTask = ({ data }) => {
  const tasks = data?.tasks || [];
  const newTasks = tasks.filter(task => task.new); // filter tasks marked as new

  const handleCreate = (task) => {
    alert(`Creating New Task: ${task.description}`);
    // later we can update task state or call an API here
  };

  return (
    <div>
      {newTasks.length > 0 ? (
        newTasks.map((task, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center h-[220px] bg-blue-100 border-2 border-dashed border-blue-400 rounded-xl cursor-pointer hover:bg-blue-200 transition mb-4 p-4"
          >
            {/* Task Title */}
            <p className="text-xl font-semibold text-blue-700 mb-2">
              {task.description}
            </p>

            {/* Category */}
            <p className="text-md font-medium text-gray-600">
              Category: <span className="text-black">{task.categories}</span>
            </p>

            {/* Date */}
            <p className="text-sm font-medium text-gray-600 mb-4">
              Due: <span className="text-black">{task.date}</span>
            </p>

            {/* Create Button */}
            <button
              onClick={() => handleCreate(task)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Accept Task
            </button>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No new tasks available</p>
      )}
    </div>
  );
};

export default NewTask;
