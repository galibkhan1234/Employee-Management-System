import React, { useState } from "react";

const CreateTask = ({ authData, setAuthData }) => {
  const employees = authData?.employees || [];

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [status, setStatus] = useState("New");
  const [category, setCategory] = useState("");
  

  const submithandler = (e) => {
    e.preventDefault();
    if (!taskTitle || !taskDescription || !assignedTo || !category) return;
    const newTask = {
      title: taskTitle,
      description: taskDescription,
      dueDate,
      categories: category,
      new: status === "New",
      active: status === "Active",
      completed: status === "Completed",
      failed: status === "Failed",
      date: new Date().toISOString().split("T")[0],
    };

    const updatedEmployees = employees.map((emp) =>
      emp.id === Number(assignedTo) 
    ? { ...emp, tasks: [...emp.tasks, newTask] } : emp
    );

    setAuthData({ employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    // Reset form
    setTaskTitle("");
    setTaskDescription("");
    setDueDate("");
    setAssignedTo("");
    setStatus("New");
    setCategory("");
  };

  return (
    <div className="p-10 bg-[#1c1c1c] mt-8 rounded-xl shadow-lg">
      <form className="w-full flex flex-col md:flex-row gap-10" onSubmit={submithandler}>
        {/* Left Column */}
        <div className="md:w-1/2 flex flex-col gap-5">
          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="bg-[#2a2a2a] text-gray-200 py-2 px-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-[#2a2a2a] text-gray-200 py-2 px-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Assign To</label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="bg-[#2a2a2a] text-gray-200 py-2 px-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Category</label>
            <input
              type="text"
              placeholder="Enter task category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#2a2a2a] text-gray-200 py-2 px-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-[#2a2a2a] text-gray-200 py-2 px-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="New">New</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

        </div>

        {/* Right Column */}
        <div className="md:w-1/2 flex flex-col gap-5">
          <label className="text-sm text-gray-300 mb-1">Task Description</label>
          <textarea
            placeholder="Enter task description"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="bg-[#2a2a2a] text-gray-200 p-3 rounded-lg h-64  resize-none outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
