# Worklify — Remote Jobs Platform

Full-stack monorepo for the Worklify remote jobs platform.

## Structure

```
Worklify-Complete/
├── api/          ← Flask REST API (backend + database)
└── frontend/     ← Flask frontend (HTML/CSS/JS templates)
```

## Railway Deployment

### 1. Add PostgreSQL database service in Railway

### 2. Deploy API service
- Root Directory: `api`
- Environment Variables:
  - `DATABASE_URL` — from Railway PostgreSQL plugin
  - `SECRET_KEY` — any random string
  - `JWT_SECRET_KEY` — any random string
  - `MAIL_USERNAME` — worklifyremotejobs@gmail.com
  - `MAIL_PASSWORD` — Gmail App Password

### 3. Deploy Frontend service
- Root Directory: `frontend`
- Environment Variables:
  - `API_URL` — https://YOUR-API-URL.railway.app/api
  - `SECRET_KEY` — any random string

## Default Admin Account
- Email: admin@worklify.com
- Password: admin123
