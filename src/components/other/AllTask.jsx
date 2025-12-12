import { useState, useMemo } from "react";

const AllTask = ({ authData }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Collect all tasks from all employees
  const tasks = useMemo(() => {
    if (!authData?.employees) return [];
    return authData.employees.flatMap((emp) =>
      emp.tasks.map((task) => ({ ...task, employeeName: emp.name }))
    );
  }, [authData]);

  // UI badge colors for status
  const getStatusBadge = (task) => {
    if (task.completed) return "bg-green-600";
    if (task.failed) return "bg-red-600";
    if (task.active) return "bg-blue-600";
    if (task.new) return "bg-yellow-600 text-black";
    return "bg-gray-600";
  };

  // Search + Filter + Sort
  const visibleTasks = useMemo(() => {
    return tasks
      .filter((task) =>
        `${task.employeeName} ${task.description} ${task.categories}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .filter((task) => {
        if (filter === "All") return true;
        if (filter === "Active" && task.active) return true;
        if (filter === "Completed" && task.completed) return true;
        if (filter === "Failed" && task.failed) return true;
        if (filter === "New" && task.new) return true;
        return false;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date)); // latest first
  }, [tasks, search, filter]);

  return (
    <div className="bg-[#262626] p-6 rounded-md shadow-lg">
      <h2 className="text-2xl font-semibold mb-5">All Tasks</h2>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row justify-between gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by employee / description / category"
          className="w-full md:w-1/2 p-3 rounded bg-[#1C1C1C] outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full md:w-40 p-3 rounded bg-[#1C1C1C]"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>New</option>
          <option>Active</option>
          <option>Completed</option>
          <option>Failed</option>
        </select>
      </div>

      {/* Task list */}
      <div className="space-y-4">
        {visibleTasks.length === 0 ? (
          <p className="text-gray-400 text-center">No tasks found</p>
        ) : (
          visibleTasks.map((task, index) => (
            <div
              key={index}
              className="bg-[#1C1C1C] p-4 rounded-md flex flex-col md:flex-row justify-between gap-2 border border-[#3a3a3a]"
            >
              <div>
                <p className="text-gray-300 text-sm">{task.date}</p>
                <p className="text-lg font-semibold">{task.description}</p>
                <p className="text-gray-400 text-sm">{task.categories}</p>
                <p className="text-sm mt-1">
                  Assigned to:{" "}
                  <span className="text-blue-400 font-medium">
                    {task.employeeName}
                  </span>
                </p>
              </div>

              <span
                className={`h-fit px-4 py-2 text-sm rounded-md self-start md:self-center ${getStatusBadge(
                  task
                )}`}
              >
                {task.completed
                  ? "Completed"
                  : task.failed
                  ? "Failed"
                  : task.active
                  ? "Active"
                  : task.new
                  ? "New"
                  : "Unknown"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllTask;
