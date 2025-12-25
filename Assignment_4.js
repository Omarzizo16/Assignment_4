// Assignment 3 part 2
// ============================================
// Question 1
// ============================================
/* The Event Loop
*Definition:
*The Event Loop is the mechanism that allows Node.js to perform
  non-blocking I/O operations despite JavaScript running on a single thread by default.

*Node.js offloads heavy operations (like file reading or network requests) to the system kernel,
  which supports multi-threading. When an operation completes, the kernel notifies Node.js,
  and the appropriate callback is added to the poll queue for eventual execution.

*Single-threaded nature: JavaScript executes code on one thread,
      but the Event Loop enables concurrent operations
*Phases: The Event Loop operates in distinct phases including timers,
      pending callbacks, poll, check, and close callbacks
*Callback queue: Completed operations have their callbacks queued and executed when the Event Loop reaches them
*Non-blocking I/O: This design allows Node.js to handle 
        thousands of concurrent connections efficiently without creating new threads for each operation
*Asynchronous execution: Code doesn't wait for operations to complete; instead, 
        it continues executing and handles results through callbacks, promises, or async/await
*/

// ============================================
// Question 2
// ============================================
/*
*Libuv
*Libuv is a multi-platform C library that provides
    asynchronous I/O capabilities and implements the event loop for Node.js

    *****While the JavaScript event loop is responsible for managing the execution of code,
        libuv complements it by handling low-level, system-specific tasks that are necessary
        for server-side applications. Here’s a detailed look at the reasons Node.js uses libuv:
*Cross-Platform Support: Offers a unified API across different OS-specific mechanisms
    (epoll for Linux, kqueue for macOS, IOCP for Windows)
*Event Loop Implementation: Enables non-blocking I/O for networking, file systems, and DNS operations
*Thread Pool: Includes a built-in thread pool (default 4 threads)
    to handle blocking operations like file system access without freezing the main thread
*Beyond Node.js: Powers other projects like Julia, CMake, Neovim, and BIND 9
*Performance: Allows handling thousands of concurrent operations efficiently on a single thread
*Two I/O Types: Handles non-blocking operations natively and offloads blocking operations to the thread pool
*/

// ============================================
// Question 3
// ============================================
/*
 * HOW DOES NODE.JS HANDLE ASYNCHRONOUS OPERATIONS UNDER THE HOOD?
 *1. V8 ENGINE
 -Executes JavaScript code on a single thread ,Handles JavaScript execution and memory management
  2. LIBUV INTEGRATION
 - Node.js uses Libuv to handle all asynchronous I/O operations
 - Implements the event loop mechanism
 - Provides cross-platform asynchronous I/O capabilities
  3. EVENT LOOP PHASES
     The event loop operates in distinct phases:
     a) TIMERS
        - Executes setTimeout() and setInterval() callbacks
     b) PENDING CALLBACKS
        - Handles I/O callbacks deferred from previous cycles
     c) POLL
        - Retrieves new I/O events
        - Executes I/O related callbacks
     d) CHECK
        - Executes setImmediate() callbacks
     e) CLOSE CALLBACKS
        - Handles close events (e.g., socket.on('close'))
  4. MICROTASK QUEUES (Outside Libuv Event Loop)
     - process.nextTick() callbacks
     - Promise callbacks (then/catch/finally)
  5. NON-BLOCKING I/O
     - Network operations handled asynchronously by OS kernel
     - Uses platform-specific mechanisms (epoll, kqueue, IOCP)
     - No thread blocking for network requests
  6. THREAD POOL FOR BLOCKING OPERATIONS
     - File system operations (fs module)
     - DNS lookups (dns.lookup())
     - CPU-intensive tasks
     - Crypto operations
     - Default size: 4 threads
     - Configurable via UV_THREADPOOL_SIZE environment variable
  7. CALLBACK QUEUE MANAGEMENT
     - Completed operations have their callbacks queued
     - Callbacks executed when event loop reaches appropriate phase
     - FIFO (First In, First Out) processing within each phase
  8. SYSTEM KERNEL OFFLOADING
     - Heavy operations delegated to multi-threaded kernel
     - Kernel notifies Node.js upon completion via system calls
     - Node.js registers callbacks and continues execution
*/

// ============================================
// Question 4
// ============================================

/*
 * COMPARISON TABLE: CALL STACK vs EVENT QUEUE vs EVENT LOOP
 * ==========================================================
 *
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | ASPECT          | CALL STACK                | EVENT QUEUE                    | EVENT LOOP                |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Purpose         | Tracks function execution | Stores callbacks from async    | Monitors and coordinates  |
 * |                 |                           | operations                     | both                      |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Principle       | LIFO                      | FIFO                           | Continuous monitoring     |
 * |                 | (Last In, First Out)      | (First In, First Out)          | loop                      |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Handles         | Synchronous code          | Asynchronous callbacks         | Moving callbacks to       |
 * |                 |                           |                                | call stack                |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Number          | One call stack only       | Multiple queues                | One event loop            |
 * |                 |                           | (Micro/Macro)                  |                           |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Priority        | Executes immediately      | Waits for call stack           | Processes Microtasks      |
 * |                 |                           | to be empty                    | before Macrotasks         |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 * | Contains        | Currently executing       | Waiting callbacks              | No data, just monitoring  |
 * |                 | functions                 | (setTimeout, Promises, I/O)    | mechanism                 |
 * +-----------------+---------------------------+--------------------------------+---------------------------+
 */

