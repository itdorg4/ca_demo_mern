# MERN Todo App Demo

A full-stack 3-tier Todo application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Architecture

### 3-Tier Architecture:
- **Presentation Layer**: React frontend with Bootstrap UI
- **Application Layer**: Express.js REST API
- **Data Layer**: MongoDB with Mongoose ODM

## Features

- ✅ Create todos with title and description
- ✅ Read/list all todos
- ✅ Update todo details and completion status
- ✅ Delete todos
- ✅ Toggle todo completion
- ✅ Responsive Bootstrap UI
- ✅ Real-time updates

## Docker Deployment (Recommended)

### Using Docker Compose

```bash
# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Access the Application
- **Frontend**: http://localhost:5001
- **Backend API**: http://localhost:5002
- **MongoDB**: localhost:27017

### Docker Commands

```bash
# Check service status
docker-compose ps

# View specific service logs
docker-compose logs mern-backend
docker-compose logs mern-frontend
docker-compose logs mongo

# Access MongoDB
docker-compose exec mongo mongosh ca_demo_mern

# Stop and remove volumes (WARNING: deletes data)
docker-compose down -v
```

## AWS EC2 Deployment

### Prerequisites
- AWS Account with EC2 access
- SSH key pair for EC2 instance access
- Basic knowledge of AWS console or AWS CLI

### Step 1: Launch EC2 Instance

1. **Log in to AWS Console** and navigate to EC2 service
2. **Click "Launch Instance"**
3. **Choose AMI**: Amazon Linux 2 or Ubuntu Server (latest LTS)
4. **Instance Type**: t3.medium or t3.large (MERN stack needs more resources)
5. **Configure Security Group**:
   - Add rule: HTTP (port 80) from 0.0.0.0/0
   - Add rule: SSH (port 22) from your IP or 0.0.0.0/0
   - Add rule: Custom TCP (port 5001) from 0.0.0.0/0 (React frontend)
   - Add rule: Custom TCP (port 5002) from 0.0.0.0/0 (Express backend)
6. **Storage**: Increase to at least 20GB for MongoDB data
7. **Launch the instance** and note the Public IP/DNS

### Step 2: Connect to EC2 Instance

```bash
# Connect using SSH (replace with your key and instance details)
ssh -i your-key.pem ec2-user@your-instance-public-ip

# For Ubuntu instances, use:
ssh -i your-key.pem ubuntu@your-instance-public-ip
```

### Step 3: Install Docker on EC2

```bash
# Update system packages
sudo yum update -y  # For Amazon Linux
# OR for Ubuntu:
sudo apt update && sudo apt upgrade -y

# Install Docker
sudo yum install -y docker  # Amazon Linux
# OR for Ubuntu:
sudo apt install -y docker.io

# Start and enable Docker service
sudo systemctl start docker
sudo systemctl enable docker

# Add current user to docker group (optional)
sudo usermod -aG docker $USER
# Logout and login again for group changes to take effect
```

### Step 4: Install Git and Clone Repository

```bash
# Install Git
sudo yum install -y git  # Amazon Linux
# OR for Ubuntu:
sudo apt install -y git

# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name/ca_demo_mern
```

### Step 5: Run the Application

```bash
# Build and run all services (MongoDB + Backend + Frontend)
sudo docker-compose up -d

# Wait for all services to be healthy
sudo docker-compose ps
```

### Step 6: Configure Nginx (Recommended for production)

```bash
# Install Nginx
sudo yum install -y nginx  # Amazon Linux
# OR for Ubuntu:
sudo apt install -y nginx

