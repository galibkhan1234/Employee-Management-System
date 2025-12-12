import NewTask from "../TaskList/NewTask";
import CompleteTask from "../TaskList/CompleteTask";
import AcceptTask from "../TaskList/AcceptTask";
import FailedTask from "../TaskList/FailedTask";
import { motion } from "framer-motion";

const TaskList = ({ Data }) => {
  if (!Data) return null;

  const tasks = Data.tasks || [];
  const newTasks = tasks.filter(t => t.new).length;
  const activeTasks = tasks.filter(t => t.active).length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const failedTasks = tasks.filter(t => t.failed).length;

  return (
    <div className="flex mt-10 justify-between gap-5 flex-wrap">
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        className="bg-blue-400 rounded-xl py-6 px-8 flex-1 min-w-[40%]"
      >
        <h2 className="text-2xl font-semibold">{newTasks}</h2>
        <h3 className="text-3xl font-medium">New Tasks</h3>
        <div className="mt-2 overflow-auto max-h-64">
          <NewTask data={Data} />
        </div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        className="bg-green-400 rounded-xl py-6 px-8 flex-1 min-w-[40%]"
      >
        <h2 className="text-2xl font-semibold">{completedTasks}</h2>
        <h3 className="text-3xl font-medium">Completed Tasks</h3>
        <div className="mt-2 overflow-auto max-h-64">
          <CompleteTask data={Data} />
        </div>
      </motion.div>

      <motion.div

        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        className="bg-yellow-400 rounded-xl py-6 px-8 flex-1 min-w-[40%]"
      >
        <h2 className="text-2xl font-semibold">{activeTasks}</h2>
        <h3 className="text-3xl font-medium">Active Tasks</h3>
        <div className="mt-2 overflow-auto max-h-64">
          <AcceptTask data={Data} />
        </div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        className="bg-orange-400 rounded-xl py-6 px-8 flex-1 min-w-[40%]"
      >
        <h2 className="text-2xl font-semibold">{failedTasks}</h2>
        <h3 className="text-3xl font-medium">Failed Tasks</h3>
        <div className="mt-2 overflow-auto max-h-64">
          <FailedTask data={Data} />
        </div>
      </motion.div>
    </div>
  );
};

export default TaskList;
