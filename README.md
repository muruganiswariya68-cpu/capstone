# Women Support and Awareness Portal (MERN)

A public portal where visitors can browse, search and filter information on women's rights,
government schemes, helplines and support organizations. An admin can log in to add, edit and
delete the information.

**Stack:** MongoDB (Mongoose), Express, React (Vite), Node.js, JWT, bcrypt

## Folder structure
```
client/   React app (Vite)
server/   Express API, Mongoose models, setup scripts
```

## Run locally
**1. Server**
```bash
cd server
npm install
cp .env.example .env        # fill MONGO_URI, JWT_SECRET and the ADMIN_* values
npm run create-admin        # creates the admin account (run once)
npm run seed                # adds 8 sample resources (safe to repeat)
npm run dev                 # http://localhost:5000
```
**2. Client**
```bash
cd client
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # http://localhost:5173
```
Admin login page: `/admin/login`

## Pages
| Page | Route | Access |
|---|---|---|
| Home | / | Public |
| Resources list (search + category filter) | /resources | Public |
| Resource details | /resources/:id | Public |
| Admin login | /admin/login | Public |
| Admin dashboard (table) | /admin | Admin |
| Add / Edit resource | /admin/resources/new, /admin/resources/:id/edit | Admin |

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/login | Public | Admin login, returns JWT |
| GET | /api/resources | Public | List all. Optional `?search=` (title) and `?category=` |
| GET | /api/resources/:id | Public | Get one resource |
| POST | /api/resources | Admin | Add resource |
| PUT | /api/resources/:id | Admin | Update resource |
| DELETE | /api/resources/:id | Admin | Delete resource |

Admin routes need the header `Authorization: Bearer <token>`.

### Sample resource body
```json
{
  "title": "Cyber Crime Helpline",
  "category": "Helplines",
  "description": "Report online fraud and cyber crimes against women and children.",
  "contactNumber": "1930",
  "websiteLink": "https://cybercrime.gov.in"
}
```
Categories must be exactly: `Women's Rights`, `Government Schemes`, `Helplines`, `Support Organizations`.

## Postman test checklist
1. POST /api/auth/login with correct admin credentials, expect 200 and a token
2. Login with a wrong password, expect 401
3. GET /api/resources with no token, expect 200 (public)
4. GET /api/resources?category=Helplines and ?search=women, check the filtering
5. POST, PUT and DELETE with no token, expect 401
6. POST with a valid admin token, expect 201; then PUT and DELETE it, expect 200
7. POST invalid data (description under 20 characters, bad category, websiteLink "abc"), expect 400
8. GET /api/resources/<random id>, expect 404

## Deployment
1. **MongoDB Atlas:** create a free cluster, add a database user, allow network access, copy the connection string into `MONGO_URI`.
2. **Create the admin and sample data on Atlas:** run `npm run create-admin` and `npm run seed` locally with the Atlas `MONGO_URI` in `.env`.
3. **Server on Render:** new Web Service, root directory `server`, build `npm install`, start `npm start`. Add env vars `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
4. **Client on Vercel or Netlify:** root directory `client`, build `npm run build`, output `dist`. Add env var `VITE_API_URL=https://<your-render-app>.onrender.com/api`.
5. Set `CLIENT_URL` on Render to the client URL (no trailing slash) and redeploy.

## Note on content
Sample resources are written for demonstration. Check phone numbers, laws and links against official
sources before using the portal in the real world.

## AI tools and best practices
> Edit this section so it matches what you actually used.

| # | Task | Prompt used | How I checked the output |
|---|---|---|---|
| 1 | Code generation | "Build a MERN Women Support and Awareness Portal with public resource pages, admin JWT login and admin-only add/edit/delete APIs." | Read every file, ran the app, tested each endpoint in Postman including requests without a token |
| 2 | Debugging | "<paste error message and the related code> Why does this happen and how do I fix it?" | Reproduced the bug, applied the fix, confirmed the error was gone and nothing else broke |
| 3 | Sample data and README | "Write 8 sample resources, two per category, and a README with setup, API table and deployment steps." | Checked every phone number and link on official websites; followed the README on a clean clone |

General checks: never paste real secrets into AI tools, run all generated code, and understand each line before submitting it.