# Create Nginx configuration for MERN app
sudo tee /etc/nginx/conf.d/mern_app.conf > /dev/null <<EOF
server {
    listen 80;
    server_name your-instance-public-ip;

    # React frontend
    location / {
        proxy_pass http://localhost:5001;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # API backend
    location /api {
        proxy_pass http://localhost:5002;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Step 7: Access Your Application

- **Direct frontend access**: http://your-instance-public-ip:5001
- **Direct backend API**: http://your-instance-public-ip:5002
- **Through Nginx**: http://your-instance-public-ip (recommended)

### Database Management

```bash
# Access MongoDB
sudo docker-compose exec mongo mongosh ca_demo_mern

# View MongoDB logs
sudo docker-compose logs mongo

# Backup database (if needed)
sudo docker-compose exec mongo mongodump --db ca_demo_mern --out /backup
```

### Monitoring and Management

```bash
# Check all service status
sudo docker-compose ps

# View all logs
sudo docker-compose logs -f

# View specific service logs
sudo docker-compose logs -f mern-backend
sudo docker-compose logs -f mern-frontend
sudo docker-compose logs -f mongo

# Stop the application
sudo docker-compose down

# Update the application
git pull
sudo docker-compose up -d --build
```

### Troubleshooting

- **Port not accessible**: Check security group rules in AWS console
- **MongoDB connection failed**: Wait for MongoDB container to fully initialize
- **Frontend not loading**: Check if backend API is accessible
- **Memory issues**: MERN stack needs adequate RAM, consider t3.medium or larger
- **Database data lost**: Data persists in Docker volumes unless removed with `-v` flag

### Cost Optimization

- Use t3.medium for development/testing
- Stop instances when not in use to save costs
- Consider DocumentDB (AWS managed MongoDB) for production
- Set up auto-scaling groups for production workloads
- Use EBS snapshots for database backups
- Consider using ECS/Fargate for container orchestration at scale

## Local Development

### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start MongoDB service

4. Update `.env` file with your MongoDB connection string if needed

5. Start the backend server:
   ```bash
   npm run dev  # For development with nodemon
   ```

   Backend will run on `http://localhost:5002`

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:5001` and proxy API calls to backend

## Environment Variables

### Backend
- `PORT`: Server port (default: 5002)
- `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost:27017/ca_demo_mern)
- `NODE_ENV`: Environment (development/production)

### Frontend
- `PORT`: Development server port (default: 5001)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get single todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

## Database Schema

MongoDB collection: `todos`
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  createdAt: Date (default: Date.now)
}
```

## Project Structure

```
ca_demo_mern/
├── backend/
│   ├── models/
│   │   └── Todo.js          # MongoDB schema
│   ├── routes/
│   │   └── todos.js         # API routes
│   ├── setup_mongo.js      # MongoDB initialization
│   ├── Dockerfile          # Backend container
│   ├── .env                # Environment variables
│   ├── package.json        # Backend dependencies
│   └── server.js           # Express server
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTodo.js  # Add/Edit todo component
│   │   │   └── TodoList.js # Todo list component
│   │   ├── App.css         # App styles
│   │   ├── App.js          # Main React app
│   │   ├── index.css       # Global styles
│   │   └── index.js        # App entry point
│   ├── nginx.conf          # Production nginx config
│   ├── Dockerfile          # Frontend container
│   └── package.json        # Frontend dependencies
├── docker-compose.yml      # Multi-service orchestration
└── README.md              # This file
```

## Technologies Used

### Backend
- **Runtime**: Node.js 18 Alpine
- **Framework**: Express.js
- **Database**: MongoDB 7
- **ODM**: Mongoose
- **CORS**: Cross-origin resource sharing

### Frontend
- **Library**: React 18
- **HTTP Client**: Axios
- **Styling**: Bootstrap 5
- **Build Tool**: Create React App
- **Production Server**: Nginx Alpine

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Reverse Proxy**: Nginx (production frontend)
- MongoDB (local or cloud instance)
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd ca_demo_mern/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start MongoDB service (if using local MongoDB)

4. Update `.env` file with your MongoDB connection string if needed

5. Start the backend server:
   ```bash
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

   Backend will run on `http://localhost:5002`

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
   ```bash
   cd ca_demo_mern/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:5001` and proxy API calls to backend

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get single todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

## Technologies Used

### Backend
- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing

### Frontend
- **React**: UI library
- **Axios**: HTTP client for API calls
- **Bootstrap 5**: CSS framework for responsive design

## Development

- Backend uses `nodemon` for auto-restart during development
- Frontend uses `react-scripts` for development server
- API proxy configured in `package.json` for seamless development

## Production Deployment

1. Build the React app:
   ```bash
   cd frontend && npm run build
   ```

2. Serve the built files from Express:
   - Update `server.js` to serve static files from `frontend/build`
   - Set `NODE_ENV=production`

3. Use a process manager like PM2 for production

## Sample Todo Data

The app includes sample functionality to manage todos with:
- Title (required)
- Description (optional)
- Completion status
- Creation timestamp