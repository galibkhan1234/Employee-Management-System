import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/login";
  import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AuthContext from "./context/auth-context";

const App = () => {
  const { userData, user, loggedUser, login, logout } = useContext(AuthContext);

  const handleLogout = () => {
    try { localStorage.removeItem("loggedInUser"); } catch (e) {}
    logout();
  };

  return (
    <>
      {/* LOGIN PAGE */}
      {!user && <Login onLogin={login} />}

      {/* ADMIN DASHBOARD */}
      {user === "admin" && (
        <AdminDashboard onLogout={handleLogout} />
      )}

      {/* EMPLOYEE DASHBOARD */}
      {user === "employee" && (
        <EmployeeDashboard
          Data={loggedUser}
        />
      )}
    </>
  );
};

export default App;
