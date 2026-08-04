const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Homepage",
        taskDescription: "Create UI design for homepage",
        taskDate: "2026-05-18",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Navbar Design",
        taskDescription: "Create responsive navbar",
        taskDate: "2026-05-19",
        category: "UI"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Logo Update",
        taskDescription: "Update company logo",
        taskDate: "2026-05-17",
        category: "Branding"
      }
    ]
  },

  {
    id: 2,
    firstName: "Vivaan",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Login Page",
        taskDescription: "Build login page UI",
        taskDate: "2026-05-19",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Signup Form",
        taskDescription: "Create signup validation",
        taskDate: "2026-05-18",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with API",
        taskDate: "2026-05-17",
        category: "Backend"
      }
    ]
  },

  {
    id: 3,
    firstName: "Ananya",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Footer",
        taskDescription: "Design responsive footer",
        taskDate: "2026-05-22",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Landing Page",
        taskDescription: "Build landing page section",
        taskDate: "2026-05-21",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Banner Design",
        taskDescription: "Create promotional banner",
        taskDate: "2026-05-20",
        category: "Graphics"
      }
    ]
  },

  {
    id: 4,
    firstName: "Ishaan",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Admin Panel",
        taskDescription: "Create admin dashboard",
        taskDate: "2026-05-21",
        category: "Admin"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "User Management",
        taskDescription: "Add user CRUD operations",
        taskDate: "2026-05-19",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Database Setup",
        taskDescription: "Configure MongoDB database",
        taskDate: "2026-05-18",
        category: "Database"
      }
    ]
  },

  {
    id: 5,
    firstName: "Diya",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode",
        taskDescription: "Implement dark mode",
        taskDate: "2026-05-23",
        category: "UI"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Profile Page",
        taskDescription: "Design user profile page",
        taskDate: "2026-05-22",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Settings Page",
        taskDescription: "Create account settings page",
        taskDate: "2026-05-20",
        category: "UI"
      }
    ]
  }
]

const admin = [
    {
      "id": 101,
      "firstName": "Sakshi",
      "email": "admin@me.com",
      "password": "123"
    }
]


export const setLocalStorage = () => {
    if (!localStorage.getItem('employees')) {
        localStorage.setItem('employees', JSON.stringify(employees))
    }
    if (!localStorage.getItem('admin')) {
        localStorage.setItem('admin', JSON.stringify(admin))
    }
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    return { employees, admin }
}