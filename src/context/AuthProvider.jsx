import { useEffect, useState } from "react";
import AuthContext from "./auth-context";
import { getLocalStorageItem, setLocalStorageItem } from "../Utils/localStorage";

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [user, setUser] = useState(null); 
  const [loggedUser, setLoggedUser] = useState(null); 

  useEffect(() => {
    // 1️⃣ Ensure localStorage has initial correct data
    const storedEmployees = localStorage.getItem("employees");
    const storedAdmin = localStorage.getItem("admin");

    // ❗ FIXED LOGIC: If ANY of them is missing, initialize fresh
    if (!storedEmployees || !storedAdmin) {
      setLocalStorageItem();
    }

    // 2️⃣ Always pull fresh updated data
    const { employees, admin } = getLocalStorageItem();
    const adminObj = Array.isArray(admin) ? admin[0] : admin;

    setUserData({ employees, admin: adminObj });

    // 3️⃣ Restore last logged-in user
    const saved = localStorage.getItem("loggedInUser");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (parsed?.role === "admin") {
          setUser("admin");
          setLoggedUser(adminObj);
        }

        if (parsed?.role === "employee") {
          const emp = employees.find((e) => e.id === parsed.id);
          setUser("employee");
          setLoggedUser(emp);
        }
      } catch {}
    }
  }, []);

  // 4️⃣ LOGIN FUNCTION
  const login = (email, password) => {
    console.log("🔐 Login attempt:", email);

    // ALWAYS read newest data
    const { employees, admin } = getLocalStorageItem();
    const adminObj = Array.isArray(admin) ? admin[0] : admin;

    // ✔ EMPLOYEE LOGIN FIRST
    const employee = employees?.find(
      (emp) => emp.email === email && emp.password === password
    );

    if (employee) {
      const role = "employee";
      setUser(role);
      setLoggedUser(employee);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role, id: employee.id })
      );

      return role;
    }

    // ✔ ADMIN LOGIN
    if (adminObj && adminObj.email === email && adminObj.password === password) {
      const role = "admin";
      setUser(role);
      setLoggedUser(adminObj);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role, id: adminObj.id })
      );

      return role;
    }

    return null; // invalid
  };

  // 5️⃣ LOGOUT
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setLoggedUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ userData, user, loggedUser, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
