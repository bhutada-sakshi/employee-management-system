 const employees = [
    {
      "id": 1,
      "firstName": "Aarav",
      "email": "employee1@gmail.com",
      "password": "123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Design Homepage",
          "taskDescription": "Create UI design for homepage",
          "taskDate": "2026-05-18",
          "category": "Design"
        }
      ]
    },
    {
      "id": 2,
      "firstName": "Vivaan",
      "email": "employee2@gmail.com",
      "password": "123",
      "taskNumbers": {
        "active": 1,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Login Page",
          "taskDescription": "Build login page UI",
          "taskDate": "2026-05-19",
          "category": "Frontend"
        }
      ]
    },
    {
      "id": 3,
      "firstName": "Ananya",
      "email": "employee3@gmail.com",
      "password": "123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Create Footer",
          "taskDescription": "Design responsive footer",
          "taskDate": "2026-05-22",
          "category": "Design"
        }
      ]
    },
    {
      "id": 4,
      "firstName": "Ishaan",
      "email": "employee4@gmail.com",
      "password": "123",
      "taskNumbers": {
        "active": 1,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Admin Panel",
          "taskDescription": "Create admin dashboard",
          "taskDate": "2026-05-21",
          "category": "Admin"
        }
      ]
    },
    {
      "id": 5,
      "firstName": "Diya",
      "email": "employee5@gmail.com",
      "password": "123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Dark Mode",
          "taskDescription": "Implement dark mode",
          "taskDate": "2026-05-23",
          "category": "UI"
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
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    // console.log(data)
    // console.log(JSON.parse(data))
    // console.log(employees,admin)
    
    return{employees,admin}
 
}