# Sample Fullstack Project
**Node.js frontend (Vite) + Django backend** with Docker, nginx reverse-proxy, and PostgreSQL.

This repository is a minimal, deployable example matching the configuration we discussed:
- Dockerized Django backend (gunicorn)
- Dockerized Node frontend (Vite)
- nginx reverse-proxy
- PostgreSQL database service (docker-compose)
- Example environment files and instructions

## Quick local dev (requires Docker & Docker Compose)
1. Copy example env files:
   ```bash
   cp env/backend.env.example env/backend.env
   cp env/db.env.example env/db.env
   ```
   Edit values in `env/backend.env` and `env/db.env`.

2. Build and start:
   ```bash
   docker-compose build
   docker-compose up -d
   ```

3. Run Django migrations and collectstatic:
   ```bash
   docker-compose exec backend python manage.py migrate --noinput
   docker-compose exec backend python manage.py collectstatic --noinput
   ```

4. Open:
   - Frontend: http://localhost
   - Django API: http://localhost/api/hello/

## Push to GitHub
Create a new GitHub repository and push:
```bash
git init
git add .
git commit -m "Initial commit - sample fullstack project"
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME/YOUR_REPO` with your GitHub repo path.

