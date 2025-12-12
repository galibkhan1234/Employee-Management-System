import Header from '../other/Header';
import CreateTask from '../other/CreateTask';
import AllTask from '../other/AllTask';
import { useState, useEffect } from "react";

const AdminDashboard = ({ onLogout }) => {

  const [authData, setAuthData] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("employees"));
    setAuthData({ employees: data });
  }, []);

  return (
    <div className="min-h-screen w-full p-4 md:p-10 bg-[#1C1C1C] text-white">

      <Header onLogout={onLogout} Data={{ name: "Admin" }} />

      <div className="mt-8">
        <CreateTask authData={authData} setAuthData={setAuthData} />
      </div>

      <div className="mt-8">
        <AllTask authData={authData} />
      </div>

    </div>
  );
};

export default AdminDashboard;