// ============================================
// Question 5
// ============================================

/*

*What is the Node.js Thread Pool and How to Set the Thread Pool Size?
*Its a Part of Libuv library
Handles blocking operations that can't be done asynchronously by OS kernel
Prevents blocking the main event loop
Default size: 4 threads
Maximum size: 1024 threads
The thread pool size can be set by modifying the {$UV_THREADPOOL_SIZE} environment variable. 
*/
// ============================================
// Question 6
// ============================================

/*
How NodeJS Handles Non-Blocking I/O
*NodeJS handles non-blocking I/O using
*The Event Loop: A single thread (the event loop) manages asynchronous operations.
When a task like file I/O or a network request is initiated, NodeJS delegates it and doesn't wait.
The event loop continues processing other events.
*Callbacks: When the I/O operation completes, NodeJS is notified and executes a callback function associated with that task.
This callback handles the result of the operation.
*Thread Pool: Certain tasks (like some file operations or computations) are handled by a thread pool.
This prevents these tasks from blocking the event loop.
The thread pool also uses callbacks to notify the event loop when a task is done.

*/

// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================
// ============================================

// Assignment 4
const fs = require("fs");
const express = require("express");
const app = express();

// ============================================

const usersFile = "./users.json";
const PORT = 3000;

// ============================================
// MIDDLEWARE ____we didnt take it for now and didnt know it
// ============================================

app.use(express.json());

// ============================================
// HELPER FUNCTIONS
// ============================================
// Helper function to read users from JSON file
function readUsersFromFile() {
  try {
    if (!fs.existsSync(usersFile)) {
      fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
      return [];
    }
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading users file:", error.message);
    return [];
  }
}

// Helper function to write users to JSON file
function writeUsersToFile(users) {
  try {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error("Error writing users file:", error.message);
  }
}

// ============================================
// ROUTES>>>and i must fox they ranking
// ============================================

// ============================================
// Question 1
// ============================================
app.post("/user", (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email are required" });
  }
  const users = readUsersFromFile();
  const emailExist = users.some((user) => user.email === email);
  if (emailExist) {
    return res.status(400).json({ message: "Email already exists" });
  }
  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    age: age || null,
  };
  users.push(newUser);
  writeUsersToFile(users);
  res.status(201).json({ message: "User added successfully", user: newUser });
});

// ============================================
// Question 2
// ============================================

app.patch("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  const users = readUsersFromFile();
  const userIndex = users.findIndex((user) => user.id === userId);
  if (userIndex === -1) {
    return res.status(400).json({ message: "User not found" });
  }
  const { name, email, age } = req.body;
  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;
  if (age !== undefined) users[userIndex].age = age;
  writeUsersToFile(users);
  res
    .status(200)
    .json({ message: "User updated successfully", user: users[userIndex] });
});

// ============================================
// Question 3
// ============================================

app.delete("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id || req.body.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  const users = readUsersFromFile();
  const userIndex = users.findIndex((user) => user.id === userId);
  if (userIndex === -1) {
    return res.status(400).json({ message: "User not found" });
  }
  const deletedUser = users.splice(userIndex, 1)[0];
  writeUsersToFile(users);
  res
    .status(200)
    .json({ message: "User deleted successfully", user: deletedUser });
});

// ============================================
// Question 5 get all users (Q4 next)
// ============================================
app.get("/user", (req, res) => {
  const users = readUsersFromFile();
  return res.status(200).json({ users });
});

// ============================================
// Question 4
// ============================================

app.get("/user/getByName", (req, res) => {
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ message: "Name query param required" });
  }
  const users = readUsersFromFile();
  const searchUser = users.find((user) =>
    user.name.toLowerCase().includes(name.toLowerCase())
  );
  if (!searchUser) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ user: searchUser });
});

// ============================================
// Question 6
// ============================================

app.get("/user/filter", (req, res) => {
  const minimumAge = parseInt(req.query.minAge);
  if (!minimumAge || isNaN(minimumAge)) {
    return res
      .status(400)
      .json({ message: "Valid  minimum Age query parameter is required" });
  }
  const users = readUsersFromFile();
  const filterUsers = users.filter((user) => user.age >= minimumAge);
  res.status(200).json({ users: filterUsers, minimumAge: minimumAge });
});

// ============================================
// Question 7
// ============================================

app.get("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  const users = readUsersFromFile();
  const searchUser = users.find((user) => user.id === userId);
  if (!searchUser) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json({ searchUser });
});

// ============================================
// 404 HANDLER
// ============================================
//i search it and i found (use) advanced but i dont know about it
app.all("/*dummy", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

// ============================================
// START THE SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
