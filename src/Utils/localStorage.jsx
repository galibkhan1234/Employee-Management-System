
  export const employees = [
  {
    id: 1,
    name: "Farhan Ali",
    email: "ali@example.com",
    password: "pass123",
    tasks: [
      {
        description: "Fix login page issue",
        categories: "Development",
        active: true,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-20"
      },
      {
        description: "Update UI components",
        categories: "Frontend",
        active: true,
        new: false,
        completed: false,
        failed: false,
        date: "2025-11-18"
      },
      {
        description: "Write documentation for module",
        categories: "Documentation",
        active: false,
        new: false,
        completed: true,
        failed: false,
        date: "2025-11-10"
      }
    ]
  },

  {
    id: 2,
    name: "Sarah Khan",
    email: "sarah@example.com",
    password: "pass234",
    tasks: [
      {
        description: "Test API endpoints",
        categories: "Testing",
        active: true,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-19"
      },
      {
        description: "Optimize database queries",
        categories: "Backend",
        active: false,
        new: false,
        completed: true,
        failed: false,
        date: "2025-11-05"
      },
      {
        description: "Prepare release notes",
        categories: "Documentation",
        active: false,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-17"
      }
    ]
  },

  {
    id: 3,
    name: "Rohit Sharma",
    email: "rohit@example.com",
    password: "pass345",
    tasks: [
      {
        description: "Design homepage layout",
        categories: "Design",
        active: true,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-16"
      },
      {
        description: "Fix mobile responsiveness",
        categories: "Frontend",
        active: false,
        new: false,
        completed: true,
        failed: false,
        date: "2025-11-11"
      },
      {
        description: "Improve loading performance",
        categories: "Optimization",
        active: true,
        new: false,
        completed: false,
        failed: true,
        date: "2025-11-14"
      }
    ]
  },

  {
    id: 4,
    name: "Amit Verma",
    email: "amit@example.com",
    password: "pass456",
    tasks: [
      {
        description: "QA testing for new module",
        categories: "Testing",
        active: true,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-20"
      },
      {
        description: "Bug reporting",
        categories: "QA",
        active: false,
        new: false,
        completed: true,
        failed: false,
        date: "2025-11-08"
      },
      {
        description: "Verify bug fixes",
        categories: "QA",
        active: true,
        new: false,
        completed: false,
        failed: false,
        date: "2025-11-15"
      }
    ]
  },

  {
    id: 5,
    name: "Galib Khan",
    email: "kh@n.com",
    password: "123",
    tasks: [
      {
        description: "Monitor employee activities",
        categories: "Admin",
        active: true,
        new: false,
        completed: false,
        failed: false,
        date: "2025-11-12"
      },
      {
        description: "Approve project changes",
        categories: "Admin",
        active: false,
        new: false,
        completed: true,
        failed: false,
        date: "2025-11-02"
      },
      {
        description: "Review task status",
        categories: "Management",
        active: true,
        new: true,
        completed: false,
        failed: false,
        date: "2025-11-20"
      }
    ]
  }
];

 export const admin = [{
  id: 1,
  name: "Admin User",
  email: "admin@me.com",
  password: "admin123",

}];

 // Save any key/value to localStorage
export const setLocalStorageItem = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
};

// Get any key/value from localStorage
export const getLocalStorageItem = () => {
  const employees= JSON.parse(localStorage.getItem("employees"));
  const admin= JSON.parse(localStorage.getItem("admin"));

  console.log(employees,admin);
  return { employees, admin };

};
