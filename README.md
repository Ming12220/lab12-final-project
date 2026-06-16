# Lab 12 - Final Project

## Team Members

| Name | Student ID | GitHub | Distribution |
|------|-----------|--------|-------------|
| **LiPeiyang** | 20242207 | [Ming12220](https://github.com/Ming12220) | 50% |
| **GeHan** | 20242221 | [gggggh0531](https://github.com/gggggh0531) | 50% |

## Application URLs

| Application | URL |
|------------|-----|
| **Personal Website** | http://localhost:8080 |
| **Todo App** | http://localhost:3000 |

## Team Photos

### LiPeiyang
![LiPeiyang](./website/images/avatar1.jpg)

### GeHan
![GeHan](./website/images/avatar2.jpg)

## Project Structure

```
lab12-final-project/
├── website/
│   ├── index.html         # Personal team website
│   ├── Dockerfile         # Docker image for personal website (nginx)
│   └── images/
│       ├── avatar1.jpg    # LiPeiyang's photo
│       └── avatar2.jpg    # GeHan's photo
├── todo-app/
│   ├── public/
│   │   └── index.html     # Todo app frontend
│   ├── server.js          # Todo app backend (Express + SQLite)
│   ├── package.json       # Node.js dependencies
│   └── Dockerfile         # Docker image for todo app (Node.js)
├── docker-compose.yml     # Deploy both applications together
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Actions CI/CD pipeline
└── README.md              # This file
```

## How to Run

### Prerequisites
- Docker and Docker Compose installed
- Git

### Local Deployment

```bash
# Clone the repository
git clone https://github.com/Ming12220/lab12-final-project.git
cd lab12-final-project

# Build and start both applications
docker compose up -d --build

# Check status
docker compose ps
```

### Access Applications

- **Personal Website**: http://localhost:8080
- **Todo App**: http://localhost:3000

### Stop Applications

```bash
docker compose down
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically:
1. Builds Docker images on every push to `main`
2. Deploys using Docker Compose
3. Verifies both applications are running

---

*North Minzu University - School of Computer Science and Engineering*
*Academic Cooperation with Chiang Mai University*
*Academic Year 2024 - Basic Development and Operation Lab 12*
