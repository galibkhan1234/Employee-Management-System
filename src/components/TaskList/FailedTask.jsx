import React from "react";

const FailedTask = ({ data }) => {
  const tasks = data?.tasks || [];
  const failedTasks = tasks.filter(task => task.failed);

  const handleFailed = (task) => {
    alert(`Failed Task: ${task.description}`);
    // Later this will update status (localStorage / backend)
  };

  return (
    <div>
      {failedTasks.length > 0 ? (
        failedTasks.map((task, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center h-[220px] bg-red-100 border-2 border-dashed border-red-400 rounded-xl cursor-pointer hover:bg-red-200 transition mb-4 p-4"
          >
            {/* Task Title */}
            <p className="text-xl font-semibold text-red-700 mb-2">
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

            {/* Failed Button */}
            <button
              onClick={() => handleFailed(task)}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Task Failed
            </button>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No failed tasks found</p>
      )}
    </div>
  );
};

export default FailedTask;
