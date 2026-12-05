# 📝 To-Do List App

A simple and interactive To-Do List web application built using **HTML, CSS, JavaScript, and JSON Server**. This project allows users to manage their daily tasks through a clean interface while practising CRUD operations and REST API integration.

The application supports creating, retrieving, editing, deleting, searching, filtering, and tracking tasks. Task data is stored persistently using JSON Server.

---

## 📌 Project Overview

The To-Do List App is a personal web development project created to strengthen my understanding of frontend development, JavaScript DOM manipulation, API communication, and data management.

Instead of relying on static sample data, this application integrates **JSON Server** as a local REST API to perform CRUD operations and store task information in a `db.json` file.

## ✨ Features

### Task Management
- **Add Tasks:** Create new tasks and save them to the database.
- **Edit Tasks:** Modify existing task descriptions.
- **Delete Tasks:** Remove tasks from the database.
- **Mark as Completed:** Check or uncheck tasks to update their completion status.

### Search and Filtering
- **Search Tasks:** Find specific tasks using keywords.
- **Filter Tasks:** Organise tasks based on their status:
  - All – Display all tasks.
  - Active – Display incomplete tasks.
  - Completed – Display completed tasks.

### Data Management
- **REST API Integration:** Communicate with JSON Server using HTTP requests.
- **Persistent Storage:** Store task information in `db.json`.
- **JSON Export:** Download task data as a JSON file.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and user interface design |
| JavaScript | Application logic and DOM manipulation |
| JSON Server | Local REST API and data persistence |
| JSON | Data storage and exchange |
| Fetch API | Communication between frontend and backend |

## 📂 Project Structure

```text
To-Do-List-App/
│
├── index.html       # Main HTML structure
├── style.css        # Application styling
├── script.js        # JavaScript functionality and API integration
├── db.json          # Local database for task storage
└── README.md        # Project documentation
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git
```

Navigate to the project directory:

```bash
cd YOUR-REPOSITORY-NAME
```

### 2. Install JSON Server

Install JSON Server globally:

```bash
npm install -g json-server
```

### 3. Start JSON Server

Run the following command in the project directory:

```bash
json-server db.json
```

On Windows PowerShell, you can also use:

```powershell
json-server.cmd db.json
```

JSON Server should start at:

```text
http://localhost:3000
```

The task API endpoint is:

```text
http://localhost:3000/todos
```

**Important:** Keep the terminal running while using the application.

### 4. Open the Application

Open the project folder in Visual Studio Code.

You can launch `index.html` using the Live Server extension.

The application will now be ready to use.

## 🔗 API Documentation

This project uses JSON Server to provide REST API functionality.

The API endpoint is:

```text
http://localhost:3000/todos
```

The following HTTP methods are implemented:

| HTTP Method | Operation | Description |
|---|---|---|
| GET | Read | Retrieve all tasks |
| POST | Create | Add a new task |
| PATCH | Update | Modify task details or completion status |
| DELETE | Delete | Remove a task |

### Example API Data

The task data is stored in `db.json`.

```json
{
  "todos": [
    {
      "id": "1",
      "title": "Learn JavaScript",
      "completed": false
    },
    {
      "id": "2",
      "title": "Complete project",
      "completed": true
    }
  ]
}
```

Each task contains three properties:

- `id`: Unique identifier for the task.
- `title`: Description of the task.
- `completed`: Boolean value indicating whether the task is completed.

## 📸 Screenshots

Screenshots of the application can be added here to demonstrate its interface and functionality.

Suggested screenshots:

1. Main application interface.
2. Adding and displaying tasks.
3. Editing and deleting tasks.
4. Searching and filtering tasks.
5. JSON Server database response.

<!-- Add your screenshots here using Markdown image syntax. -->

Example:

```markdown
![Main Interface](screenshots/main-interface.png)
```

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building interactive web applications using HTML, CSS, and JavaScript.
- Manipulating HTML elements through the JavaScript DOM.
- Handling user interactions using event listeners.
- Understanding REST API concepts and HTTP methods.
- Implementing CRUD operations using GET, POST, PATCH, and DELETE.
- Sending and receiving JSON data using the Fetch API.
- Connecting a frontend application to a local backend API.
- Managing persistent application data using JSON Server.
- Handling asynchronous operations and API errors.

## 🚀 Future Improvements

This project is considered a completed personal learning project. Potential enhancements for future development include:

- User authentication and individual task management.
- Task deadlines and priority levels.
- Cloud-based database integration.
- Responsive design improvements for mobile devices.

## 👨‍💻 Author

**[Desmond Beh]**

Computer Science Student

GitHub: https://github.com/db-halowei

---

⭐ If you find this project useful, feel free to explore the repository and learn from the implementation.
