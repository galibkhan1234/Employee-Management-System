import React from "react";

const CompleteTask = ({ data }) => {
  const tasks = data?.tasks || [];
  const completedTasks = tasks.filter(task => task.completed);

  const handleComplete = (task) => {
    alert(`Completed Task: ${task.description}`);
    // later we can update task state here
  };

  return (
    <div>
      {completedTasks.length > 0 ? (
        completedTasks.map((task, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center h-[220px] bg-green-100 border-2 border-dashed border-green-400 rounded-xl cursor-pointer hover:bg-green-200 transition mb-4 p-4"
          >
            {/* Task Title */}
            <p className="text-xl font-semibold text-green-700 mb-2">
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

            {/* Complete Button */}
            <button
              onClick={() => handleComplete(task)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Mark Completed
            </button>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No completed tasks available</p>
      )}
    </div>
  );
};

export default CompleteTask;
