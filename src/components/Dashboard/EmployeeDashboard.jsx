import Header from '../other/Header'
import CardList from '../TaskList/CardList';
import TaskList from '../other/TaskList';

const EmployeeDashboard = ({ Data, onLogout }) => {
  return (
    <div className="min-h-screen w-full p-4 md:p-10 bg-[#1C1C1C] text-white">

      {/* Header with Logout */}
      <Header Data={Data} onLogout={onLogout} />

      <div className="mt-8">
        <TaskList Data={Data} />
      </div>



    </div>
  );
};

export default EmployeeDashboard;
