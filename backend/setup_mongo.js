// MongoDB initialization script
db = db.getSiblingDB('ca_demo_mern');

db.todos.insertMany([
  {
    title: "Learn Docker",
    description: "Master containerization with Docker",
    completed: false,
    createdAt: new Date()
  },
  {
    title: "Build MERN App",
    description: "Create a full-stack MERN application",
    completed: true,
    createdAt: new Date()
  },
  {
    title: "Deploy to Production",
    description: "Deploy the application to a production environment",
    completed: false,
    createdAt: new Date()
  }
]);

print("Sample todos inserted successfully!");