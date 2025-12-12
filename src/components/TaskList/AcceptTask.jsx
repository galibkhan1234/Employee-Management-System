import React from "react";

const AcceptTask = ({ data }) => {
  const tasks = data?.tasks || [];
  const activeTasks = tasks.filter(task => task.active);

  const handleAccept = (task) => {
    alert(`Task Accepted: ${task.description}`);
    // later we will change this to update status
  };

  return (
    <div>
      {activeTasks.length > 0 ? (
        activeTasks.map((task, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center h-[120px] bg-yellow-100 border-2 border-dashed border-yellow-500 rounded-xl cursor-pointer hover:bg-yellow-200 transition mb-2 p-2"
          >
            {/* Task Title */}
            <p className="text-xl font-semibold text-yellow-700 ">
              {task.description}
            </p>

            {/* Category */}
            <p className="text-md font-medium text-gray-600">
              Category: <span className="text-black">{task.categories}</span>
            </p>

            {/* Date */}
            <p className="text-sm font-medium text-gray-600 mb-2">
              Due: <span className="text-black">{task.date}</span>
            </p>

            {/* Accept Button */}
            <button
              onClick={() => handleAccept(task)}
              className="bg-yellow-600 text-white px-1 py-1 rounded-lg hover:bg-yellow-700"
            >
              Accept Task
            </button>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No active tasks available</p>
      )}
    </div>
  );
};

export default AcceptTask;
