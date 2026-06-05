# EduRecruit — Teacher Portal (Frontend)

React + TypeScript frontend for teachers to build their profile, search jobs and track applications.

**Runs on:** http://localhost:3001  
**Talks to:** Teacher Portal Backend on http://localhost:8083

---

## Why a custom `.npmrc` is needed on a company laptop

The default npm registry (`registry.npmjs.org`) is **blocked by the corporate Zscaler proxy**.  
All packages must come from the internal **JFrog Artifactory** mirror instead.

The file `.npmrc` in this directory already contains the correct settings:

```
registry=https://ukgartifactory.pe.jfrog.io/artifactory/api/npm/npm
legacy-peer-deps=true
```

> `legacy-peer-deps=true` is required because `react-scripts@5` only supports TypeScript 4.x.  
> npm 7+ treats peer dependency mismatches as hard errors by default — this flag relaxes that.

You do **not** need to edit anything. Just follow the steps below.

---

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| Node.js | 18 or 20 (recommended) | `node -v` |
| npm | 9+ | `npm -v` |

> **Note:** Node 23 also works — it has been tested on this machine.

---

## First-time setup

```bash
# 1. Go to this directory
cd edu-recruit/teacher-portal/frontend

# 2. Install all dependencies (uses Artifactory — no public internet needed)
npm install

# 3. Start the dev server (automatically uses port 3001)
npm start
```

The browser opens automatically at **http://localhost:3001**.

---

## Verify the backend is running first

The frontend proxies all `/api/*` requests to `http://localhost:8083`.  
If the backend is not running you will see network errors on every page.

```bash
# Quick check — should return 400 (not connection refused)
curl http://localhost:8083/api/auth/login
```

To start the backend:

```bash
cd edu-recruit/teacher-portal/backend
mvn spring-boot:run
```

---

## Available pages

| URL | Page |
|---|---|
| `/login` | Teacher login |
| `/register` | Register new teacher account |
| `/dashboard` | Application pipeline overview |
| `/profile` | Personal info and resume upload |
| `/qualifications` | Add / remove educational qualifications |
| `/experience` | Add / remove work experience |
| `/subjects` | Select teachable subjects |
| `/jobs` | Search and filter job postings |
| `/jobs/:id` | Full job detail and apply |
| `/applications` | Track all applications by status |
| `/saved-jobs` | Bookmarked jobs |

---

## Available scripts

| Command | What it does |
|---|---|
| `npm start` | Start dev server on port 3001 with hot reload |
| `npm run build` | Create optimised production build in `build/` |

---

## How the proxy works (development only)

`package.json` contains:

```json
"proxy": "http://localhost:8083"
```

This means:
- All `fetch('/api/...')` calls in React code are forwarded to the backend automatically
- You **never** need to type `http://localhost:8083` in the frontend code
- CORS is not an issue in development because the browser thinks everything is on port 3001

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm error 403 Forbidden` from npmjs.org | Make sure `.npmrc` exists in this folder (it should already) |
| `ECONNREFUSED` on API calls | Start the backend first: `cd ../backend && mvn spring-boot:run` |
| `npm error ERESOLVE` peer dependency | `.npmrc` has `legacy-peer-deps=true` — delete `node_modules` and re-run `npm install` |
| Port 3001 already in use | `lsof -ti:3001 \| xargs kill -9` then `npm start` |
| Blank white screen after login | Open browser DevTools → Console tab for the specific error |
| `Cannot find module` errors | Delete `node_modules` and `package-lock.json`, then `npm install` again |

---

## Clean reinstall (if something is broken)

```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## Known issues on company laptops (already fixed in this repo)

### `Cannot find module 'ajv/dist/compile/codegen'`
`react-scripts@5` ships with `ajv@6` but `ajv-keywords` requires `ajv@8`.  
**Already fixed** — `ajv@^8` is listed in `devDependencies`. If you still see it:
```bash
rm -rf node_modules package-lock.json && npm install
```

### `TypeScript version not supported`
`react-scripts@5` supports TypeScript 3 or 4 only.  
**Already fixed** — `package.json` pins `typescript@^4.9.5`.

### `npm error 403` from registry.npmjs.org
Corporate Zscaler blocks the public npm registry.  
**Already fixed** — `.npmrc` redirects all installs to the internal JFrog Artifactory mirror.
